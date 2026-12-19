import { generateGroqJsonContent, FALLBACK_GROQ_MODEL } from "~/services/groq.server";

export interface CareerRoadmapResponse {
  skill_gap_analysis: {
    matched_skills: string[];
    missing_skills: string[];
  };
  learning_roadmap: Array<{
    skill: string;
    why_needed: string;
    resources: string[];
    practice_projects: string[];
    severity: "high" | "medium" | "low";
  }>;
  recommended_projects: string[];
  certifications: string[];
  timeline_plan: {
    "30_days": string[];
    "60_days": string[];
    "90_days": string[];
  };
  overall_readiness_score: string;
}

export interface ResumeAnalysisResponse {
  overallScore: number;
  ATS: {
    score: number;
    tips: { type: "good" | "improve"; tip: string }[];
  };
  toneAndStyle: {
    score: number;
    tips: { type: "good" | "improve"; tip: string; explanation: string }[];
  };
  content: {
    score: number;
    tips: { type: "good" | "improve"; tip: string; explanation: string }[];
  };
  structure: {
    score: number;
    tips: { type: "good" | "improve"; tip: string; explanation: string }[];
  };
  skills: {
    score: number;
    tips: { type: "good" | "improve"; tip: string; explanation: string }[];
  };
  strengths: string[];
  weaknesses: string[];
  missingKeywords: string[];
  impactAnalysis: string[];
  readabilityClarityScore: number;
  parsedResumeData: {
    skills: string[];
    experience: string[];
    education: string[];
    projects: string[];
    certifications: string[];
  };
}
const extractTextFromUnknown = (item: unknown): string => {
  if (typeof item === "string" || typeof item === "number" || typeof item === "boolean") {
    return String(item).trim();
  }

  if (!item || typeof item !== "object") {
    return "";
  }

  const record = item as Record<string, unknown>;
  const preferredKeys = [
    "title",
    "name",
    "task",
    "project",
    "certification",
    "description",
    "text",
    "item",
    "label",
    "goal",
    "action",
  ];

  for (const key of preferredKeys) {
    const value = record[key];
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      const normalized = String(value).trim();
      if (normalized) return normalized;
    }
  }

  const primitiveValues = Object.values(record)
    .filter((value) => typeof value === "string" || typeof value === "number" || typeof value === "boolean")
    .map((value) => String(value).trim())
    .filter(Boolean);

  return primitiveValues.join(" — ");
};

const toStringList = (input: unknown): string[] =>
  Array.isArray(input) ? input.map(extractTextFromUnknown).filter(Boolean) : [];

const dedupeCaseInsensitive = (items: string[]): string[] => {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const item of items) {
    const normalized = item.trim();
    if (!normalized) continue;

    const key = normalized.toLowerCase();
    if (seen.has(key)) continue;

    seen.add(key);
    result.push(normalized);
  }

  return result;
};

const clampScore = (value: unknown) => {
  const numeric = Number(value ?? 0);
  if (!Number.isFinite(numeric)) return 0;
  return Math.min(100, Math.max(0, Math.round(numeric)));
};

const safeJsonParse = (rawText: string) => {
  try {
    return JSON.parse(rawText);
  } catch {
    const match = rawText.match(/\{[\s\S]*\}/);
    if (!match) return null;

    try {
      return JSON.parse(match[0]);
    } catch {
      return null;
    }
  }
};

const normalizeCategory = (input: any) => ({
  score: clampScore(input?.score),
  tips: Array.isArray(input?.tips)
    ? input.tips.map((tip: any) => ({
        type: tip?.type === "good" ? "good" : "improve",
        tip: String(tip?.tip ?? "").trim(),
        explanation: String(tip?.explanation ?? "").trim(),
      }))
    : [],
});

