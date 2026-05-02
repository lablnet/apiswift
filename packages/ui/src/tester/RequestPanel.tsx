import { useTesterLogic } from '@apiswift/hooks';
import { Send, Globe, ChevronDown } from 'lucide-react';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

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
    <div className="p-3 md:p-4 bg-surface/30 border-b border-border">
      <div className="max-w-6xl mx-auto space-y-3 md:space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-textMuted">
            <Globe className="w-3.5 h-3.5 md:w-4 h-4" />
            <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest">Request Composer</span>
          </div>
          
          <div className="relative group">
            <select 
              value={activeEnvironmentId || ''} 
              onChange={e => setActiveEnvironment(e.target.value)}
              className="appearance-none bg-surface border border-border text-[9px] md:text-[10px] font-bold uppercase tracking-widest pl-3 pr-8 py-1.5 rounded-full hover:border-primary-500/50 transition-all cursor-pointer outline-none text-textSecondary"
            >
              <option value="">No Environment</option>
              {environments.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
            <ChevronDown className="w-3 h-3 absolute right-3 top-1/2 -translate-y-1/2 text-textMuted pointer-events-none group-hover:text-primary-500" />
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-2">
          <div className="flex gap-2 flex-1">
            <div className="relative shrink-0">
              <select 
                value={activeRequest.method} 
                onChange={(e) => onMethodChange(e.target.value)}
                className="appearance-none bg-surface border border-border rounded-lg pl-3 pr-8 md:pl-4 md:pr-10 py-2 md:py-2.5 text-xs md:text-sm font-bold focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none w-24 md:w-32 cursor-pointer hover:border-borderSecondary transition-all text-primary-500"
              >
                <option>GET</option>
                <option>POST</option>
                <option>PUT</option>
                <option>DELETE</option>
                <option>PATCH</option>
              </select>
              <ChevronDown className="w-4 h-4 absolute right-2 md:right-3 top-1/2 -translate-y-1/2 text-textMuted pointer-events-none" />
            </div>

            <div className="flex-1">
              <Input 
                value={activeRequest.url}
                onChange={(e) => onUrlChange(e.target.value)}
                placeholder="Request URL..." 
                className="py-2 md:py-2.5 font-mono text-xs md:text-sm shadow-sm"
              />
            </div>
          </div>

          <Button 
            onClick={handleSend}
            loading={loading}
            className="w-full md:w-auto px-6 md:px-8 py-2 md:py-2.5"
          >
            <Send className="w-4 h-4" />
            <span className="md:inline">Send</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
