from sqlmodel import SQLModel, Field
from pydantic import field_validator
from typing import Optional
from enum import Enum
from datetime import datetime, timezone
import logging

class LogLevel(str,Enum):
    DEBUG = "DEBUG"
    INFO = "INFO"
    WARNING = "WARNING"
    ERROR = "ERROR"
    CRITICAL = "CRITICAL"

class LogEntryBase(SQLModel):

    timestamp: str
    level: LogLevel    
    message: str = Field(max_length=2000)

    path_name: Optional[str] = Field(default=None, max_length=255)
    module: Optional[str] = Field(default=None, max_length=100)
    function: Optional[str] = Field(default=None, max_length=100)    

    @field_validator("timestamp",mode="before")
    def parse_timestamp(cls, v) -> str:
        try:
            formated_time = datetime.fromtimestamp(float(v), tz=timezone.utc).strftime("%Y-%m-%d %H:%M:%S.%f %Z")
            return formated_time
        except Exception as e:
            logging.exception("Error parsing timestamp")
            raise e
class LogEntry(LogEntryBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)