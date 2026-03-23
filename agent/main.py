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
from langchain_anthropic import ChatAnthropic
from langchain_core.messages import AIMessage, HumanMessage, SystemMessage
from pydantic import BaseModel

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

llm = ChatAnthropic(
    model="claude-haiku-4-5-20251001",
    streaming=True,
    max_tokens=1024,
)


class Message(BaseModel):
    role: str  # "user" | "assistant"
    content: str


class ChatRequest(BaseModel):
    message: str
    history: list[Message] = []
    session_id: str | None = None


def to_langchain_messages(history: list[Message], user_message: str) -> list:
    messages = [SystemMessage(content=SYSTEM_PROMPT)]
    for msg in history:
        if msg.role == "user":
            messages.append(HumanMessage(content=msg.content))
        else:
            messages.append(AIMessage(content=msg.content))
    messages.append(HumanMessage(content=user_message))
    return messages


@app.post("/chat")
async def chat(req: ChatRequest):
    messages = to_langchain_messages(req.history, req.message)

    async def generate():
        full_response: list[str] = []
        with LLMObs.agent(name="ask_ryan_chat") as span:
            tags: dict = {}
            if req.session_id:
                tags["session_id"] = req.session_id
            LLMObs.annotate(
                span=span,
                input_data=req.message,
                tags=tags if tags else None,
            )
            try:
                async for chunk in llm.astream(messages):
                    if chunk.content:
                        full_response.append(chunk.content)
                        yield f"data: {json.dumps({'text': chunk.content})}\n\n"
            except Exception as e:
                LLMObs.annotate(span=span, tags={"error": str(e)})
                yield f"data: {json.dumps({'error': str(e)})}\n\n"
            finally:
                if full_response:
                    LLMObs.annotate(span=span, output_data="".join(full_response))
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
