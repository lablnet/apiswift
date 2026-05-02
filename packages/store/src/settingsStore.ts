import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  timeout: number;
  autoSave: boolean;
  showNavigation: boolean;
  
  // Actions
  updateTimeout: (timeout: number) => void;
  setAutoSave: (autoSave: boolean) => void;
  setShowNavigation: (show: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      timeout: 30000,
      autoSave: true,
      showNavigation: true,
      
      updateTimeout: (timeout) => set({ timeout }),
      setAutoSave: (autoSave) => set({ autoSave }),
      setShowNavigation: (showNavigation) => set({ showNavigation }),
    }),
    {
      name: 'apiswift-settings',
    }
  )
);
