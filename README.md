# 🚀 SMART-CV: AI-Powered Career Companion

SMART-CV is a full-stack web app that helps users improve their resume, plan their career, practise for interviews, test their knowledge and search for jobs, all from one dashboard.

## ✨ Features

- 📄 **Resume analysis**: upload a PDF resume and a job description to get an overall score, ATS score, tone, content, structure and skills scores, strengths, weaknesses and missing keywords
- 🛣 **Career roadmap**: skill-gap analysis and a 30/60/90 day learning plan for a target role, based on your parsed resume
- 🎯 **Interview Q&A**: 10 role-specific interview questions with answers, based on role and experience level
- 🧠 **Mock tests**: AI-generated tests (MCQ and short answer) that are scored on the server, with a result summary
- 💼 **Job search**: live job listings from the JSearch API
- 🔐 **Accounts**: sign up and log in

## 🛠 Tech Stack

**Frontend**
- React 19 + TypeScript
- React Router 7
- Tailwind CSS 4
- Vite
- pdf.js , react-dropzone

**Backend**
- Node.js
- `pdf-parse` (extracts text from the PDF)
- OpenAI SDK pointed at Groq (AI calls)
- Cookie-based sessions (signed with `SESSION_SECRET`)

**Database**
- Supabase (PostgreSQL) for mock tests, questions and attempts

**External APIs**
- Groq API (default model: `openai/gpt-oss-20b`, set with `GROQ_MODEL`)
- JSearch API via RapidAPI (jobs)

## 🧩 How It Works

| Module | Route | What happens |
|---|---|---|
| Resume analysis | `/resume-intelligence-suite` → `POST /api/resume-analysis` | PDF text is extracted, sent to Groq with the job description, and the JSON reply is cleaned and shown |
| Career roadmap | `POST /api/career-roadmap` | Parsed resume data + target role go to Groq, which returns skill gaps and a 30/60/90 day plan |
| Interview Q&A | `/interview-qa-generator` → `POST /api/generate-questions` | Role and level go to Groq, which returns 10 questions and answers |
| Mock test | `/mock-test` → `POST /api/mock-test/generate`, `/submit` | Groq makes the questions, they are saved in Supabase with the answers, and the server scores the submission |
| Jobs | `/jobs` | The page calls JSearch directly and lists the results |
| Auth | `/auth`, `/logout` | Accounts are kept in the browser and a session cookie is created on the server |

## 📸 Screenshots

### Dashboard
![Dashboard](public/dashboard1.png)

### Resume Analysis Result
![Resume Analysis](public/analysis%201.png)

### Career Roadmap
![Career Roadmap](public/roadmap%202.png)

### AI Interview Preparation
![Interview Preparation](public/q%20and%20a.jpg)

### Mock Test Evaluation
![Mock Test](public/test%20result.png)

### Job Search Result
![Job Search](public/job%20result.jpg)

## 🚀 Getting Started

**Requirements:** Node.js 20+, a Groq API key, a JSearch (RapidAPI) key, and a Supabase project.

```bash
git clone https://github.com/Asmi100804/Smart-CV-AI-Career-Assistant.git
cd Smart-CV-AI-Career-Assistant
npm install
cp .env.example .env
```

Fill in `.env`:

```
GROQ_API_KEY=your_groq_api_key
VITE_JSEARCH_API_KEY=your_jsearch_api_key
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
SESSION_SECRET=a_long_random_string
```

Create the database tables by running the SQL file in `supabase/migrations/` in the Supabase SQL editor. Then start the app:

```bash
npm run dev        # development
npm run build      # production build
npm start          # run the production build
```