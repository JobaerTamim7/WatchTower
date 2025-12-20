"use client";
import { useState } from "react";
import { Log } from "../types";
import { LevelBadge } from "./LevelBadge";
import { ExpandButton } from "./ExpandButton";
import { LogSummary } from "./LogSummary";
import { LogDetails } from "./LogDetails";

export default function LogItem(log: Log) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mb-3 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 shadow hover:shadow-lg transition-all">
      <div className="flex items-start gap-3">

        <div className="shrink-0">
          <LevelBadge level={log.level} />
        </div>

        <LogSummary message={log.message} timestamp={log.timestamp} />

        <ExpandButton expanded={expanded} onClick={() => setExpanded((v) => !v)} />
      </div>

      {expanded && <LogDetails log={log} />}
    </div>
  );
}
