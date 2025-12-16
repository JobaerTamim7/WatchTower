from log_monitor_backend.models import LogEntry
from log_monitor_backend.db.db import LogEntryRepository
from asyncio import sleep
import json

async def log_generator():
    last_id = 0
    repo = LogEntryRepository()
    
    while True:
        new_logs = repo.get_new_logs_since(last_id)
        for log in new_logs:
            yield f"data: {json.dumps(log.model_dump())}\n\n"
            last_id = log.id
        await sleep(2)


def save_log(log: LogEntry) -> bool:
    repo = LogEntryRepository()
    return repo.save(log)