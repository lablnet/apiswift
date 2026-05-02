import { useTesterLogic } from '@apiswift/hooks';

export function RequestPanel() {
  const {
    activeRequest,
    setActiveRequest,
    environments,
    activeEnvironmentId,
    setActiveEnvironment,
    loading,
    handleSend
  } = useTesterLogic();
  
  const method = activeRequest.method;
  const url = activeRequest.url;
  const onMethodChange = (m: string) => setActiveRequest({ method: m });
  const onUrlChange = (u: string) => setActiveRequest({ url: u });
  const onSend = handleSend;
  const onEnvironmentChange = setActiveEnvironment;
  return (
    <div className="p-4 border-b border-border bg-surface/50">
      <div className="flex justify-end mb-2">
        <select 
          value={activeEnvironmentId || ''} 
          onChange={e => onEnvironmentChange(e.target.value)}
          className="bg-surface border border-border text-xs px-2 py-1 rounded"
        >
          <option value="">No Environment</option>
          {environments.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
        </select>
      </div>
      <div className="flex gap-2">
        <select 
          value={method} 
          onChange={(e) => onMethodChange(e.target.value)}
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
          value={url}
          onChange={(e) => onUrlChange(e.target.value)}
          placeholder="http://localhost:8000/api..." 
          className="flex-1 bg-surface border border-border rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 font-mono"
        />
        <button 
          onClick={onSend}
          disabled={loading}
          className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-2 rounded-md font-medium flex items-center gap-2 transition-colors disabled:opacity-50"
        >
          {loading ? 'Sending...' : 'Send'}
        </button>
      </div>
    </div>
  );
}
