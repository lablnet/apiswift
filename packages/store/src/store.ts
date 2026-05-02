import { create } from 'zustand';

export interface ApiHeader {
  id: string;
  key: string;
  value: string;
  enabled: boolean;
}

export interface ApiRequest {
  id: string;
  method: string;
  url: string;
  headers: ApiHeader[];
  body: string;
  timestamp?: number;
}

export interface ApiResponse {
  status: number;
  statusText: string;
  data: any;
  headers: Record<string, string>;
  timeMs: number;
}

interface AppState {
  activeRequest: ApiRequest;
  activeResponse: ApiResponse | null;
  history: ApiRequest[];
  
  // Actions
  setActiveRequest: (req: Partial<ApiRequest>) => void;
  addHeader: () => void;
  updateHeader: (id: string, updates: Partial<ApiHeader>) => void;
  removeHeader: (id: string) => void;
  setActiveResponse: (res: ApiResponse | null) => void;
  addToHistory: (req: ApiRequest) => void;
  setHistory: (history: ApiRequest[]) => void;
}

const createEmptyRequest = (): ApiRequest => ({
  id: crypto.randomUUID(),
  method: 'GET',
  url: '',
  headers: [
    { id: crypto.randomUUID(), key: 'Accept', value: '*/*', enabled: true }
  ],
  body: ''
});

export const useStore = create<AppState>((set) => ({
  activeRequest: createEmptyRequest(),
  activeResponse: null,
  history: [],
  
  setActiveRequest: (req) => 
    set((state) => ({ 
      activeRequest: { ...state.activeRequest, ...req } 
    })),
    
  addHeader: () =>
    set((state) => ({
      activeRequest: {
        ...state.activeRequest,
        headers: [
          ...state.activeRequest.headers,
          { id: crypto.randomUUID(), key: '', value: '', enabled: true }
        ]
      }
    })),
    
  updateHeader: (id, updates) =>
    set((state) => ({
      activeRequest: {
        ...state.activeRequest,
        headers: state.activeRequest.headers.map(h => 
          h.id === id ? { ...h, ...updates } : h
        )
      }
    })),
    
  removeHeader: (id) =>
    set((state) => ({
      activeRequest: {
        ...state.activeRequest,
        headers: state.activeRequest.headers.filter(h => h.id !== id)
      }
    })),
    
  setActiveResponse: (res) => set({ activeResponse: res }),
  
  addToHistory: (req) => 
    set((state) => ({ history: [req, ...state.history] })),
    
  setHistory: (history) => set({ history })
}));
