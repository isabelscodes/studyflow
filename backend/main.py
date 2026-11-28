
import requests

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


app = FastAPI(
    title="StudyFlow AI",
    description="AI-powered student learning assistant",
    version="1.1.0"
)

# Frontend configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Local AI configuration
OLLAMA_URL = "http://localhost:11434/api/chat"
MODEL_NAME = "llama3.2:3b"


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=10000)


@app.get("/")
def home():
    return {
        "message": "Welcome to StudyFlow AI!",
        "status": "running",
        "version": "1.1.0"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "StudyFlow AI"
    }


@app.post("/ai/chat")
def chat_with_ai(request: ChatRequest):

    message = request.message.strip()

    if not message:
        raise HTTPException(
            status_code=422,
            detail="Message cannot be empty."
        )

    try:
        response = requests.post(
            OLLAMA_URL,
            json={
                "model": MODEL_NAME,
                "messages": [
                    {
                        "role": "system",
                        "content": (
                            "You are StudyFlow AI, a friendly, "
                            "knowledgeable and encouraging study assistant. "
                            "Explain difficult concepts clearly, "
                            "use examples, encourage critical thinking, "
                            "and help students understand rather than "
                            "simply memorize information."
                        )
                    },
                    {
                        "role": "user",
                        "content": message
                    }
                ],
                "stream": False
            },
            timeout=120
        )

        response.raise_for_status()

        data = response.json()
        reply = data.get("message", {}).get("content")

        if not reply:
            raise HTTPException(
                status_code=502,
                detail="The AI returned an empty response."
            )

        return {
            "reply": reply,
            "model": MODEL_NAME,
            "status": "success"
        }

    except requests.exceptions.Timeout:
        raise HTTPException(
            status_code=504,
            detail="The AI took too long to respond. Please try again."
        )

    except requests.exceptions.ConnectionError:
        raise HTTPException(
            status_code=503,
            detail="Cannot connect to Ollama. Make sure it is running."
        )

    except requests.exceptions.RequestException:
        raise HTTPException(
            status_code=502,
            detail="There was a problem communicating with the AI."
        )
