import { useState } from 'react';
import { useRequestStore } from '@apiswift/store';

export function RequestBody() {
  const { activeRequest, setActiveRequest } = useRequestStore();
  const [format, setFormat] = useState('JSON');

  return (
    <div className="flex-1 flex flex-col bg-background min-h-[300px]">
      <div className="flex border-b border-border items-center px-4 py-1.5 justify-between">
        <span className="text-xs font-bold text-textMuted uppercase tracking-wider">Body</span>
        <select
          value={format}
          onChange={e => setFormat(e.target.value)}
          className="bg-surface border border-border text-xs py-1 px-2 rounded font-medium text-textMuted focus:outline-none"
        >
          <option>JSON</option>
          <option>Text</option>
          <option>GraphQL</option>
        </select>
      </div>

      <div className="flex-1 p-4 relative">
        {format === 'GraphQL' ? (
          <div className="flex flex-col h-full gap-4">
            <div className="flex-1 flex flex-col">
              <label className="text-xs font-semibold text-textMuted mb-1">Query</label>
              <textarea 
                value={activeRequest.body}
                onChange={(e) => setActiveRequest({ body: e.target.value })}
                className="flex-1 bg-surface border border-border rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 font-mono resize-none w-full"
                placeholder="query { ... }"
                spellCheck="false"
              />
            </div>
            {/* Minimal Variables UI for GraphQL, assuming user puts a JSON string for variables */}
            <div className="h-1/3 flex flex-col">
              <label className="text-xs font-semibold text-textMuted mb-1">GraphQL Variables (JSON)</label>
              <textarea 
                className="flex-1 bg-surface border border-border rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 font-mono resize-none w-full"
                placeholder='{"id": 1}'
                spellCheck="false"
              />
            </div>
          </div>
        ) : (
          <textarea 
            value={activeRequest.body}
            onChange={(e) => setActiveRequest({ body: e.target.value })}
            className="absolute inset-4 bg-surface border border-border rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 font-mono resize-none"
            placeholder={format === 'JSON' ? '{\n  "key": "value"\n}' : 'Enter raw body text...'}
            spellCheck="false"
          />
        )}
      </div>
    </div>
  );
}
