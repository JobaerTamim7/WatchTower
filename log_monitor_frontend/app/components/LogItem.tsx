"use client";
import { useState } from "react";

type Log = {
  id: number;
  timestamp: string;
  level: string;
  message: string;
};

// Meaningful dark-mode colors for log levels
const levelStyles: Record<string, string> = {
  DEBUG: "bg-blue-800 text-blue-100",
  INFO: "bg-teal-800 text-teal-100",
  WARNING: "bg-amber-700 text-amber-100",
  ERROR: "bg-red-800 text-red-100",
  CRITICAL: "bg-red-950 text-red-200",
};

function formatTimestamp(ts: string): string {
  try {
    const timestamp = parseFloat(ts);
    const date = new Date(timestamp * 1000); 

    const pad = (n: number, len = 2) => String(n).padStart(len, "0");
    
    const year = date.getUTCFullYear();
    const month = pad(date.getUTCMonth() + 1);
    const day = pad(date.getUTCDate());
    const hour = pad(date.getUTCHours());
    const minute = pad(date.getUTCMinutes());
    const second = pad(date.getUTCSeconds());

    return `${year}-${month}-${day} ${hour}:${minute}:${second} UTC`;
  } catch {
    return ts;
  }
}


export default function LogItem({ log }: { log: Log }) {
  const [expanded, setExpanded] = useState(false);

  const summaryLine = log.message.split("\n")[0] || "";
  const summary =
    summaryLine.length > 120 ? summaryLine.slice(0, 117) + "…" : summaryLine;

  const levelClass = levelStyles[log.level] || "bg-zinc-700 text-zinc-100";

  return (
    <div className="mb-3 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 shadow hover:shadow-lg transition-all">
      <div className="flex gap-4">
        {/* Level badge */}
        <div className="w-24 shrink-0">
          <div
            className={`rounded-md px-2 py-1 text-center text-xs font-semibold uppercase tracking-wide ${levelClass}`}
          >
            {log.level}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-start justify-between gap-4">
            {/* Log summary */}
            <div className="text-sm font-medium text-zinc-100">{!expanded && summary}</div>

            {/* Timestamp & toggle */}
            <div className="flex items-center gap-2">
              <div className="font-mono text-xs text-zinc-400">{log.timestamp}</div>
              <button
                aria-label={expanded ? "Collapse log" : "Expand log"}
                onClick={() => setExpanded((v) => !v)}
                className="rounded-md p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 transition"
              >
                <svg
                  className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.936a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Full message */}
          {expanded && (
            <pre className="mt-3 rounded-lg bg-zinc-800 p-3 text-sm font-mono text-zinc-100 whitespace-pre-wrap border border-zinc-700">
              {log.message}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
