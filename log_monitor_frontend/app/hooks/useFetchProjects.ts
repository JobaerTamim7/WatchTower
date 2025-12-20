import { useEffect, useState } from "react";
import { ALL_PROJECTS } from "../endpoints";

export function useFetchProjects() {
  const [projects, setProjects] = useState<string[]>([]);

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    const response = await fetch(ALL_PROJECTS);
    const data = await response.json();
    const projectNames = data?.projects;

    setProjects(projectNames);
    }

    return { projects };
}