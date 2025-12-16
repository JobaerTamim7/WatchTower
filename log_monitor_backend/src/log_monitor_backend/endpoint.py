from fastapi import APIRouter, Body
from fastapi.responses import StreamingResponse
from log_monitor_backend.schema import LogMessage
from log_monitor_backend.utils import log_generator, save_log

router = APIRouter()

@router.get("/logs/stream")
async def stream_logs():
    return StreamingResponse(log_generator(), media_type="text/event-stream")

@router.post("/logs")
def receive_log(log: LogMessage = Body()):

    success = save_log(log.mapLogEntry())
    if success:
        return {"status": "Log saved successfully"}
    else:
        return {"status": "Failed to save log"}, 500