
# StudyFlow

<p align="center">
  <img src="public/screenshots/dashboard.png" alt="StudyFlow Dashboard" width="100%">
</p>

A student productivity and AI-powered learning application built with React, TypeScript, and Python.

StudyFlow combines academic organization tools with AI-assisted learning to make studying more manageable.


## Features

- **AI Study Assistant** – Ask questions and get explanations using a locally hosted Llama 3.2 model.
- **Flashcards** – Generate and create flashcards for different subjects.
- **Spaced Repetition** – Schedule flashcard reviews based on recall difficulty using an SM-2-inspired algorithm.
- **Dashboard** – View assignments, deadlines, and study activity.
- **Calendar** – Keep track of academic schedules.
- **Focus Timer** – Manage focused study sessions.

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Python, FastAPI |
| AI | Ollama, Llama 3.2 3B |
| Styling | CSS |
| Icons | Lucide React |
| Storage | Browser localStorage |

## Project Structure

```text
studyflow/
├── backend/
│   ├── main.py
│   └── requirements.txt
├── public/
├── src/
│   ├── features/
│   │   ├── assistant/
│   │   └── flashcards/
│   ├── App.tsx
│   └── ...
├── package.json
└── README.md
```

## Running Locally

### Requirements
- Node.js
- Python
- Ollama

### Frontend

```bash
npm install
npm run dev
```

### Backend

```bash
cd backend
python -m venv venv
```

Activate the environment:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies and start FastAPI:

```bash
pip install -r requirements.txt
uvicorn main:app --reload
```

### AI Model

Install the local model:

```bash
ollama pull llama3.2:3b
```

Make sure Ollama is running before using the AI assistant.

The backend API runs at `http://127.0.0.1:8000`.

API documentation is available at `http://127.0.0.1:8000/docs`.

## Build

```bash
npm run build
```

## Current Limitations

- Flashcard data is stored in browser localStorage.
- User authentication and cloud synchronization are not implemented.
- The AI assistant requires a locally running Ollama instance.
- PDF processing and production deployment are not yet implemented.

## About

StudyFlow is a personal project focused on exploring full-stack development, local AI integration, and tools for improving the student learning experience.

**Built by Isa.**