const normalizeAnalysis = (input: any): ResumeAnalysisResponse => ({
  overallScore: clampScore(input?.overallScore),
  ATS: {
    score: clampScore(input?.ATS?.score),
    tips: Array.isArray(input?.ATS?.tips)
      ? input.ATS.tips.map((tip: any) => ({
          type: tip?.type === "good" ? "good" : "improve",
          tip: String(tip?.tip ?? "").trim(),
        }))
      : [],
  },
  toneAndStyle: normalizeCategory(input?.toneAndStyle),
  content: normalizeCategory(input?.content),
  structure: normalizeCategory(input?.structure),
  skills: normalizeCategory(input?.skills),
  strengths: toStringList(input?.strengths),
  weaknesses: toStringList(input?.weaknesses),
  missingKeywords: toStringList(input?.missingKeywords),
  impactAnalysis: toStringList(input?.impactAnalysis),
  readabilityClarityScore: clampScore(input?.readabilityClarityScore),
  parsedResumeData: {
    skills: toStringList(input?.parsedResumeData?.skills),
    experience: toStringList(input?.parsedResumeData?.experience),
    education: toStringList(input?.parsedResumeData?.education),
    projects: toStringList(input?.parsedResumeData?.projects),
    certifications: toStringList(input?.parsedResumeData?.certifications),
  },
});

const normalizeRoadmapResponse = (data: any, parsedResumeData?: unknown): CareerRoadmapResponse => {
  const resumeSkills = dedupeCaseInsensitive(
    toStringList((parsedResumeData as any)?.skills)
  );

  const missingSkills = dedupeCaseInsensitive(
    toStringList(
      data?.skill_gap_analysis?.missing_skills ??
        data?.skill_gap_analysis?.missingSkills ??
        data?.missing_skills ??
        data?.missingSkills
    )
  );

  const matchedFromResponse = dedupeCaseInsensitive(
    toStringList(
      data?.skill_gap_analysis?.matched_skills ??
        data?.skill_gap_analysis?.matchedSkills ??
        data?.matched_skills ??
        data?.matchedSkills
    )
  );

  const matchedSkills =
    matchedFromResponse.length > 0
      ? matchedFromResponse
      : resumeSkills.filter(
          (skill) => !missingSkills.some((missing) => missing.toLowerCase() === skill.toLowerCase())
        );

  return {
    skill_gap_analysis: {
      matched_skills: matchedSkills,
      missing_skills: missingSkills,
    },
    learning_roadmap: Array.isArray(data?.learning_roadmap)
    ? data.learning_roadmap.map((item: any) => ({
        skill: String(item?.skill ?? "").trim(),
        why_needed: String(item?.why_needed ?? "").trim(),
        resources: toStringList(item?.resources),
        practice_projects: toStringList(item?.practice_projects),
        severity: item?.severity === "high" || item?.severity === "low" ? item.severity : "medium",
      }))
    : [],
    recommended_projects: toStringList(data?.recommended_projects),
    certifications: toStringList(data?.certifications),
    timeline_plan: {
      "30_days": toStringList(data?.timeline_plan?.["30_days"]),
      "60_days": toStringList(data?.timeline_plan?.["60_days"]),
      "90_days": toStringList(data?.timeline_plan?.["90_days"]),
    },
    overall_readiness_score: String(data?.overall_readiness_score ?? "0%").trim(),
  };
};

const hasText = (v: unknown) => typeof v === "string" && v.trim().length > 0;

/** An analysis is "complete" only if the model really filled the detailed sections. */
const isAnalysisComplete = (a: ResumeAnalysisResponse) =>
  [a.toneAndStyle, a.content, a.structure, a.skills].every(
    (c) => c.score > 0 && c.tips.some((t) => hasText(t.tip))
  ) &&
  a.strengths.length > 0 &&
  a.weaknesses.length > 0 &&
  a.missingKeywords.length > 0 &&
  a.readabilityClarityScore > 0 &&
  a.parsedResumeData.skills.length > 0;

