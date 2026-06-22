from app.core.config import settings
import requests

class QdrantClient:
    def __init__(self, url: str | None = None, api_key: str | None = None):
        self.url = url or settings.qdrant_url
        self.api_key = api_key or settings.qdrant_api_key

    def health(self):
        response = requests.get(f"{self.url}/health")
        response.raise_for_status()
        return response.json()
