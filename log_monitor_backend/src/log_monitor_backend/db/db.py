from sqlmodel import Session, select
from log_monitor_backend.db.db_setting import engine
from log_monitor_backend.models import LogEntry
from typing import List
import logging

class LogEntryRepository:

    def save(self, log: LogEntry) -> bool:
        try:
            with Session(engine) as session:
                session.add(log)
                session.commit()
            return True
        
        except:
            logging.exception("Error saving log entry")
            return False
        
    def get_new_logs_since(self, last_id: int | None) -> List[LogEntry]:

        if last_id is None:
            last_id = 0
        try:
            with Session(engine) as session:
                stmt = select(LogEntry).where(LogEntry.id > last_id)    # type: ignore
                results = session.exec(statement=stmt)
                return list(results.all())
        except:
            logging.exception("Error retrieving new log entries")
            return []