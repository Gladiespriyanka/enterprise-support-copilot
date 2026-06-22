from enum import Enum
from typing import Any, Dict

class AgentState(Enum):
    IDLE = "idle"
    PROCESSING = "processing"
    ERROR = "error"

class StateManager:
    def __init__(self):
        self.state = AgentState.IDLE
        self.context: Dict[str, Any] = {}

    def update(self, state: AgentState, context: Dict[str, Any] | None = None):
        self.state = state
        if context is not None:
            self.context.update(context)

    def reset(self):
        self.state = AgentState.IDLE
        self.context.clear()
