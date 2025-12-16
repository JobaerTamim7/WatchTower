from log_monitor_backend.models import LogEntryBase, LogEntry

class LogMessage(LogEntryBase):

    def mapLogEntry(self) -> LogEntry:
        return LogEntry(
            timestamp=self.timestamp,
            level=self.level,
            message=self.message,
            path_name=self.path_name,
            module=self.module,
            function=self.function,
        )