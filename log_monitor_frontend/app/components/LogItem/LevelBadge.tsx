import { levelStyles } from "../types";

export function LevelBadge({ level }: { level: string }) {
  const levelClass = levelStyles[level] || "bg-zinc-700 text-zinc-100";
  return (
    <div
      className={`rounded-md px-2 py-1 text-center text-xs font-semibold uppercase tracking-wide ${levelClass}`}
    >
      {level}
    </div>
  );
}
