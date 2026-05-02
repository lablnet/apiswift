import { useState } from 'react';
import { useRequestStore } from '@apiswift/store';
import { ResponseAssertions } from './ResponseAssertions';
import { cn } from '../lib/utils';
import { FileJson, ListFilter, ShieldCheck } from 'lucide-react';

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
      <div className="flex-1 flex flex-col bg-background h-full">
        <div className="flex items-center px-4 h-11 border-b border-border bg-surface/30">
          <span className="text-[11px] font-bold text-textMuted uppercase tracking-wider">Response</span>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-12 text-center opacity-50">
          <div className="w-16 h-16 rounded-full bg-surface/50 border border-border flex items-center justify-center mb-4">
            <FileJson className="w-8 h-8 text-textMuted/20" />
          </div>
          <p className="text-xs font-medium text-textMuted uppercase tracking-[0.2em]">Ready to receive response</p>
        </div>
      </div>
    );
  }

  const isSuccess = activeResponse.status >= 200 && activeResponse.status < 300;
  const isError = activeResponse.status >= 400;

  return (
    <div className="flex-1 flex flex-col bg-background h-full overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center px-4 py-2 md:h-11 border-b border-border bg-surface/30 justify-between gap-3 md:gap-0">
        <div className="flex h-full overflow-x-auto no-scrollbar">
          <button 
            onClick={() => setTab('BODY')}
            className={cn(
              "flex items-center gap-2 px-4 h-9 md:h-full text-[10px] md:text-[11px] font-bold transition-all uppercase tracking-wider border-b-2 shrink-0",
              tab === 'BODY' ? "border-primary-500 text-primary-500 bg-primary-500/5" : "border-transparent text-textMuted hover:text-text hover:bg-surface"
            )}
          >
            <FileJson className="w-3.5 h-3.5" />
            Body
          </button>
          <button 
            onClick={() => setTab('HEADERS')}
            className={cn(
              "flex items-center gap-2 px-4 h-9 md:h-full text-[10px] md:text-[11px] font-bold transition-all uppercase tracking-wider border-b-2 shrink-0",
              tab === 'HEADERS' ? "border-primary-500 text-primary-500 bg-primary-500/5" : "border-transparent text-textMuted hover:text-text hover:bg-surface"
            )}
          >
            <ListFilter className="w-3.5 h-3.5" />
            Headers
          </button>
          <button 
            onClick={() => setTab('ASSERTIONS')}
            className={cn(
              "flex items-center gap-2 px-4 h-9 md:h-full text-[10px] md:text-[11px] font-bold transition-all uppercase tracking-wider border-b-2 shrink-0",
              tab === 'ASSERTIONS' ? "border-primary-500 text-primary-500 bg-primary-500/5" : "border-transparent text-textMuted hover:text-text hover:bg-surface"
            )}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Tests
            {assertions.length > 0 && (
              <span className={cn("w-2 h-2 rounded-full", testsPassed ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" : "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]")} />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 md:gap-4 text-[10px] md:text-[11px] font-bold uppercase tracking-wider">
          <div className={cn(
            "flex items-center gap-2 px-2 md:px-3 py-1 rounded-full border",
            isSuccess ? "text-green-500 bg-green-500/10 border-green-500/20" : isError ? "text-red-500 bg-red-500/10 border-red-500/20" : "text-yellow-500 bg-yellow-500/10 border-yellow-500/20"
          )}>
            <span className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-current animate-pulse" />
            {activeResponse.status} {activeResponse.statusText}
          </div>
          <div className="px-2 md:px-3 py-1 rounded-full bg-primary-500/10 text-primary-500 border border-primary-500/20">
            {activeResponse.timeMs} ms
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-auto bg-surface/10 p-4">
        {tab === 'BODY' && (
          <pre className="text-[13px] font-mono text-text whitespace-pre bg-surface p-6 rounded-xl border border-border shadow-inner leading-relaxed">
            {typeof activeResponse.data === 'object' 
              ? JSON.stringify(activeResponse.data, null, 2) 
              : activeResponse.data}
          </pre>
        )}

        {tab === 'HEADERS' && (
          <div className="space-y-2 max-w-4xl mx-auto">
            {Object.entries(activeResponse.headers).map(([k, v]) => (
              <div key={k} className="flex items-start gap-4 p-3 rounded-lg border border-border bg-surface hover:border-borderSecondary transition-colors group">
                <span className="text-[11px] font-bold text-textMuted uppercase tracking-widest w-40 flex-shrink-0 pt-0.5">{k}</span>
                <span className="text-sm text-textSecondary break-all font-mono group-hover:text-text transition-colors">{v}</span>
              </div>
            ))}
          </div>
        )}

        {tab === 'ASSERTIONS' && (
          <div className="max-w-4xl mx-auto">
            <ResponseAssertions />
          </div>
        )}
      </div>
    </div>
  );
}
