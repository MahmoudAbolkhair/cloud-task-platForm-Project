from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from .database import engine, Base
from .models.user import User
from .models.task import Task
from .routes import auth, tasks

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Convenient for this learning project. For production, use Alembic migrations.
    Base.metadata.create_all(bind=engine)
    yield

app = FastAPI(title="Cloud Task Platform API", version="1.0.0", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict to your frontend domain before production.
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth.router)
app.include_router(tasks.router)

@app.get("/health")
def health():
    with engine.connect() as connection:
        connection.execute(text("SELECT 1"))
    return {"status": "healthy", "database": "connected"}

@app.get("/")
def root():
    return {"message": "Cloud Task Platform API", "docs": "/docs"}
