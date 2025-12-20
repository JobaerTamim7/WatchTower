"use client";
import { useLogStream } from "../../hooks/useLogStream";
import { LogStreamHeader } from "./LogStreamHeader";
import { LogStreamEmpty } from "./LogStreamEmpty";
import { LogStreamList } from "./LogStreamList";
import { useState } from "react";

export default function LogStream() {
  const { logs, selectProject } = useLogStream();

  return (
    <section className="w-full max-w-5xl mx-auto rounded-xl border border-zinc-700 bg-zinc-900 shadow-lg">
      <LogStreamHeader logCount={logs.length} selectProject={selectProject} />

      <div className="max-h-[70vh] overflow-y-auto px-4 py-3 bg-zinc-800">
        {logs.length === 0 ? (
          <LogStreamEmpty />
        ) : (
          <LogStreamList logs={logs} />
        )}
      </div>
    </section>
  );
}
