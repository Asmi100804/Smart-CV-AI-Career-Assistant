# 🚀 SmartCV — AI Career Assistant

SmartCV is a full-stack AI-powered career assistance platform designed to help job seekers improve their resumes, discover relevant job opportunities, prepare for interviews, and evaluate their technical knowledge through AI-generated mock tests.

Instead of using separate tools for resume analysis, job discovery, interview preparation, and skill development, SmartCV brings the complete career preparation workflow into one application.

The platform combines AI-powered resume intelligence, real-time job search, personalized interview question generation, role-specific mock tests, and career improvement roadmaps.

---

## 🌐 Live Demo

🚀 **Live Application:** [https://scv-2-sigma.vercel.app/](YOUR_DEPLOYED_LINK)

> **Note:** Some services used by the application may take a short time to respond on the first request after a period of inactivity.

---

## ✨ Core Features

### 🔍 Job Search

Search for job opportunities based on:

- Job title
- Role or technology
- Optional location

The application retrieves current job listings and displays:

- Job title
- Company name
- Company logo
- Location
- Employment type
- Posting date
- Job description preview
- Direct application link

Users can search for opportunities and navigate directly to the original application page.

---

### 📄 Resume Intelligence Suite

Upload a PDF resume and analyze it against a specific target role and job description.

The AI-powered analysis provides:

- Overall resume score
- ATS compatibility score
- Tone and style analysis
- Content quality score
- Resume structure score
- Skills alignment score
- Strength identification
- Weakness identification
- Missing keyword detection
- Impact and achievement analysis
- Readability and clarity score
- Role-specific improvement suggestions

The system extracts text from the uploaded PDF and sends the resume content, target job title, and job description through an AI analysis pipeline.

---

### 🗺️ Personalized Career Roadmap

After resume analysis, users can generate a personalized improvement roadmap for their target role.

The roadmap includes:

- Matched skills
- Missing skills
- Skill gap analysis
- Recommended technologies to learn
- Learning resources
- Practice project suggestions
- Skill priority levels
- Recommended certifications
- Recommended projects
- Overall role readiness score
- Personalized 30-day plan
- Personalized 60-day plan
- Personalized 90-day plan

This converts resume analysis into an actionable learning plan rather than only providing a score.

---

### 💬 Interview Q&A Generator

Generate role-specific interview questions based on:

- Target job title
- Experience level
- Optional job description

The AI generates a set of interview questions containing:

- Interview question
- Sample professional answer
- Question category
- Difficulty level

Question categories can include:

- Technical
- Behavioral
- Situational

This allows users to prepare for interviews that are more relevant to a specific role and experience level.

---

### 🧠 AI Mock Test

Generate a customized technical assessment for a selected job profile.

Users can configure:

- Target job profile
- Number of MCQs
- Number of short-answer questions

The platform generates the assessment, accepts user responses, evaluates the submission, and presents detailed results.

The result dashboard includes:

- Total score
- Accuracy percentage
- Correct MCQ count
- Short-answer performance
- Question-by-question evaluation
- User answer
- Correct answer
- Detailed result breakdown

Mock tests are associated with the authenticated user and include submission and expiration validation.

---

## 📸 Screenshots

### 🏠 Career Dashboard

The SmartCV dashboard provides access to all major career preparation tools from one place.

<p align="center">
  <img src="./screenshots/homedashboard.jpeg" alt="SmartCV Career Dashboard" width="900"/>
</p>

---

### 🔍 Job Discovery

Search for opportunities based on job title and location and access the original application page.

<p align="center">
  <img src="./screenshots/job-search-results.jpeg" alt="SmartCV Job Search Results" width="900"/>
</p>

---

### 📊 Resume Intelligence

Get AI-generated ATS scoring, category-level evaluation, strengths, weaknesses, missing keywords, and actionable recommendations.

<p align="center">
  <img src="./screenshots/resume-analysis.png" alt="SmartCV Resume Analysis Results" width="900"/>
</p>

---

### 🗺️ Career Improvement Roadmap

Generate a personalized learning roadmap with skill priorities, learning resources, practice projects, and a 30-60-90 day development plan.

<p align="center">
  <img src="./screenshots/career-roadmap.png" alt="SmartCV Career Improvement Roadmap" width="900"/>
</p>

---

### 💬 Interview Q&A Preparation

Generate targeted interview questions with categories, difficulty levels, and expandable sample answers.

<p align="center">
  <img src="./screenshots/interview-questions.jpeg" alt="SmartCV Interview Question Generator" width="900"/>
</p>

---

### 🧠 AI Mock Test Results

Review overall test performance and a detailed question-by-question evaluation.

<p align="center">
  <img src="./screenshots/mock-test-results.jpeg" alt="SmartCV AI Mock Test Results" width="900"/>
</p>

---

## 🛠️ Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface |
| React Router 7 | Full-stack routing, loaders, actions, and server rendering |
| TypeScript | Static typing and maintainability |
| Tailwind CSS 4 | Responsive UI styling |
| Zustand | Lightweight client-side state management |
| React Dropzone | Resume PDF upload experience |
| PDF.js | PDF rendering and processing support |
| React Syntax Highlighter | Structured code presentation where required |

### AI & External APIs

| Technology | Purpose |
|---|---|
| Groq API | AI-powered resume analysis and content generation |
| Llama Models | Structured AI responses and career intelligence |
| OpenAI SDK | OpenAI-compatible client for Groq API communication |
| JSearch API | Job search and discovery |
| RapidAPI | JSearch API access |

### Data & Application Services

| Technology | Purpose |
|---|---|
| Supabase | Mock test and submission data persistence |
| PDF Parse | Server-side resume text extraction |
| Web Crypto API | PBKDF2-based browser credential hashing |
| React Router Sessions | Protected routes and authenticated server sessions |

### Development & Deployment

| Technology | Purpose |
|---|---|
| Vite | Development and build tooling |
| Node.js | Server runtime |
| Vercel Adapter | React Router deployment integration |

---

## 🔄 How SmartCV Works

SmartCV combines AI-powered analysis, external job APIs, PDF processing, and persistent mock-test workflows to create an end-to-end career preparation platform.

### 📄 Resume Intelligence Flow

```text
Upload Resume PDF
        ↓
Validate PDF File
        ↓
Extract Resume Text
        ↓
Combine Resume + Target Role + Job Description
        ↓
Send Data to AI Analysis Pipeline
        ↓
Generate Structured Resume Analysis
        ↓
Normalize and Validate AI Response
        ↓
Display Scores, Strengths & Weaknesses
        ↓
Identify Missing Keywords & Skill Gaps
        ↓
Generate Personalized Career Roadmap
```
The Resume Intelligence Suite evaluates multiple areas independently instead of returning only a single score. It analyzes ATS compatibility, tone and style, content quality, structure, skills alignment, strengths, weaknesses, missing keywords, impact, and readability.


### 🔍 Job Search Flow
```
Enter Job Title
        ↓
Add Optional Location
        ↓
Build Search Query
        ↓
Send Request to JSearch API
        ↓
Retrieve Current Job Listings
        ↓
Process and Display Job Results
        ↓
View Company, Location & Job Details
        ↓
Open Original Application Link
```

The Job Search module allows users to discover opportunities based on their preferred role and location. Results include company information, employment type, posting date, job description preview, and a direct application link.

### 💬 Interview Preparation Flow

```
Enter Target Job Role
        ↓
Select Experience Level
        ↓
Add Optional Job Description
        ↓
Send Context to AI
        ↓
Generate Role-Specific Questions
        ↓
Parse Structured AI Response
        ↓
Display Questions with Category & Difficulty
        ↓
Expand Professional Sample Answers
```
The Interview Q&A Generator creates 10 targeted interview questions based on the selected role and experience level. Each generated question includes a professional sample answer, category, and difficulty level.

### 🧠 AI Mock Test Flow

```
Enter Target Job Profile
        ↓
Configure Number of MCQs
        ↓
Configure Short-Answer Questions
        ↓
Generate AI-Powered Assessment
        ↓
Store Test Data
        ↓
User Completes Assessment
        ↓
Submit Answers
        ↓
Validate Test Ownership & Expiration
        ↓
Evaluate Responses
        ↓
Store Submission Results
        ↓
Display Score & Detailed Breakdown
```
The AI Mock Test module generates customizable technical assessments for a selected job profile. The system evaluates submitted responses and provides overall score, accuracy percentage, MCQ performance, short-answer performance, and question-by-question feedback.

### 🗺️ Career Roadmap Flow

```
Complete Resume Analysis
        ↓
Extract Skills & Resume Insights
        ↓
Select Target Role
        ↓
Analyze Skill Gaps
        ↓
Identify Matched & Missing Skills
        ↓
Generate Learning Recommendations
        ↓
Suggest Resources & Practice Projects
        ↓
Recommend Certifications
        ↓
Calculate Role Readiness
        ↓
Generate Personalized 30-60-90 Day Plan
```
The Career Roadmap module transforms resume feedback into an actionable improvement plan. It provides prioritized skills, learning resources, practice projects, certification recommendations, and a personalized timeline for career development.

## 🏗️ Application Architecture

SmartCV uses a full-stack React Router architecture where UI routes and server API routes are part of the same application.

```text
SCV2/
│
├── app/
│   ├── components/
│   │   ├── Navbar
│   │   ├── Resume Components
│   │   ├── Interview Components
│   │   └── Mock Test Components
│   │
│   ├── lib/
│   │   ├── Authentication Utilities
│   │   └── Supabase Utilities
│   │
│   ├── routes/
│   │   ├── home.tsx
│   │   ├── auth.tsx
│   │   ├── jobs.tsx
│   │   ├── upload.tsx
│   │   ├── resume.tsx
│   │   ├── interview.tsx
│   │   ├── mock-test.tsx
│   │   │
│   │   ├── api.generate-questions.ts
│   │   ├── api.resume-analysis.ts
│   │   ├── api.career-roadmap.ts
│   │   ├── api.mock-test.generate.ts
│   │   └── api.mock-test.submit.ts
│   │
│   ├── services/
│   │   ├── auth.server.ts
│   │   ├── session.server.ts
│   │   ├── groq.server.ts
│   │   ├── resume-ai.server.ts
│   │   ├── pdf-parse.server.ts
│   │   └── mock-test.server.ts
│   │
│   ├── routes.ts
│   └── root.tsx
│
├── public/
├── package.json
└── README.md
```


