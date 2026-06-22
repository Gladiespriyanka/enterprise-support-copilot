from app.rag.qdrant_client import QdrantClient

class Retriever:
    def __init__(self, collection_name: str = "support"):
        self.client = QdrantClient()
        self.collection_name = collection_name

    def search(self, query: str, top_k: int = 5):
        # Replace with actual RAG search logic when ready.
        return {
            "collection": self.collection_name,
            "query": query,
            "top_k": top_k,
            "hits": [],
        }
