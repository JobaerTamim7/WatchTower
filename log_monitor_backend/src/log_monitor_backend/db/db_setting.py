from sqlmodel import SQLModel, create_engine, Session
from sqlalchemy.engine import Engine
from pathlib import Path
import os
from .db_utils import check_db, add_db_name

DB_DIR_PATH = os.getenv("DB_DIR_PATH")
if DB_DIR_PATH is None:
    DB_DIR_PATH = str(Path(__file__).resolve().parents[4] / "data")
    Path(DB_DIR_PATH).mkdir(parents=True, exist_ok=True)

def get_engine(project_name: str) -> Engine:
    if not DB_DIR_PATH:
        raise ValueError("DB_DIR_PATH is not set")

    db_file_path = Path(DB_DIR_PATH) / f"{project_name}.db"
    database_url = f"sqlite:///{db_file_path}"
    engine = create_engine(database_url, echo=False)
    SQLModel.metadata.create_all(engine)

    return engine
