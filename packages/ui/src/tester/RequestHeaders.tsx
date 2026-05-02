import { useState } from 'react';
import { useRequestStore } from '@apiswift/store';
import { COMMON_HEADER_VALUES } from '@apiswift/lib';
import { Plus, Trash2, Shield, Settings2 } from 'lucide-react';
import { Autocomplete } from '../components/Autocomplete';
import { Input } from '../components/Input';
import { cn } from '../lib/utils';

export function RequestHeaders() {
  const {
    activeRequest,
    setActiveRequest,
    addHeader,
    updateHeader,
    removeHeader
  } = useRequestStore();
  const [tab, setTab] = useState<'HEADERS' | 'AUTH'>('HEADERS');

  return (
    <div className="flex-1 flex flex-col bg-background h-full">
      <div className="flex items-center px-4 h-11 border-b border-border bg-surface/30">
        <button
          onClick={() => setTab('HEADERS')}
          className={cn(
            "flex items-center gap-2 px-4 h-full text-[11px] font-bold transition-all uppercase tracking-wider border-b-2",
            tab === 'HEADERS'
              ? "border-primary-500 text-primary-500 bg-primary-500/5"
              : "border-transparent text-textMuted hover:text-text hover:bg-surface"
          )}
        >
          <Settings2 className="w-3.5 h-3.5" />
          Headers
        </button>
        <button
          onClick={() => setTab('AUTH')}
          className={cn(
            "flex items-center gap-2 px-4 h-full text-[11px] font-bold transition-all uppercase tracking-wider border-b-2",
            tab === 'AUTH'
              ? "border-primary-500 text-primary-500 bg-primary-500/5"
              : "border-transparent text-textMuted hover:text-text hover:bg-surface"
          )}
        >
          <Shield className="w-3.5 h-3.5" />
          Auth
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {tab === 'HEADERS' && (
          <div className="p-4 space-y-4">
            <div className="flex justify-between items-center h-8">
              <span className="text-[10px] font-bold text-textMuted uppercase tracking-[0.2em]">Request Headers</span>
              <button
                onClick={addHeader}
                className="flex items-center gap-1.5 text-[10px] font-bold text-primary-500 hover:text-primary-400 transition-all uppercase tracking-widest bg-primary-500/5 hover:bg-primary-500/10 px-2 py-1 rounded border border-primary-500/10"
              >
                <Plus className="w-3 h-3" />
                Add Header
              </button>
            </div>

            <div className="space-y-2">
              {activeRequest.headers.map((header) => (
                <div key={header.id} className="flex items-center gap-2 group animate-in fade-in slide-in-from-left-1 duration-200">
                  <input
                    type="checkbox"
                    checked={header.enabled}
                    onChange={(e) => updateHeader(header.id, { enabled: e.target.checked })}
                    className="w-4 h-4 rounded border-border text-primary-500 focus:ring-primary-500 bg-surface accent-primary-500 cursor-pointer"
                  />
                  <div className="flex-1 grid grid-cols-2 gap-2">
                    <Autocomplete
                      value={header.key}
                      onChange={(val) => updateHeader(header.id, { key: val })}
                      options={Object.keys(COMMON_HEADER_VALUES)}
                      placeholder="Key"
                    />
                    <Input
                      value={header.value}
                      onChange={(e) => updateHeader(header.id, { value: e.target.value })}
                      placeholder="Value"
                    />
                  </div>
                  <button
                    onClick={() => removeHeader(header.id)}
                    className="p-2 text-textMuted hover:text-red-500 hover:bg-red-500/10 rounded-md transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {activeRequest.headers.length === 0 && (
                <div className="py-12 text-center border-2 border-dashed border-border rounded-xl">
                  <p className="text-xs text-textMuted">No headers defined for this request.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'AUTH' && (
          <div className="p-6 space-y-6 animate-in fade-in duration-300">
            <div className="max-w-md">
              <label className="block text-[10px] font-bold text-textMuted uppercase tracking-widest mb-2 ml-1">Authentication Type</label>
              <select
                value={activeRequest.authType || 'none'}
                onChange={e => setActiveRequest({ authType: e.target.value as any })}
                className="w-full bg-surface border border-border text-sm p-3 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all cursor-pointer hover:border-borderSecondary"
              >
                <option value="none">No Authentication</option>
                <option value="bearer">Bearer Token</option>
                <option value="basic">Basic Auth</option>
              </select>
            </div>

            {activeRequest.authType === 'bearer' && (
              <div className="max-w-md animate-in slide-in-from-top-2 duration-300">
                <Input
                  label="Bearer Token"
                  type="text"
                  value={activeRequest.bearerToken || ''}
                  onChange={e => setActiveRequest({ bearerToken: e.target.value })}
                  placeholder="Paste your token here..."
                  className="font-mono"
                />
                <p className="mt-2 text-[10px] text-textMuted italic ml-1">
                  Sent as: Authorization: Bearer &lt;token&gt;
                </p>
              </div>
            )}

            {activeRequest.authType === 'basic' && (
              <div className="max-w-md space-y-4 animate-in slide-in-from-top-2 duration-300">
                <Input
                  label="Username"
                  type="text"
                  value={activeRequest.basicUser || ''}
                  onChange={e => setActiveRequest({ basicUser: e.target.value })}
                  placeholder="Username"
                />
                <Input
                  label="Password"
                  type="password"
                  value={activeRequest.basicPass || ''}
                  onChange={e => setActiveRequest({ basicPass: e.target.value })}
                  placeholder="Password"
                />
                <p className="mt-2 text-[10px] text-textMuted italic ml-1">
                  Sent as: Authorization: Basic &lt;base64&gt;
                </p>
              </div>
            )}

            {activeRequest.authType === 'none' && (
              <div className="py-12 text-center border-2 border-dashed border-border rounded-xl">
                <p className="text-xs text-textMuted">This request will be sent without any authentication headers.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
