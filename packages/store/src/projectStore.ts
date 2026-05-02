import { create } from 'zustand';
import type { ApiRequest } from './requestStore';

export interface Project {
  id: string;
  name: string;
  created_at: number;
}

export interface SavedRequest extends ApiRequest {
  project_id: string;
  name: string;
}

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
