import { useState } from 'react';
import { useRequestStore } from '@apiswift/store';
import { COMMON_HEADER_VALUES } from '@apiswift/lib';
import { Plus, Trash2, Shield, Settings2, Code } from 'lucide-react';
import { Autocomplete } from '../components/Autocomplete';
import { Input } from '../components/Input';
import { Textarea } from '../components/Textarea';
import { Button } from '../components/Button';
import { Select } from '../components/Select';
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
      <div className="flex items-center px-4 h-11 border-b border-border bg-surface/30 justify-between">
        <div className="flex items-center h-full">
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

        {tab === 'HEADERS' && (
          <div className="w-24 mr-2">
            <Select
              value={activeRequest.headerType || 'form'}
              onChange={(e) => setActiveRequest({ headerType: e.target.value as any })}
              options={[
                { value: 'form', label: 'Form' },
                { value: 'raw', label: 'Raw' }
              ]}
              className="py-1 h-7 text-[9px]"
            />
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        {tab === 'HEADERS' && (
          <div className="p-4 space-y-4">
            {activeRequest.headerType === 'form' ? (
              <>
                <div className="flex justify-between items-center h-8">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-textMuted uppercase tracking-[0.2em]">Request Headers</span>
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={addHeader}
                  >
                    <Plus className="w-3 h-3" />
                    Add Header
                  </Button>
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
                      <Button
                        variant="danger"
                        size="icon"
                        onClick={() => removeHeader(header.id)}
                        className="opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                  {activeRequest.headers.length === 0 && (
                    <div className="py-12 text-center border-2 border-dashed border-border rounded-xl">
                      <p className="text-xs text-textMuted">No headers defined for this request.</p>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="space-y-2 animate-in fade-in duration-300">
                <div className="flex items-center gap-2 mb-2 ml-1">
                   <Code className="w-3.5 h-3.5 text-primary-500" />
                   <span className="text-[10px] font-bold text-textMuted uppercase tracking-widest">Raw Headers (Key: Value)</span>
                </div>
                <Textarea
                  value={activeRequest.rawHeaders || ''}
                  onChange={(e) => setActiveRequest({ rawHeaders: e.target.value })}
                  placeholder="Content-Type: application/json&#10;Authorization: Bearer my-token"
                  className="min-h-[200px] font-mono text-xs leading-relaxed p-4"
                />
              </div>
            )}
          </div>
        )}

        {tab === 'AUTH' && (
          <div className="p-6 space-y-6 animate-in fade-in duration-300">
            <div className="max-w-md">
              <Select
                label="Authentication Type"
                value={activeRequest.authType || 'none'}
                onChange={e => setActiveRequest({ authType: e.target.value as any })}
                options={[
                  { value: 'none', label: 'No Authentication' },
                  { value: 'bearer', label: 'Bearer Token' },
                  { value: 'basic', label: 'Basic Auth' }
                ]}
              />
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
