from fastapi import FastAPI
from log_monitor_backend.endpoint import router as sse_router
from fastapi.middleware.cors import CORSMiddleware
from log_monitor_backend.startup import lifespan

app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(sse_router)
