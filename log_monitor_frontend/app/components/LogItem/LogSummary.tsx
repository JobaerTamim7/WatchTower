export function LogSummary({
  message,
  timestamp,
}: {
  message: string;
  timestamp: string;
}) {
  const summaryLine = message.split("\n")[0] || "";
  const summary =
    summaryLine.length > 100 ? summaryLine.slice(0, 97) + "…" : summaryLine;

  return (
    <div className="flex items-center gap-4 flex-1">
      <div className="text-sm font-medium text-zinc-100 min-w-0 flex-1 truncate">
        {summary}
      </div>
      <div className="font-mono text-xs text-zinc-400 shrink-0">
        {timestamp}
      </div>
    </div>
  );
}
