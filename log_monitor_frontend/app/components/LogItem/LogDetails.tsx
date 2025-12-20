import { Log } from "../types";

export function LogDetails({ log }: { log: Log }) {
  return (
    <div className="mt-3 space-y-2 text-xs text-zinc-300">
      <div className="rounded-lg bg-zinc-800 p-3 border border-zinc-700">
        <pre className="font-mono whitespace-pre-wrap">{log.message}</pre>
      </div>
      <div className="grid grid-cols-3 gap-2 text-zinc-400">
        <div>
          <span className="text-zinc-500">Module:</span> {log.module}
        </div>
        <div>
          <span className="text-zinc-500">Function:</span> {log.function}
        </div>
        <div>
          <span className="text-zinc-500">Path:</span> {log.path_name}
        </div>
      </div>
    </div>
  );
}
