import { useEffect, useState } from "react";
import { Log } from "../components/types";
import { LOG_STREAM_ENDPOINT } from "../endpoints";

export function useLogStream() {
  const [logs, setLogs] = useState<Log[]>([]);
  const [project, setProject] = useState<string | null>(null);

  const selectProject = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setProject(event.target.value);
  }

  useEffect(() => {
    const endpoint = LOG_STREAM_ENDPOINT + (project? project : "");
    const eventSource = new EventSource(endpoint);
    console.log("Connecting to log stream at", endpoint);

    eventSource.onmessage = (event) => {
      try {
        const newLog: Log = JSON.parse(event.data);
        setLogs((prev) => [newLog, ...prev]);
      } catch (err) {
        console.error("Failed to parse log event:", err, event.data);
      }
    };

    eventSource.onerror = (error) => {
      console.error("EventSource connection error:", error);
      eventSource.close();
    };

    return () => eventSource.close();
  }, [project]);

  return { logs, selectProject };
}
