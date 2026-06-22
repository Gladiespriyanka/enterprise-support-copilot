from app.agents.state import StateManager

class ConversationGraph:
    def __init__(self):
        self.state = StateManager()
        self.nodes: list[dict] = []

    def add_node(self, node: dict):
        self.nodes.append(node)

    def get_history(self) -> list[dict]:
        return self.nodes
