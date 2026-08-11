from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1.router import api_router
from app.core.config import settings
from app.core.logging import setup_logging
from app.database.database import init_database


@asynccontextmanager
async def lifespan(application: FastAPI):
    setup_logging()
    await init_database()

    yield


app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="Local-first AI assistant backend.",
    lifespan=lifespan,
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(
    api_router,
    prefix="/api/v1",
)


@app.get("/")
async def root() -> dict[str, str]:
    return {
        "message": "NAVIA backend is running",
        "version": settings.app_version,
    }