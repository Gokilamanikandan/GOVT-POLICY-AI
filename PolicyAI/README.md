# PolicyAI — Government Policy Summarization & Citizen Assistant

PolicyAI helps citizens understand government policies by turning long, complex policy
PDFs into short, plain-language summaries. It also offers a policy-grounded chatbot,
an eligibility checker, and translation into regional languages (English, Tamil, Hindi).

## Tech Stack
- **Frontend:** React (Vite) + Tailwind CSS + React Router
- **Backend:** Node.js + Express
- **AI:** Google Gemini API (default) or OpenAI API
- **PDF parsing:** pdf-parse
- **Storage (MVP):** in-memory store on the backend (swap for MongoDB for persistence)

## Project Structure
```
PolicyAI/
├── frontend/
│   ├── src/
│   │   ├── components/   # Navbar, UploadBox, SummaryCard, ChatBox, EligibilityForm, ...
│   │   ├── pages/         # Home, UploadPage, SummaryPage, ChatPage, EligibilityPage, About
│   │   ├── context/        # ThemeContext (dark/light), PolicyContext (shared state)
│   │   ├── services/api.js # Axios client for the backend REST API
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
└── backend/
    ├── server.js
    ├── routes/          # /upload /summarize /chat /translate /eligibility
    ├── controllers/     # request handlers
    ├── services/        # aiService.js (Gemini/OpenAI), pdfService.js (pdf-parse + in-memory store)
    ├── middleware/errorHandler.js
    ├── uploads/         # uploaded PDFs land here (gitignored)
    └── package.json
```

## API Endpoints
| Method | Route          | Body                                   | Description                                   |
|--------|----------------|-----------------------------------------|------------------------------------------------|
| POST   | `/upload`      | `multipart/form-data`, field `policyFile` | Uploads a PDF, extracts text, returns `policyId` |
| POST   | `/summarize`   | `{ policyId }`                          | Generates a structured plain-language summary  |
| POST   | `/chat`        | `{ policyId, message }`                 | Answers a question grounded in the policy text |
| POST   | `/translate`   | `{ policyId, language }` (`en`\|`ta`\|`hi`) | Translates the summary                         |
| POST   | `/eligibility` | `{ policyId, userDetails }`             | Estimates eligibility from user-supplied details |

## Getting Started

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY (or switch AI_PROVIDER=openai and add OPENAI_API_KEY)
npm run dev        # starts on http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env
# VITE_API_BASE_URL defaults to http://localhost:5000 — change it if your backend runs elsewhere
npm run dev         # starts on http://localhost:5173
```

Open **http://localhost:5173** in your browser.

### Getting a Gemini API key
Go to [Google AI Studio](https://aistudio.google.com/app/apikey), create a free API key, and
paste it into `backend/.env` as `GEMINI_API_KEY`.

## Deployment

### Backend → Render
1. Push this repo to GitHub.
2. On [Render](https://render.com), create a **New Web Service** pointing at the `backend/` folder.
3. Build command: `npm install` — Start command: `npm start`.
4. Add environment variables from `backend/.env.example` (`GEMINI_API_KEY`, `AI_PROVIDER`, `CLIENT_ORIGIN` set to your deployed frontend URL, etc.).
5. Render gives you a URL like `https://policyai-backend.onrender.com`.

### Frontend → Vercel
1. On [Vercel](https://vercel.com), import the repo and set the **root directory** to `frontend/`.
2. Framework preset: Vite.
3. Add environment variable `VITE_API_BASE_URL` = your Render backend URL.
4. Deploy — Vercel gives you a URL like `https://policyai.vercel.app`.
5. Update `CLIENT_ORIGIN` on the Render backend to that Vercel URL and redeploy the backend.

## Notes for the Hackathon Demo
- The backend currently stores uploaded policy text **in memory** (a `Map`), which is enough for
  a live demo but resets on server restart — swap in MongoDB (`policyId → { text, summary }`) for
  a persistent version.
- All AI calls are routed through `backend/services/aiService.js`, so switching providers or models
  is a one-line change in `.env` (`AI_PROVIDER=gemini` or `AI_PROVIDER=openai`).
- Uploaded PDFs must contain selectable text; scanned/image-only PDFs aren't supported without
  adding OCR (e.g. Tesseract) as a follow-up feature.
