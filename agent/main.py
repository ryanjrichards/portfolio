import json
import os

# load_dotenv must run before ddtrace imports so it can read DD_API_KEY at import time
from dotenv import load_dotenv
load_dotenv()

# Disable APM tracer — we use agentless LLMObs only, no local Datadog Agent
os.environ.setdefault("DD_TRACE_ENABLED", "false")

from ddtrace.llmobs import LLMObs
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from pydantic_ai import Agent
from pydantic_ai.messages import (
    ModelMessage,
    ModelRequest,
    ModelResponse,
    TextPart,
    UserPromptPart,
)

from context import SYSTEM_PROMPT

if os.getenv("DD_API_KEY"):
    try:
        LLMObs.enable(
            ml_app=os.getenv("DD_LLMOBS_ML_APP", "ask-ryan"),
            integrations_enabled=True,
            agentless_enabled=True,
        )
        print("Datadog LLM Observability enabled")
    except Exception as e:
        print(f"Warning: LLM Observability not enabled: {e}")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://ryanjrichards.io",
    ],
    allow_methods=["POST", "GET"],
    allow_headers=["Content-Type"],
)

agent = Agent("anthropic:claude-haiku-4-5-20251001", system_prompt=SYSTEM_PROMPT)


class Message(BaseModel):
    role: str  # "user" | "assistant"
    content: str


class ChatRequest(BaseModel):
    message: str
    history: list[Message] = []
    session_id: str | None = None


def to_model_messages(messages: list[Message]) -> list[ModelMessage]:
    result: list[ModelMessage] = []
    for msg in messages:
        if msg.role == "user":
            result.append(ModelRequest(parts=[UserPromptPart(content=msg.content)]))
        else:
            result.append(ModelResponse(parts=[TextPart(content=msg.content)]))
    return result


@app.post("/chat")
async def chat(req: ChatRequest):
    history = to_model_messages(req.history)

    async def generate():
        with LLMObs.agent(name="ask_ryan_chat") as span:
            if req.session_id and span:
                LLMObs.annotate(span=span, tags={"session_id": req.session_id})
            try:
                async with agent.run_stream(req.message, message_history=history) as result:
                    async for chunk in result.stream_text(delta=True):
                        yield f"data: {json.dumps({'text': chunk})}\n\n"
            except Exception as e:
                yield f"data: {json.dumps({'error': str(e)})}\n\n"
        yield "data: [DONE]\n\n"

    return StreamingResponse(
        generate(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
        },
    )


@app.get("/health")
async def health():
    return {"status": "ok"}
