from typing import Optional
from app.models.base import BaseSchema

class TicketBase(BaseSchema):
    title: str
    description: str
    status: str = "open"
    assigned_to: Optional[str] = None

class TicketCreate(TicketBase):
    pass

class TicketRead(TicketBase):
    id: int