/** Cheap deterministic fallback: read the "Skills" section straight from the PDF text. */
const extractSkillsFromText = (text: string): string[] => {
  const m = text.match(/\bSKILLS?\b[^\n]*\n([\s\S]*?)(?:\n\s*(?:EXPERIENCE|PROJECTS|EDUCATION|CERTIFICATIONS?|ACHIEVEMENTS)\b|$)/i);
  if (!m) return [];
  return dedupeCaseInsensitive(
    m[1]
      .split("\n")
      .map((line) => line.replace(/^[^:]{1,40}:/, "")) // drop "Frontend:" style labels
      .join(",")
      .split(/[,|•·]/)
      .map((x) => x.trim())
      .filter((x) => x.length > 0 && x.length < 40)
  );
};

const buildAnalysisPrompt = (resumeText: string, jobTitle: string, jobDescription: string) => `You are an expert ATS recruiter and resume coach.
Analyze the resume below against the target role and return ONE JSON object (no markdown, no commentary).

TARGET ROLE: ${jobTitle}
JOB DESCRIPTION:
${jobDescription}

RESUME TEXT:
${resumeText}

SCORING RULES
- Every score is an integer from 1 to 100. NEVER output 0 for a score; judge each category on its own merit.
- overallScore = rounded average of toneAndStyle, content, structure, skills and ATS scores.
- toneAndStyle: professional wording, action verbs, consistency. content: relevance and depth of experience/projects. structure: sections, ordering, length, formatting. skills: match with the job description.
- readabilityClarityScore: how easy the resume is to scan and understand.

COMPLETENESS RULES (all mandatory)
- ATS.tips: 3-5 items. Each of toneAndStyle/content/structure/skills: 3-4 tips, each with a non-empty "tip" and "explanation".
- strengths: 3-5 strings. weaknesses: 3-5 strings. impactAnalysis: 3-5 strings. missingKeywords: 4-8 keywords found in the job description but absent from the resume.
- parsedResumeData must list EVERYTHING that is actually written in the resume (copy skills exactly as written, do not invent any). skills must contain every individual skill/technology named in the resume.
- Use only information present in the resume. "type" is either "good" or "improve".

OUTPUT FORMAT (the values below are examples of the format only, replace them with your own analysis):
{
  "overallScore": 74,
  "ATS": {"score": 78, "tips": [{"type": "good", "tip": "Uses standard section headings"}]},
  "toneAndStyle": {"score": 72, "tips": [{"type": "improve", "tip": "Short tip", "explanation": "One or two sentences why and how"}]},
  "content": {"score": 70, "tips": [{"type": "improve", "tip": "Short tip", "explanation": "Why and how"}]},
  "structure": {"score": 80, "tips": [{"type": "good", "tip": "Short tip", "explanation": "Why"}]},
  "skills": {"score": 68, "tips": [{"type": "improve", "tip": "Short tip", "explanation": "Why and how"}]},
  "strengths": ["Strength 1", "Strength 2", "Strength 3"],
  "weaknesses": ["Weakness 1", "Weakness 2", "Weakness 3"],
  "missingKeywords": ["Docker", "AWS", "CI/CD", "Unit Testing"],
  "impactAnalysis": ["Observation about quantified impact"],
  "readabilityClarityScore": 76,
  "parsedResumeData": {
    "skills": ["React", "Node.js"],
    "experience": ["Role at Company (dates): short summary"],
    "education": ["Degree, Institute (years)"],
    "projects": ["Project name: short summary"],
    "certifications": ["Certification name"]
  }
}`;

