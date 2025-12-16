from sqlmodel import SQLModel
from log_monitor_backend.db.db_setting import engine
from log_monitor_backend.models import LogEntry

def init_db():
    SQLModel.metadata.create_all(engine)


if __name__ == "__main__":
    init_db()