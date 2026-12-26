import os

class Settings:
    DATABASE_URL = os.getenv(
        "DATABASE_URL",
        "postgresql+psycopg://taskuser:taskpass@db:5432/taskdb"
    )
    SECRET_KEY = os.getenv("SECRET_KEY", "local-development-only-change-me")
    ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "60"))

settings = Settings()