export async function generateResumeAnalysis(resumeText: string, jobTitle: string, jobDescription: string) {
  const prompt = buildAnalysisPrompt(resumeText, jobTitle, jobDescription);
  const attempts = [
    { primaryModel: undefined as string | undefined },
    { primaryModel: undefined as string | undefined },
    { primaryModel: FALLBACK_GROQ_MODEL }, // last try with the bigger model
  ];

  let best: ResumeAnalysisResponse | null = null;

  for (const attempt of attempts) {
    try {
      const rawText = await generateGroqJsonContent({ prompt, primaryModel: attempt.primaryModel });
      const parsed = safeJsonParse(rawText);
      if (!parsed) continue;

      // Some models wrap everything in {"feedback": {...}} or {"analysis": {...}}
      const root = parsed.feedback ?? parsed.analysis ?? parsed;
      const normalized = normalizeAnalysis(root);
      console.log("[resume-analysis] raw keys:", Object.keys(root));

      if (!best || isAnalysisComplete(normalized)) best = normalized;
      if (isAnalysisComplete(normalized)) break;
      console.warn("[resume-analysis] incomplete response, retrying...");
    } catch (err) {
      console.error("[resume-analysis] attempt failed:", err);
    }
  }

  if (!best) {
    throw new Error("The AI returned an invalid response for resume analysis. Please try again.");
  }

  // Never leave parsed skills empty: fall back to the Skills section of the PDF text.
  if (best.parsedResumeData.skills.length === 0) {
    best.parsedResumeData.skills = extractSkillsFromText(resumeText);
  }

  return best;
}

export async function generateCareerRoadmap(
  parsedResumeData: unknown,
  targetRole: string,
  resumeText?: string
) {
  const prompt = `You are an expert AI career mentor.
Create a detailed improvement roadmap for the target role: ${targetRole}.

CANDIDATE RESUME DATA (parsed):
${JSON.stringify(parsedResumeData, null, 2)}

${resumeText ? `FULL RESUME TEXT:\n${resumeText}\n` : ""}
Rules:
- matched_skills: skills/technologies the candidate ALREADY HAS (in the resume above) that are relevant to ${targetRole}.
- missing_skills: ONLY skills that are required for ${targetRole} and are NOT mentioned anywhere in the resume. Never list something the resume already contains.
- Give a learning_roadmap entry (resources + practice_projects, 2-3 each) for each of the top 4-6 missing skills.
- The timeline must be a personalized 30-60-90 day plan (3-4 items each).
- Include 3-4 recommended_projects and certifications aligned with ${targetRole}.
- overall_readiness_score is a percentage string like "72%".

Return STRICT JSON only, in exactly this shape:
{
  "skill_gap_analysis": {"matched_skills": ["React"], "missing_skills": ["Docker"]},
  "learning_roadmap": [{"skill": "Docker", "why_needed": "reason", "resources": ["resource"], "practice_projects": ["project"], "severity": "high"}],
  "recommended_projects": ["project"],
  "certifications": ["certification"],
  "timeline_plan": {"30_days": ["task"], "60_days": ["task"], "90_days": ["task"]},
  "overall_readiness_score": "72%"
}`;

  const rawText = await generateGroqJsonContent({ prompt });
  const parsed = safeJsonParse(rawText);

  if (!parsed) {
    throw new Error("Groq returned non-JSON content.");
  }

  const result = normalizeRoadmapResponse(parsed, parsedResumeData);

  // Safety net: drop "missing" skills that the resume text clearly contains.
  if (resumeText) {
    const haystack = resumeText.toLowerCase();
    const inResume = (skill: string) => {
      const key = skill.toLowerCase().trim();
      return key.length > 1 && haystack.includes(key);
    };
    const wronglyMissing = result.skill_gap_analysis.missing_skills.filter(inResume);
    result.skill_gap_analysis.missing_skills = result.skill_gap_analysis.missing_skills.filter((s) => !inResume(s));
    result.skill_gap_analysis.matched_skills = dedupeCaseInsensitive([
      ...result.skill_gap_analysis.matched_skills,
      ...wronglyMissing,
    ]);
    result.learning_roadmap = result.learning_roadmap.filter((item) => !inResume(item.skill));
  }

  return result;
}