import { useTesterLogic } from '@apiswift/hooks';
import { Send, Globe, ChevronDown } from 'lucide-react';
import { Input } from '../components/Input';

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
  
  const onMethodChange = (m: string) => setActiveRequest({ method: m });
  const onUrlChange = (u: string) => setActiveRequest({ url: u });

  return (
    <div className="p-4 bg-surface/30 border-b border-border">
      <div className="max-w-6xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-textMuted">
            <Globe className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Request Composer</span>
          </div>
          
          <div className="relative group">
            <select 
              value={activeEnvironmentId || ''} 
              onChange={e => setActiveEnvironment(e.target.value)}
              className="appearance-none bg-surface border border-border text-[10px] font-bold uppercase tracking-widest pl-3 pr-8 py-1.5 rounded-full hover:border-primary-500/50 transition-all cursor-pointer outline-none text-textSecondary"
            >
              <option value="">No Environment</option>
              {environments.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
            <ChevronDown className="w-3 h-3 absolute right-3 top-1/2 -translate-y-1/2 text-textMuted pointer-events-none group-hover:text-primary-500" />
          </div>
        </div>

        <div className="flex gap-2">
          <div className="relative">
            <select 
              value={activeRequest.method} 
              onChange={(e) => onMethodChange(e.target.value)}
              className="appearance-none bg-surface border border-border rounded-lg pl-4 pr-10 py-2.5 text-sm font-bold focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none w-32 cursor-pointer hover:border-borderSecondary transition-all text-primary-500"
            >
              <option>GET</option>
              <option>POST</option>
              <option>PUT</option>
              <option>DELETE</option>
              <option>PATCH</option>
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-textMuted pointer-events-none" />
          </div>

          <div className="flex-1">
            <Input 
              value={activeRequest.url}
              onChange={(e) => onUrlChange(e.target.value)}
              placeholder="Enter request URL (e.g., https://api.example.com/users)" 
              className="py-2.5 font-mono text-sm shadow-sm"
            />
          </div>

          <button 
            onClick={handleSend}
            disabled={loading}
            className="bg-primary-600 hover:bg-primary-500 text-white px-8 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 shadow-lg shadow-primary-500/20"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            <span>{loading ? 'Sending' : 'Send'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

