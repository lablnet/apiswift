import { create } from 'zustand';
import type { Project, SavedRequest } from '@apiswift/lib';

interface ProjectState {
  projects: Project[];
  activeProjectRequests: SavedRequest[];
  activeProjectId: string | null;
  setProjects: (projects: Project[]) => void;
  setActiveProject: (id: string | null) => void;
  setActiveProjectRequests: (requests: SavedRequest[]) => void;
}

export const useProjectStore = create<ProjectState>((set) => ({
  projects: [],
  activeProjectRequests: [],
  activeProjectId: null,
  setProjects: (projects) => set({ projects }),
  setActiveProject: (activeProjectId) => set({ activeProjectId }),
  setActiveProjectRequests: (activeProjectRequests) => set({ activeProjectRequests })
}));
