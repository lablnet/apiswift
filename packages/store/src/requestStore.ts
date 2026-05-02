import { create } from 'zustand';

export interface ApiHeader {
  id: string;
  key: string;
  value: string;
  enabled: boolean;
}

export interface ApiParam {
  id: string;
  key: string;
  value: string;
  enabled: boolean;
}

export interface ApiFormParam extends ApiParam {
  type: 'text' | 'file';
}

export interface ApiAssertion {
  id: string;
  source: 'status' | 'time' | 'body';
  property?: string;
  operator: 'equals' | 'not_equals' | 'contains' | 'less_than' | 'greater_than';
  value: string;
}

export interface ApiRequest {
  id: string;
  method: string;
  url: string;
  headers: ApiHeader[];
  headerType: 'form' | 'raw';
  rawHeaders?: string;
  params: ApiParam[];
  body: string;
  bodyType: 'json' | 'form' | 'text' | 'graphql' | 'none';
  formBody?: ApiFormParam[];
  authType: 'none' | 'bearer' | 'basic';
  bearerToken: string;
  basicUser: string;
  basicPass: string;
  assertions?: ApiAssertion[];
  timestamp?: number;
}

export interface ApiResponse {
  status: number;
  statusText: string;
  data: any;
  headers: Record<string, string>;
  timeMs: number;
}

interface RequestState {
  activeRequest: ApiRequest;
  activeResponse: ApiResponse | null;
  
  // Actions
  setActiveRequest: (req: Partial<ApiRequest>) => void;
  addHeader: () => void;
  updateHeader: (id: string, updates: Partial<ApiHeader>) => void;
  removeHeader: (id: string) => void;
  
  addParam: () => void;
  updateParam: (id: string, updates: Partial<ApiParam>) => void;
  removeParam: (id: string) => void;

  setActiveResponse: (res: ApiResponse | null) => void;
  resetRequest: (req?: ApiRequest) => void;

  // Form Body Actions
  addFormParam: () => void;
  updateFormParam: (id: string, updates: Partial<ApiFormParam>) => void;
  removeFormParam: (id: string) => void;
}

const createEmptyRequest = (): ApiRequest => ({
  id: crypto.randomUUID(),
  method: 'GET',
  url: '',
  headers: [
    { id: crypto.randomUUID(), key: 'Accept', value: '*/*', enabled: true }
  ],
  headerType: 'form',
  params: [],
  body: '',
  bodyType: 'json',
  formBody: [],
  authType: 'none',
  bearerToken: '',
  basicUser: '',
  basicPass: '',
  assertions: []
});

export const useRequestStore = create<RequestState>((set) => ({
  activeRequest: createEmptyRequest(),
  activeResponse: null,
  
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

  addParam: () =>
    set((state) => ({
      activeRequest: {
        ...state.activeRequest,
        params: [
          ...state.activeRequest.params,
          { id: crypto.randomUUID(), key: '', value: '', enabled: true }
        ]
      }
    })),
    
  updateParam: (id, updates) =>
    set((state) => ({
      activeRequest: {
        ...state.activeRequest,
        params: state.activeRequest.params.map(p => 
          p.id === id ? { ...p, ...updates } : p
        )
      }
    })),
    
  removeParam: (id) =>
    set((state) => ({
      activeRequest: {
        ...state.activeRequest,
        params: state.activeRequest.params.filter(p => p.id !== id)
      }
    })),

  addFormParam: () =>
    set((state) => ({
      activeRequest: {
        ...state.activeRequest,
        formBody: [
          ...(state.activeRequest.formBody || []),
          { id: crypto.randomUUID(), key: '', value: '', enabled: true, type: 'text' }
        ]
      }
    })),
    
  updateFormParam: (id, updates) =>
    set((state) => ({
      activeRequest: {
        ...state.activeRequest,
        formBody: (state.activeRequest.formBody || []).map(p => 
          p.id === id ? { ...p, ...updates } : p
        )
      }
    })),
    
  removeFormParam: (id) =>
    set((state) => ({
      activeRequest: {
        ...state.activeRequest,
        formBody: (state.activeRequest.formBody || []).filter(p => p.id !== id)
      }
    })),
    
  setActiveResponse: (res) => set({ activeResponse: res }),
  
  resetRequest: (req) => set({ activeRequest: req || createEmptyRequest(), activeResponse: null })
}));
