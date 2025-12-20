export type Log = {
  id: number;
  timestamp: string;
  level: string;
  message: string;
  path_name: string;
  module: string;
  function: string;
};

export const levelStyles: Record<string, string> = {
  DEBUG: "bg-blue-800 text-blue-100",
  INFO: "bg-teal-800 text-teal-100",
  WARNING: "bg-amber-700 text-amber-100",
  ERROR: "bg-red-800 text-red-100",
  CRITICAL: "bg-red-950 text-red-200",
};
