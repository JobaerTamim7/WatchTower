import { useFetchProjects } from "@/app/hooks/useFetchProjects";

export function LogStreamHeader({ logCount, selectProject }: { logCount: number, selectProject: (event: React.ChangeEvent<HTMLSelectElement>) => void }) {
  const { projects } = useFetchProjects();


  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-zinc-700">
      <div className="text-sm text-zinc-400 font-medium mb-1">
        <select className="text-sm text-white bg-zinc-800 rounded-md" onChange={selectProject}>
          <option value="">All Projects</option>
          {projects.map((project) => (
            <option key={project} value={project}>
              {project}
            </option>
          ))}
        </select>
      </div>

      <div className="text-center">
        <h2 className="text-xl font-semibold text-zinc-100">Live Log Stream</h2>
        <p className="text-sm text-zinc-400">Real-time application logs</p>
      </div>

      <div className="text-sm text-zinc-400 font-medium">{logCount} logs</div>
    </header>
  );
}
