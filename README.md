# CareerAI – AI Career Platform

A full-stack web app that helps job seekers analyse their resume, find matching jobs, build a resume and prepare for interviews, powered by the Google Gemini API.

**Live demo:** <https://career-ai-kohl-nu.vercel.app/> &nbsp;|&nbsp; **API:** <https://career-ai-q5gv.onrender.com>

## Features

- **Resume Analyser** – upload a PDF and get an ATS score with strengths and weaknesses.
- **Job Matcher** – find suitable roles from an uploaded resume or from manually entered skills and experience.
- **Resume Builder** – create a resume from a form, or improve an existing PDF, and export it as PDF.
- **Interview Prep** – generate interview questions for HR and technical rounds from a resume or skills.
- **Google Sign-In** – OAuth 2.0 login with JWT-protected API routes.
- **Free tier and subscriptions** – 3 free AI requests per user, then paid plans through Razorpay (test mode) with server-side payment verification.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS, React Router, Axios, jsPDF |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB Atlas with Mongoose |
| Auth | Google OAuth 2.0 (auth-code flow), JWT |
| AI | Google Gemini API (`@google/genai`) |
| Payments | Razorpay |
| Hosting | Render (backend), Vercel (frontend) |

## Project Structure

```
.
├── backend
│   └── src
│       ├── config        # db, google oauth, prompts
│       ├── controllers   # ai, user, payment
│       ├── middlewares   # auth (JWT), error handling
│       ├── models        # User
│       ├── routes
│       └── index.ts
└── frontend
    └── src
        ├── components
        ├── context       # app/user state
        ├── pages         # Analyse, JobMatcher, BuildResume, Interview, Account
        └── main.tsx
```

## API Overview

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/user/login` | No | Exchange Google auth code for a JWT |
| GET | `/api/user/me` | Yes | Current user profile |
| POST | `/api/ai/analyse` | Yes | Analyse a resume PDF |
| POST | `/api/ai/job-matcher` | Yes | Match jobs |
| POST | `/api/ai/interview` | Yes | Generate interview questions |
| POST | `/api/ai/resume-build` | Yes | Build or improve a resume |
| POST | `/api/payment/checkout` | Yes | Create a Razorpay order |
| POST | `/api/payment/verify` | Yes | Verify payment signature and activate the subscription |
| GET | `/health` | No | Health check |

## How It Works

1. The user signs in with Google. The frontend sends the auth code to the backend, which exchanges it with Google, creates or finds the user in MongoDB and returns a JWT (valid for 15 days).
2. The frontend sends the JWT in the `Authorization: Bearer` header. Middleware verifies it before any protected route runs.
3. AI routes check the user's quota (3 free requests, or an active subscription), send the prompt and PDF to Gemini, and return structured JSON.
4. For payments, the backend creates a Razorpay order, the user pays in the Razorpay popup, and the backend verifies the HMAC signature before activating the subscription.

## Getting Started

### Prerequisites
- Node.js 18+
- A MongoDB Atlas cluster (with your IP allowed in Network Access)
- Google OAuth client (Web application) – add `http://localhost:5173` as an authorized JavaScript origin
- Gemini API key from https://aistudio.google.com/apikey
- Razorpay account in test mode

### 1. Clone
```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
```

### 2. Backend
```bash
cd backend
cp .env.example .env     # then fill in your values
npm install
npm run build
npm start
```

`backend/.env`:
```
PORT=5000
MONGO_URI=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
JWT_SEC=
API_KEY_GEMINI=
Razorpay_Key=
Razorpay_Secret=
```

### 3. Frontend
```bash
cd frontend
cp .env.example .env     # then fill in your values
npm install
npm run dev
```

`frontend/.env`:
```
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=
VITE_RAZORPAY_KEY=
```

Open http://localhost:5173. The backend runs on http://localhost:5000.

> Never commit `.env` files. Only the Razorpay **key id** goes in the frontend, never the secret.

## Deployment

- **Backend (Render):** root directory `backend`, build command `npm install && npm run build`, start command `npm start`, and add the backend environment variables.
- **Frontend (Vercel):** root directory `frontend`, add the `VITE_*` variables, and add a `vercel.json` with a rewrite to `/` so React Router paths work on refresh.
- Add the deployed frontend URL to the Google OAuth authorized JavaScript origins.

## Possible Improvements

- Save history of analyses and generated resumes
- Rate limiting and request validation
- Automated tests and CI
- API documentation with Swagger

## Author

**Your Name** – [GitHub](https://github.com/<jadhavritesh2202>) · [LinkedIn](<linkedin.com/in/ritesh-jadhav22>)
