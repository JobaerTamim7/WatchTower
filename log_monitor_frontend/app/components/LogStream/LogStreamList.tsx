import { Log } from "../types";
import LogItem from "../LogItem/LogItem";

export function LogStreamList({ logs }: { logs: Log[] }) {
  return (
    <div className="space-y-3">
      {logs.map((log) => (
        <LogItem key={log.id} {...log} />
      ))}
    </div>
  );
}
