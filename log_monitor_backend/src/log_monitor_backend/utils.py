from log_monitor_backend.models import LogEntry
from log_monitor_backend.db.db import LogEntryRepository
from log_monitor_backend.db.db_utils import add_db_name, check_db, list_db_names
from asyncio import sleep
import json
from typing import List

async def log_generator(project_name: str):
    last_id = 0
    repo = LogEntryRepository(project_name=project_name)
    
    while True:
        new_logs = repo.get_new_logs_since(last_id)
        for log in new_logs:
            yield f"data: {json.dumps(log.model_dump())}\n\n"
            last_id = log.id
        await sleep(2)


def save_log(log: LogEntry, project_name: str) -> bool:
    if not check_db(project_name):
        add_db_name(project_name)
    repo = LogEntryRepository(project_name=project_name)
    return repo.save(log)

def get_all_projects() -> List[str]:
    return [f.split(".")[0] for f in list_db_names()]