import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  timeout: number;
  autoSave: boolean;
  
  // Actions
  updateTimeout: (timeout: number) => void;
  setAutoSave: (autoSave: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      timeout: 30000,
      autoSave: true,
      
      updateTimeout: (timeout) => set({ timeout }),
      setAutoSave: (autoSave) => set({ autoSave }),
    }),
    {
      name: 'apiswift-settings',
    }
  )
);
