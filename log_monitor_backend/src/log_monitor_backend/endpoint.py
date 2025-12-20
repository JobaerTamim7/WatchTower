from fastapi import APIRouter, Body
from fastapi.responses import StreamingResponse
from log_monitor_backend.schema import LogMessage
from log_monitor_backend.utils import log_generator, save_log,get_all_projects

router = APIRouter(prefix="/logs", tags=["logs"])

@router.get("/stream/{project_name}")
async def stream_logs(project_name: str):
    return StreamingResponse(log_generator(project_name), media_type="text/event-stream")

@router.post("/{project_name}")
def receive_log(project_name: str, log: LogMessage = Body()):

    success = save_log(log.mapLogEntry(), project_name)
    if success:
        return {"status": "Log saved successfully"}, 200
    else:
        return {"status": "Failed to save log"}, 500
    
@router.get("/projects")
def get_projects():
    projects = get_all_projects()
    return {"projects": projects}
    