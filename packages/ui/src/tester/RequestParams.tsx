import { useState } from 'react';
import { useRequestStore } from '@apiswift/store';
import { ChevronDown, ChevronRight, Plus, Trash2 } from 'lucide-react';

export function RequestParams() {
  const { activeRequest, setActiveRequest } = useRequestStore();
  const [expanded, setExpanded] = useState(true);

  const params = activeRequest.params || [];

  const handleAddParam = () => {
    setActiveRequest({
      params: [...params, { id: crypto.randomUUID(), key: '', value: '', enabled: true }]
    });
  };

  const handleUpdateParam = (id: string, key: string, value: string, enabled: boolean) => {
    setActiveRequest({
      params: params.map(p => p.id === id ? { ...p, key, value, enabled } : p)
    });
  };

  const handleRemoveParam = (id: string) => {
    setActiveRequest({
      params: params.filter(p => p.id !== id)
    });
  };

  return (
    <div className="border-b border-border bg-background">
      <button 
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-2 p-2 text-xs font-bold text-textMuted hover:bg-surface/50 transition-colors uppercase tracking-wider"
      >
        {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        Query Parameters
      </button>
      
      {expanded && (
        <div className="p-4 space-y-2 max-h-48 overflow-y-auto">
          {params.length === 0 ? (
            <p className="text-sm text-textMuted italic">No query parameters</p>
          ) : (
            params.map(param => (
              <div key={param.id} className="flex gap-2 items-center">
                <input 
                  type="checkbox" 
                  checked={param.enabled}
                  onChange={e => handleUpdateParam(param.id, param.key, param.value, e.target.checked)}
                  className="rounded border-border text-primary-500 focus:ring-primary-500"
                />
                <input 
                  type="text" 
                  placeholder="Key" 
                  value={param.key}
                  onChange={e => handleUpdateParam(param.id, e.target.value, param.value, param.enabled)}
                  className="flex-1 bg-surface border border-border rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500"
                />
                <input 
                  type="text" 
                  placeholder="Value" 
                  value={param.value}
                  onChange={e => handleUpdateParam(param.id, param.key, e.target.value, param.enabled)}
                  className="flex-1 bg-surface border border-border rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500"
                />
                <button 
                  onClick={() => handleRemoveParam(param.id)}
                  className="p-1.5 text-textMuted hover:text-red-500 hover:bg-red-500/10 rounded transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
          <button 
            onClick={handleAddParam}
            className="text-primary-500 hover:text-primary-400 text-sm font-medium mt-2 flex items-center gap-1"
          >
            <Plus size={16} /> Add Param
          </button>
        </div>
      )}
    </div>
  );
}
