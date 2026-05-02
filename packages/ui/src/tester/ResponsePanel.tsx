import React, { useState } from 'react';
import { useRequestStore } from '@apiswift/store';
import { ResponseAssertions } from './ResponseAssertions';

export function ResponsePanel() {
  const { activeResponse, activeRequest } = useRequestStore();
  const [tab, setTab] = useState<'BODY' | 'HEADERS' | 'ASSERTIONS'>('BODY');

  const assertions = activeRequest.assertions || [];
  const testsPassed = assertions.length > 0 && activeResponse ? assertions.every(a => {
    try {
      let actualValue: any;
      if (a.source === 'status') actualValue = activeResponse.status.toString();
      else if (a.source === 'time') actualValue = activeResponse.timeMs;
      else if (a.source === 'body') {
        actualValue = typeof activeResponse.data === 'object' ? JSON.stringify(activeResponse.data) : String(activeResponse.data);
      }
      switch (a.operator) {
        case 'equals': return actualValue === a.value;
        case 'not_equals': return actualValue !== a.value;
        case 'contains': return String(actualValue).includes(a.value);
        case 'less_than': return Number(actualValue) < Number(a.value);
        case 'greater_than': return Number(actualValue) > Number(a.value);
        default: return false;
      }
    } catch { return false; }
  }) : null;

  if (!activeResponse) {
    return (
      <div className="flex-1 border-t border-border flex flex-col bg-background min-h-[250px]">
        <div className="flex border-b border-border">
          <span className="py-2 px-4 text-xs font-bold border-b-2 border-transparent text-textMuted uppercase tracking-wider">
            Response
          </span>
        </div>
        <div className="flex-1 flex items-center justify-center text-textMuted text-sm">
          Send a request to get a response
        </div>
      </div>
    );
  }

  const isSuccess = activeResponse.status >= 200 && activeResponse.status < 300;
  const isError = activeResponse.status >= 400;

  return (
    <div className="flex-1 border-t border-border flex flex-col bg-background min-h-[250px] relative">
      <div className="flex border-b border-border items-center justify-between">
        <div className="flex">
          <button 
            onClick={() => setTab('BODY')}
            className={`py-2 px-4 text-xs font-bold transition-colors uppercase tracking-wider ${tab === 'BODY' ? 'border-b-2 border-primary-500 text-primary-500' : 'border-b-2 border-transparent text-textMuted hover:text-text'}`}
          >
            Body
          </button>
          <button 
            onClick={() => setTab('HEADERS')}
            className={`py-2 px-4 text-xs font-bold transition-colors uppercase tracking-wider ${tab === 'HEADERS' ? 'border-b-2 border-primary-500 text-primary-500' : 'border-b-2 border-transparent text-textMuted hover:text-text'}`}
          >
            Headers
          </button>
          <button 
            onClick={() => setTab('ASSERTIONS')}
            className={`py-2 px-4 text-xs font-bold transition-colors uppercase tracking-wider flex items-center gap-1 ${tab === 'ASSERTIONS' ? 'border-b-2 border-primary-500 text-primary-500' : 'border-b-2 border-transparent text-textMuted hover:text-text'}`}
          >
            Tests
            {assertions.length > 0 && (
              <span className={`w-2 h-2 rounded-full ${testsPassed ? 'bg-green-500' : 'bg-red-500'}`} />
            )}
          </button>
        </div>

        <div className="flex items-center gap-4 px-4 text-sm font-medium">
          <span className={`${isSuccess ? 'text-green-500' : isError ? 'text-red-500' : 'text-yellow-500'}`}>
            {activeResponse.status} {activeResponse.statusText}
          </span>
          <span className="text-primary-500">{activeResponse.timeMs} ms</span>
        </div>
      </div>
      
      <div className="flex-1 overflow-auto bg-surface/30">
        {tab === 'BODY' && (
          <pre className="p-4 text-xs font-mono text-text whitespace-pre-wrap">
            {typeof activeResponse.data === 'object' 
              ? JSON.stringify(activeResponse.data, null, 2) 
              : activeResponse.data}
          </pre>
        )}

        {tab === 'HEADERS' && (
          <div className="p-4 space-y-2">
            {Object.entries(activeResponse.headers).map(([k, v]) => (
              <div key={k} className="text-sm">
                <span className="font-semibold text-textMuted">{k}:</span> <span className="text-text break-all font-mono">{v}</span>
              </div>
            ))}
          </div>
        )}

        {tab === 'ASSERTIONS' && (
          <ResponseAssertions />
        )}
      </div>
    </div>
  );
}
