# 🏛️ PolicyAI — Government Policy Summarization & Citizen Assistant

**Understand Government Policies. Know Your Rights. Make Informed Decisions.**

PolicyAI is an AI-powered platform designed to make government policies easier for everyone to understand. It transforms complex government policy PDFs into simple, easy-to-read summaries and provides an interactive AI assistant to answer policy-related questions. Citizens can also explore eligibility requirements and translate policy information into regional languages such as Tamil, Hindi, and English.

## 🚀 Project Overview

Government policies often contain lengthy documents and complicated terminology, making it difficult for ordinary citizens to understand important information.

PolicyAI bridges this gap using Artificial Intelligence and Natural Language Processing. Users can upload government policy documents, receive simplified summaries, ask questions through an AI chatbot, check estimated eligibility for government schemes, and access information in their preferred language.

The main goal is to make government policy information more accessible, understandable, and citizen-friendly.

## ✨ Key Features

- **📄 Smart PDF Upload:** Upload government policy documents in PDF format.
- **🤖 AI-Powered Summarization:** Convert lengthy policy documents into concise, structured summaries.
- **💬 Policy Assistant Chatbot:** Ask questions and receive answers grounded in the uploaded policy.
- **✅ Eligibility Checker:** Enter personal details to receive an estimated assessment of scheme eligibility.
- **🌐 Multilingual Translation:** Translate policy summaries into English, Tamil, and Hindi.
- **⚡ Real-Time Processing:** Process uploaded documents and generate AI responses.
- **🎨 Modern User Interface:** Responsive and user-friendly interface for citizens.
- **🔐 Environment-Based API Configuration:** Securely configure AI provider credentials through environment variables.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React (Vite) | Frontend development |
| Tailwind CSS | Styling and responsive design |
| React Router | Frontend navigation |
| Node.js | Backend runtime |
| Express.js | REST API development |
| Google Gemini API | AI summarization and chatbot |
| OpenAI API | Alternative AI provider |
| pdf-parse | PDF text extraction |
| Axios | Frontend API communication |
| JavaScript | Application development |
| In-Memory Map | Temporary policy data storage |

## 📂 Project Structure

```text
PolicyAI/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── UploadBox.jsx
│   │   │   ├── SummaryCard.jsx
│   │   │   ├── ChatBox.jsx
│   │   │   └── EligibilityForm.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── UploadPage.jsx
│   │   │   ├── SummaryPage.jsx
│   │   │   ├── ChatPage.jsx
│   │   │   ├── EligibilityPage.jsx
│   │   │   └── About.jsx
│   │   │
│   │   ├── context/
│   │   │   ├── ThemeContext.jsx
│   │   │   └── PolicyContext.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
├── backend/
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   │   ├── aiService.js
│   │   └── pdfService.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── README.md
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/PolicyAI.git
cd PolicyAI
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure:

```env
PORT=5000
AI_PROVIDER=gemini
GEMINI_API_KEY=your_gemini_api_key
CLIENT_ORIGIN=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/upload` | Upload a government policy PDF |
| POST | `/summarize` | Generate a simplified policy summary |
| POST | `/chat` | Ask questions about an uploaded policy |
| POST | `/translate` | Translate the policy summary |
| POST | `/eligibility` | Estimate government scheme eligibility |

## 🤖 AI Capabilities

PolicyAI uses AI to provide the following services:

- Understand and simplify complex policy information.
- Extract important points from uploaded policy documents.
- Generate answers based on the uploaded policy content.
- Translate summaries into supported regional languages.
- Compare user-provided details with eligibility conditions stated in the policy.

**AI Providers:**
- Google Gemini API — Default provider.
- OpenAI API — Alternative provider.

## 🌍 Deployment

| Platform | Purpose |
|---|---|
| Render | Backend hosting |
| Vercel | Frontend hosting |
| GitHub | Source code management |
| Google AI Studio | Gemini API key generation |

### Deployment Steps

1. Upload the project to GitHub.
2. Deploy the backend using Render.
3. Deploy the frontend using Vercel.
4. Configure the frontend API URL.
5. Add the required API credentials to backend environment variables.
6. Configure the backend CORS origin with the deployed frontend URL.

## 🎯 Project Objectives

- Make government policies easier for citizens to understand.
- Reduce the difficulty of reading lengthy policy documents.
- Improve access to government scheme information.
- Provide multilingual access to important policy details.
- Help citizens understand scheme eligibility conditions.
- Use AI technology to improve digital public service accessibility.

## 🔮 Future Enhancements

- Integration with MongoDB for permanent policy storage.
- OCR support for scanned PDF documents.
- Voice-based policy assistant.
- Support for additional Indian regional languages.
- Government scheme recommendation system.
- Official government policy database integration.
- User authentication and personal policy history.
- Improved eligibility assessment with source-based explanations.

## ⚠️ Important Disclaimer

PolicyAI provides AI-generated summaries and preliminary eligibility estimates for informational purposes only. It does not represent an official government service or guarantee scheme approval. Citizens should verify eligibility, deadlines, and application requirements using the relevant official government sources.

## 👨‍💻 Developer

**GOKILAMANIKANDAN P**

B.E. Computer Science and Engineering

Interested in Artificial Intelligence, Full-Stack Development, and Cloud Computing.

## 📄 License

This project is available under the **MIT License**. See the `LICENSE` file for details.

---

⭐ If you find this project useful, consider giving it a star on GitHub!

**PolicyAI — Simplifying Policies. Empowering Citizens.**
