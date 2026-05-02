import { create } from 'zustand';
import type { ApiRequest } from './requestStore';

interface HistoryState {
  history: ApiRequest[];
  setHistory: (history: ApiRequest[]) => void;
  addToHistory: (req: ApiRequest) => void;
}

export const useHistoryStore = create<HistoryState>((set) => ({
  history: [],
  setHistory: (history) => set({ history }),
  addToHistory: (req) => set((state) => ({ history: [req, ...state.history] })),
}));
