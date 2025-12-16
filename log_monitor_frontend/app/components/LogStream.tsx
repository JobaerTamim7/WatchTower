"use client";
import { useEffect, useState } from "react";
import LogItem from "./LogItem";
import { LOG_STREAM_ENDPOINT } from "../endpoints";

type Log = {
  id: number;
  timestamp: string;
  level: string;
  message: string;
};

export default function LogStream() {
  const [logs, setLogs] = useState<Log[]>([]);

  useEffect(() => {
    const eventSource = new EventSource(LOG_STREAM_ENDPOINT);
    console.log("Connecting to log stream at", LOG_STREAM_ENDPOINT);

    eventSource.onmessage = (event) => {
      try {
        const newLog: Log = JSON.parse(event.data);
        setLogs((prev) => {
          const updated = [newLog, ...prev];
          return updated;
        });
      } catch (err) {
        console.error("Failed to parse log event:", err, event.data);
      }
    };

    eventSource.onerror = (error) => {
      console.error("EventSource connection error:", error);
      eventSource.close();
    };

    return () => eventSource.close();
  }, []);

  return (
    <section className="w-full max-w-5xl mx-auto rounded-xl border border-zinc-700 bg-zinc-900 shadow-lg">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-zinc-700">
        <div>
          <h2 className="text-xl font-semibold text-zinc-100">Live Log Stream</h2>
          <p className="text-sm text-zinc-400">Real-time application logs</p>
        </div>

        <div className="text-sm text-zinc-400 font-medium">{logs.length} logs</div>
      </header>

      {/* Stream */}
      <div className="max-h-[70vh] overflow-y-auto px-4 py-3 bg-zinc-800">
        {logs.length === 0 ? (
          <div className="py-12 text-center text-sm text-zinc-500">Waiting for logs…</div>
        ) : (
          <div className="space-y-3">
            {logs.map((log) => (
              <LogItem key={log.id} log={log} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
