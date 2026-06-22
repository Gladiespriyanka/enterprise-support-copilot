from pydantic import BaseSettings

class Settings(BaseSettings):
    qdrant_url: str = "http://localhost:6333"
    qdrant_api_key: str = ""
    database_url: str = "sqlite:///./support.db"

    class Config:
        env_file = ".env"

settings = Settings()
