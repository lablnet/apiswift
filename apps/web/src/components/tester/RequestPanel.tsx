import { useRequestStore } from '@apiswift/store';
import { executeRequest, saveRequestToHistory, getHistory } from '@apiswift/lib';
import { useHistoryStore } from '@apiswift/store';
import { useState } from 'react';

export function RequestPanel() {
  const { activeRequest, setActiveRequest, setActiveResponse } = useRequestStore();
  const { setHistory } = useHistoryStore();
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    setLoading(true);
    setActiveResponse(null);
    
    // Create new history entry
    const reqToSave = { ...activeRequest, timestamp: Date.now(), id: crypto.randomUUID() };
    
    try {
      const response = await executeRequest(activeRequest);
      setActiveResponse(response);
      
      // Save to db
      await saveRequestToHistory(reqToSave);
      
      // Update local state
      const newHistory = await getHistory();
      setHistory(newHistory);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 border-b border-border bg-surface/50">
      <div className="flex gap-2">
        <select 
          value={activeRequest.method} 
          onChange={(e) => setActiveRequest({ method: e.target.value })}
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
          value={activeRequest.url}
          onChange={(e) => setActiveRequest({ url: e.target.value })}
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
  );
}
