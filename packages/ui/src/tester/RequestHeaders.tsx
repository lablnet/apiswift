import { useState } from 'react';
import { useRequestStore } from '@apiswift/store';
import { Plus, Trash2 } from 'lucide-react';
import { Autocomplete } from '../components/Autocomplete';
import { COMMON_HEADERS, COMMON_HEADER_VALUES } from '@apiswift/lib';

export function RequestHeaders() {
  const { activeRequest, setActiveRequest } = useRequestStore();
  const [tab, setTab] = useState<'HEADERS' | 'AUTH'>('HEADERS');

  const headers = activeRequest.headers || [];

  const handleAddHeader = () => {
    setActiveRequest({
      headers: [...headers, { id: crypto.randomUUID(), key: '', value: '', enabled: true }]
    });
  };

  const handleUpdateHeader = (id: string, key: string, value: string, enabled: boolean) => {
    setActiveRequest({
      headers: headers.map(h => h.id === id ? { ...h, key, value, enabled } : h)
    });
  };

  const handleRemoveHeader = (id: string) => {
    setActiveRequest({
      headers: headers.filter(h => h.id !== id)
    });
  };

  return (
    <div className="flex-1 flex flex-col border-r border-border bg-background min-h-[300px]">
      <div className="flex border-b border-border">
        <button 
          onClick={() => setTab('HEADERS')}
          className={`flex-1 py-2 text-xs font-bold transition-colors uppercase tracking-wider ${tab === 'HEADERS' ? 'border-b-2 border-primary-500 text-primary-500' : 'border-transparent text-textMuted hover:text-text'}`}
        >
          Headers
        </button>
        <button 
          onClick={() => setTab('AUTH')}
          className={`flex-1 py-2 text-xs font-bold transition-colors uppercase tracking-wider ${tab === 'AUTH' ? 'border-b-2 border-primary-500 text-primary-500' : 'border-transparent text-textMuted hover:text-text'}`}
        >
          Auth
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {tab === 'HEADERS' && (
          <div className="space-y-2">
            {headers.map(header => (
              <div key={header.id} className="flex gap-2 items-center">
                <input 
                  type="checkbox" 
                  checked={header.enabled}
                  onChange={e => handleUpdateHeader(header.id, header.key, header.value, e.target.checked)}
                  className="rounded border-border text-primary-500 focus:ring-primary-500"
                />
                <Autocomplete
                  value={header.key}
                  onChange={val => handleUpdateHeader(header.id, val, header.value, header.enabled)}
                  options={COMMON_HEADERS}
                  placeholder="Header"
                  className="w-1/2"
                />
                <Autocomplete
                  value={header.value}
                  onChange={val => handleUpdateHeader(header.id, header.key, val, header.enabled)}
                  options={COMMON_HEADER_VALUES[header.key] || []}
                  placeholder="Value"
                  className="w-1/2"
                />
                <button 
                  onClick={() => handleRemoveHeader(header.id)}
                  className="p-1.5 text-textMuted hover:text-red-500 hover:bg-red-500/10 rounded transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
            <button 
              onClick={handleAddHeader}
              className="text-primary-500 hover:text-primary-400 text-sm font-medium mt-2 flex items-center gap-1"
            >
              <Plus size={16} /> Add Header
            </button>
          </div>
        )}

        {tab === 'AUTH' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-textMuted mb-2">Auth Type</label>
              <select
                value={activeRequest.authType || 'none'}
                onChange={e => setActiveRequest({ authType: e.target.value as any })}
                className="bg-surface border border-border text-sm p-2 rounded w-full max-w-xs"
              >
                <option value="none">No Auth</option>
                <option value="bearer">Bearer Token</option>
                <option value="basic">Basic Auth</option>
              </select>
            </div>

            {activeRequest.authType === 'bearer' && (
              <div className="max-w-md">
                <label className="block text-sm font-medium text-textMuted mb-1">Token</label>
                <input 
                  type="text" 
                  value={activeRequest.bearerToken || ''}
                  onChange={e => setActiveRequest({ bearerToken: e.target.value })}
                  placeholder="Enter Bearer Token" 
                  className="w-full bg-surface border border-border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 font-mono"
                />
              </div>
            )}

            {activeRequest.authType === 'basic' && (
              <div className="max-w-md space-y-3">
                <div>
                  <label className="block text-sm font-medium text-textMuted mb-1">Username</label>
                  <input 
                    type="text" 
                    value={activeRequest.basicUser || ''}
                    onChange={e => setActiveRequest({ basicUser: e.target.value })}
                    placeholder="Username" 
                    className="w-full bg-surface border border-border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-textMuted mb-1">Password</label>
                  <input 
                    type="password" 
                    value={activeRequest.basicPass || ''}
                    onChange={e => setActiveRequest({ basicPass: e.target.value })}
                    placeholder="Password" 
                    className="w-full bg-surface border border-border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 font-mono"
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
