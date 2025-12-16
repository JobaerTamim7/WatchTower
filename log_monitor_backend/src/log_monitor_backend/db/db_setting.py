from sqlmodel import SQLModel, create_engine, Session
from pathlib import Path
import os

DB_PATH = os.getenv("DB_PATH")
if DB_PATH is None:
    DB_PATH = Path(__file__).resolve().parents[4] / "log_monitor.db"

DB_URL = f"sqlite:///{DB_PATH}"

engine = create_engine(DB_URL, echo=False)

SQLModel.metadata.create_all(engine)
