import { useState } from 'react';
import { useRequestStore } from '@apiswift/store';
import { Autocomplete } from '../components/Autocomplete';
import { COMMON_HEADERS } from '@apiswift/lib';

export function RequestTabs() {
  const [activeTab, setActiveTab] = useState<'Params' | 'Headers' | 'Auth' | 'Body'>('Headers');
  const store = useRequestStore();
  const req = store.activeRequest;

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-background">
      {/* Tab Navigation */}
      <div className="flex border-b border-border px-4 pt-2 space-x-6">
        {['Params', 'Headers', 'Auth', 'Body'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`pb-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab ? 'border-primary-500 text-primary-500' : 'border-transparent text-textMuted hover:text-text'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-4">
        
        {/* PARAMS TAB */}
        {activeTab === 'Params' && (
          <div>
            <h3 className="text-sm font-semibold text-textMuted mb-4">QUERY PARAMETERS</h3>
            <div className="space-y-2 mb-4">
              {req.params.map(param => (
                <div key={param.id} className="flex gap-2 items-center">
                  <input 
                    type="checkbox" 
                    checked={param.enabled}
                    onChange={(e) => store.updateParam(param.id, { enabled: e.target.checked })}
                    className="rounded border-border bg-surface" 
                  />
                  <input 
                    type="text" 
                    value={param.key}
                    onChange={(e) => store.updateParam(param.id, { key: e.target.value })}
                    placeholder="Key"
                    className="bg-transparent border-b border-border px-2 py-1 text-sm w-1/3 focus:outline-none focus:border-primary-500" 
                  />
                  <span className="text-textMuted">=</span>
                  <input 
                    type="text" 
                    value={param.value}
                    onChange={(e) => store.updateParam(param.id, { value: e.target.value })}
                    placeholder="Value"
                    className="bg-transparent border-b border-border px-2 py-1 text-sm flex-1 focus:outline-none focus:border-primary-500" 
                  />
                  <button onClick={() => store.removeParam(param.id)} className="text-textMuted hover:text-red-500 px-2">×</button>
                </div>
              ))}
            </div>
            <button onClick={store.addParam} className="text-sm text-primary-500 hover:text-primary-400">+ Add param</button>
          </div>
        )}

        {/* HEADERS TAB */}
        {activeTab === 'Headers' && (
          <div>
            <h3 className="text-sm font-semibold text-textMuted mb-4">HEADERS</h3>
            <div className="space-y-2 mb-4">
              {req.headers.map(header => (
                <div key={header.id} className="flex gap-2 items-center">
                  <input 
                    type="checkbox" 
                    checked={header.enabled}
                    onChange={(e) => store.updateHeader(header.id, { enabled: e.target.checked })}
                    className="rounded border-border bg-surface" 
                  />
                  <Autocomplete 
                    value={header.key}
                    onChange={(val) => store.updateHeader(header.id, { key: val })}
                    options={COMMON_HEADERS}
                    placeholder="Key"
                    className="bg-transparent border-b border-border px-2 py-1 text-sm w-full focus:outline-none focus:border-primary-500"
                  />
                  <span className="text-textMuted">:</span>
                  <input 
                    type="text" 
                    value={header.value}
                    onChange={(e) => store.updateHeader(header.id, { value: e.target.value })}
                    placeholder="Value"
                    className="bg-transparent border-b border-border px-2 py-1 text-sm flex-1 focus:outline-none focus:border-primary-500" 
                  />
                  <button onClick={() => store.removeHeader(header.id)} className="text-textMuted hover:text-red-500 px-2">×</button>
                </div>
              ))}
            </div>
            <button onClick={store.addHeader} className="text-sm text-primary-500 hover:text-primary-400">+ Add header</button>
          </div>
        )}

        {/* AUTH TAB */}
        {activeTab === 'Auth' && (
          <div className="max-w-md">
            <h3 className="text-sm font-semibold text-textMuted mb-4">AUTHORIZATION</h3>
            <select 
              value={req.authType}
              onChange={(e) => store.setActiveRequest({ authType: e.target.value as any })}
              className="w-full bg-surface border border-border rounded-md px-3 py-2 text-sm mb-6"
            >
              <option value="none">No Auth</option>
              <option value="bearer">Bearer Token</option>
              <option value="basic">Basic Auth</option>
            </select>

            {req.authType === 'bearer' && (
              <div>
                <label className="block text-xs font-medium text-textMuted mb-1">Token</label>
                <input 
                  type="text" 
                  value={req.bearerToken}
                  onChange={(e) => store.setActiveRequest({ bearerToken: e.target.value })}
                  placeholder="Enter token..." 
                  className="w-full bg-surface border border-border rounded-md px-3 py-2 text-sm"
                />
              </div>
            )}

            {req.authType === 'basic' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-textMuted mb-1">Username</label>
                  <input 
                    type="text" 
                    value={req.basicUser}
                    onChange={(e) => store.setActiveRequest({ basicUser: e.target.value })}
                    className="w-full bg-surface border border-border rounded-md px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-textMuted mb-1">Password</label>
                  <input 
                    type="password" 
                    value={req.basicPass}
                    onChange={(e) => store.setActiveRequest({ basicPass: e.target.value })}
                    className="w-full bg-surface border border-border rounded-md px-3 py-2 text-sm"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* BODY TAB */}
        {activeTab === 'Body' && (
          <div className="h-full flex flex-col">
            <textarea 
              value={req.body}
              onChange={(e) => store.setActiveRequest({ body: e.target.value })}
              className="flex-1 bg-surface border border-border rounded-md p-4 font-mono text-sm resize-none focus:outline-none focus:ring-1 focus:ring-primary-500"
              placeholder="Enter request body here..."
            />
          </div>
        )}

      </div>
    </div>
  );
}
