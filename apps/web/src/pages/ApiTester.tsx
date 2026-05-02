import { useEffect, useState } from 'react';
import { useStore } from '@apiswift/store';
import { executeRequest, initDb, saveRequestToHistory, getHistory } from '@apiswift/lib';

export default function ApiTester() {
  const store = useStore();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Initialize DB and load history
    initDb().then(() => {
      getHistory().then(history => {
        store.setHistory(history);
      });
    });
  }, []);

  const handleSend = async () => {
    setLoading(true);
    store.setActiveResponse(null);
    
    // Create new history entry
    const reqToSave = { ...store.activeRequest, timestamp: Date.now(), id: crypto.randomUUID() };
    
    try {
      const response = await executeRequest(store.activeRequest);
      store.setActiveResponse(response);
      
      // Save to db
      await saveRequestToHistory(reqToSave);
      
      // Update local state
      const newHistory = await getHistory();
      store.setHistory(newHistory);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const activeReq = store.activeRequest;

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-background">
      {/* Sidebar */}
      <div className="w-64 border-r border-border bg-surface/30 flex flex-col">
        <div className="flex border-b border-border">
          <button className="flex-1 py-3 text-sm font-medium border-b-2 border-primary-500 text-primary-400">HISTORY</button>
          <button className="flex-1 py-3 text-sm font-medium text-textMuted hover:text-text">REPOSITORY</button>
        </div>
        <div className="p-4 flex-1 overflow-y-auto space-y-2">
          {store.history.length === 0 ? (
            <p className="text-sm text-textMuted text-center mt-4">NO SAVED DATA</p>
          ) : (
            store.history.map(item => (
              <div 
                key={item.id} 
                className="p-2 rounded hover:bg-surface cursor-pointer text-sm"
                onClick={() => store.setActiveRequest(item)}
              >
                <div className="flex items-center gap-2">
                  <span className={`font-bold ${
                    item.method === 'GET' ? 'text-green-400' :
                    item.method === 'POST' ? 'text-blue-400' :
                    item.method === 'PUT' ? 'text-orange-400' :
                    item.method === 'DELETE' ? 'text-red-400' : 'text-purple-400'
                  }`}>{item.method}</span>
                  <span className="truncate text-textMuted">{item.url || 'Unnamed'}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* URL Bar */}
        <div className="p-4 border-b border-border bg-surface/50">
          <div className="flex gap-2">
            <select 
              value={activeReq.method} 
              onChange={(e) => store.setActiveRequest({ method: e.target.value })}
              className="bg-surface border border-border rounded-md px-3 py-2 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-primary-500 w-24"
            >
              <option>GET</option>
              <option>POST</option>
              <option>PUT</option>
              <option>DELETE</option>
              <option>PATCH</option>
            </select>
            <input 
              type="text" 
              value={activeReq.url}
              onChange={(e) => store.setActiveRequest({ url: e.target.value })}
              placeholder="http://localhost:8000/api..." 
              className="flex-1 bg-surface border border-border rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 font-mono"
            />
            <button 
              onClick={handleSend}
              disabled={loading}
              className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-2 rounded-md font-medium flex items-center gap-2 transition-colors disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send'}
            </button>
          </div>
        </div>

        {/* Request Details */}
        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex-1 grid grid-cols-2">
            <div className="border-r border-border p-4 overflow-y-auto">
              <h3 className="text-sm font-semibold text-textMuted mb-4">HEADERS</h3>
              <div className="space-y-2 mb-6">
                {activeReq.headers.map(header => (
                  <div key={header.id} className="flex gap-2 items-center">
                    <input 
                      type="checkbox" 
                      checked={header.enabled}
                      onChange={(e) => store.updateHeader(header.id, { enabled: e.target.checked })}
                      className="rounded border-border bg-surface text-primary-500" 
                    />
                    <input 
                      type="text" 
                      value={header.key}
                      onChange={(e) => store.updateHeader(header.id, { key: e.target.value })}
                      placeholder="Key"
                      className="bg-transparent border-b border-border px-2 py-1 text-sm w-1/3 focus:outline-none focus:border-primary-500" 
                    />
                    <span className="text-textMuted">:</span>
                    <input 
                      type="text" 
                      value={header.value}
                      onChange={(e) => store.updateHeader(header.id, { value: e.target.value })}
                      placeholder="Value"
                      className="bg-transparent border-b border-border px-2 py-1 text-sm flex-1 focus:outline-none focus:border-primary-500" 
                    />
                    <button 
                      onClick={() => store.removeHeader(header.id)}
                      className="text-textMuted hover:text-red-400 px-2"
                    >×</button>
                  </div>
                ))}
              </div>
              <button 
                onClick={store.addHeader}
                className="text-sm text-primary-400 hover:text-primary-300"
              >+ Add header</button>
            </div>
            
            <div className="p-4 flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-semibold text-textMuted">BODY</h3>
                <select className="bg-transparent text-sm text-textMuted outline-none">
                  <option>JSON</option>
                  <option>Text</option>
                </select>
              </div>
              <textarea 
                value={activeReq.body}
                onChange={(e) => store.setActiveRequest({ body: e.target.value })}
                className="flex-1 bg-background border border-border rounded-md p-4 font-mono text-sm resize-none focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="Enter request body here..."
              ></textarea>
            </div>
          </div>

          {/* Response */}
          <div className="h-[40%] border-t border-border flex flex-col bg-surface/30">
            {store.activeResponse ? (
              <>
                <div className={`p-2 border-b border-border flex justify-between items-center text-white ${
                  store.activeResponse.status >= 200 && store.activeResponse.status < 300 
                    ? 'bg-green-600' 
                    : store.activeResponse.status >= 400 
                      ? 'bg-red-600' 
                      : 'bg-yellow-600'
                }`}>
                  <div className="flex items-center gap-4 px-2">
                    <span className="font-bold text-lg">{store.activeResponse.status} {store.activeResponse.statusText}</span>
                  </div>
                  <div className="text-sm opacity-80 px-2">
                    Time: {store.activeResponse.timeMs}ms
                  </div>
                </div>
                <div className="flex-1 overflow-auto p-4 flex gap-4">
                  <div className="w-1/3 border-r border-border pr-4 overflow-y-auto">
                    <h3 className="text-xs font-semibold text-textMuted mb-2">RESPONSE HEADERS</h3>
                    {Object.entries(store.activeResponse.headers).map(([k, v]) => (
                      <div key={k} className="text-xs mb-1">
                        <span className="text-primary-300">{k}:</span> <span className="text-textMuted">{v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex-1 overflow-y-auto">
                    <h3 className="text-xs font-semibold text-textMuted mb-2">BODY</h3>
                    <pre className="text-xs font-mono text-textMuted whitespace-pre-wrap">
                      {typeof store.activeResponse.data === 'object' 
                        ? JSON.stringify(store.activeResponse.data, null, 2) 
                        : store.activeResponse.data}
                    </pre>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="p-2 border-b border-border flex justify-between items-center">
                  <span className="font-semibold px-2">Response</span>
                  <span className="text-xs text-textMuted">No request sent</span>
                </div>
                <div className="flex-1 flex items-center justify-center text-textMuted">
                  Hit Send to get a response
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
