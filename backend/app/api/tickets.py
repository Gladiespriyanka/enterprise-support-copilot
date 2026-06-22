from fastapi import APIRouter
from typing import List
from app.models.ticket import TicketCreate, TicketRead

router = APIRouter()

# In-memory ticket store for demo purposes
TICKETS: List[TicketRead] = []

@router.get("/", response_model=List[TicketRead])
async def list_tickets():
    return TICKETS

@router.post("/", response_model=TicketRead)
async def create_ticket(ticket: TicketCreate):
    new_ticket = TicketRead(id=len(TICKETS) + 1, **ticket.dict())
    TICKETS.append(new_ticket)
    return new_ticket
