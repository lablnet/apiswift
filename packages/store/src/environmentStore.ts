import { create } from 'zustand';

export interface EnvironmentVariable {
  id: string;
  key: string;
  value: string;
  enabled: boolean;
}

export interface Environment {
  id: string;
  name: string;
  variables: EnvironmentVariable[];
}

interface EnvironmentState {
  environments: Environment[];
  activeEnvironmentId: string | null;
  
  // Actions
  addEnvironment: (name: string) => void;
  removeEnvironment: (id: string) => void;
  setActiveEnvironment: (id: string | null) => void;
  addVariable: (envId: string) => void;
  updateVariable: (envId: string, varId: string, updates: Partial<EnvironmentVariable>) => void;
  removeVariable: (envId: string, varId: string) => void;
  setEnvironments: (envs: Environment[]) => void;
}

export const useEnvironmentStore = create<EnvironmentState>((set) => ({
  environments: [
    {
      id: 'default-env',
      name: 'Global',
      variables: [
        { id: crypto.randomUUID(), key: 'baseUrl', value: 'http://localhost:3000', enabled: true }
      ]
    }
  ],
  activeEnvironmentId: 'default-env',

  addEnvironment: (name) => set((state) => ({
    environments: [...state.environments, { id: crypto.randomUUID(), name, variables: [] }]
  })),

  removeEnvironment: (id) => set((state) => ({
    environments: state.environments.filter(e => e.id !== id),
    activeEnvironmentId: state.activeEnvironmentId === id ? null : state.activeEnvironmentId
  })),

  setActiveEnvironment: (activeEnvironmentId) => set({ activeEnvironmentId }),

  addVariable: (envId) => set((state) => ({
    environments: state.environments.map(e => e.id === envId ? {
      ...e,
      variables: [...e.variables, { id: crypto.randomUUID(), key: '', value: '', enabled: true }]
    } : e)
  })),

  updateVariable: (envId, varId, updates) => set((state) => ({
    environments: state.environments.map(e => e.id === envId ? {
      ...e,
      variables: e.variables.map(v => v.id === varId ? { ...v, ...updates } : v)
    } : e)
  })),

  removeVariable: (envId, varId) => set((state) => ({
    environments: state.environments.map(e => e.id === envId ? {
      ...e,
      variables: e.variables.filter(v => v.id !== varId)
    } : e)
  })),

  setEnvironments: (environments) => set({ environments })
}));

// Utility to replace variables in a string
export const replaceVariables = (text: string, env: Environment | null): string => {
  if (!text || !env) return text;
  let result = text;
  env.variables.forEach(v => {
    if (v.enabled && v.key) {
      const regex = new RegExp(`{{${v.key}}}`, 'g');
      result = result.replace(regex, v.value);
    }
  });
  return result;
};
