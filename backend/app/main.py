from fastapi import FastAPI
from app.api import tickets, chat

app = FastAPI(title="Enterprise Support Copilot")
app.include_router(tickets.router, prefix="/api/tickets", tags=["tickets"])
app.include_router(chat.router, prefix="/api/chat", tags=["chat"])

@app.get("/health")
async def health_check():
    return {"status": "ok"}
