import { useRequestStore } from '@apiswift/store';

export function ResponsePanel() {
  const { activeResponse } = useRequestStore();

  if (!activeResponse) {
    return (
      <div className="h-[40%] border-t border-border flex flex-col bg-surface/30">
        <div className="p-2 border-b border-border flex justify-between items-center">
          <span className="font-semibold px-2">Response</span>
          <span className="text-xs text-textMuted">No request sent</span>
        </div>
        <div className="flex-1 flex items-center justify-center text-textMuted">
          Hit Send to get a response
        </div>
      </div>
    );
  }

  const isSuccess = activeResponse.status >= 200 && activeResponse.status < 300;
  const isError = activeResponse.status >= 400;

  return (
    <div className="h-[40%] border-t border-border flex flex-col bg-surface/30">
      <div className={`p-2 border-b border-border flex justify-between items-center text-white ${
        isSuccess ? 'bg-green-600 dark:bg-green-600/50 text-green-900 dark:text-green-100' : 
        isError ? 'bg-red-600 dark:bg-red-600/50 text-red-900 dark:text-red-100' : 
        'bg-yellow-500 dark:bg-yellow-600/50 text-yellow-900 dark:text-yellow-100'
      }`}>
        <div className="flex items-center gap-4 px-2">
          <span className="font-bold text-lg">{activeResponse.status} {activeResponse.statusText}</span>
        </div>
        <div className="text-sm opacity-80 px-2 font-medium">
          Time: {activeResponse.timeMs}ms
        </div>
      </div>
      
      <div className="flex-1 overflow-auto p-4 flex gap-4">
        <div className="w-1/3 border-r border-border pr-4 overflow-y-auto">
          <h3 className="text-xs font-semibold text-textMuted mb-2">RESPONSE HEADERS</h3>
          {Object.entries(activeResponse.headers).map(([k, v]) => (
            <div key={k} className="text-xs mb-1">
              <span className="font-medium text-primary-600 dark:text-primary-400">{k}:</span> <span className="text-textMuted break-all">{v}</span>
            </div>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto">
          <h3 className="text-xs font-semibold text-textMuted mb-2">BODY</h3>
          <pre className="text-xs font-mono text-text whitespace-pre-wrap">
            {typeof activeResponse.data === 'object' 
              ? JSON.stringify(activeResponse.data, null, 2) 
              : activeResponse.data}
          </pre>
        </div>
      </div>
    </div>
  );
}
