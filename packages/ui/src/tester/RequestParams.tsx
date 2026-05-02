import { useRequestStore } from '@apiswift/store';
import { Plus, Trash2, HelpCircle, ListFilter } from 'lucide-react';
import { Input } from '../components/Input';

export function RequestParams() {
  const { activeRequest, addParam, updateParam, removeParam } = useRequestStore();

  return (
    <div className="border-b border-border bg-background">
      <div className="flex items-center px-4 h-11 border-b border-border bg-surface/30 justify-between">
        <div className="flex items-center gap-2">
          <ListFilter className="w-3.5 h-3.5 text-textMuted" />
          <span className="text-[11px] font-bold text-textMuted uppercase tracking-wider">Query Params</span>
          <HelpCircle className="w-3.5 h-3.5 text-textMuted/40 cursor-help" />
        </div>
        <button 
          onClick={addParam}
          className="flex items-center gap-1.5 text-[10px] font-bold text-primary-500 hover:text-primary-400 transition-all uppercase tracking-widest bg-primary-500/5 hover:bg-primary-500/10 px-2 py-1 rounded border border-primary-500/10"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Param
        </button>
      </div>

      <div className="max-h-[30vh] overflow-y-auto p-4 space-y-2 min-h-[80px]">
        {(activeRequest.params || []).map((param) => (
          <div key={param.id} className="flex items-center gap-2 group animate-in fade-in slide-in-from-left-1 duration-200">
            <input
              type="checkbox"
              checked={param.enabled}
              onChange={(e) => updateParam(param.id, { enabled: e.target.checked })}
              className="w-4 h-4 rounded border-border text-primary-500 focus:ring-primary-500 bg-surface accent-primary-500 cursor-pointer"
            />
            <div className="flex-1 grid grid-cols-2 gap-2">
              <Input
                value={param.key}
                onChange={(e) => updateParam(param.id, { key: e.target.value })}
                placeholder="Key"
              />
              <Input
                value={param.value}
                onChange={(e) => updateParam(param.id, { value: e.target.value })}
                placeholder="Value"
              />
            </div>
            <button
              onClick={() => removeParam(param.id)}
              className="p-2 text-textMuted hover:text-red-500 hover:bg-red-500/10 rounded-md transition-all opacity-0 group-hover:opacity-100"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        {(activeRequest.params || []).length === 0 && (
          <div className="flex flex-col items-center justify-center py-6 border border-dashed border-border/50 rounded-lg">
            <p className="text-[10px] text-textMuted uppercase tracking-widest">No parameters defined</p>
          </div>
        )}
      </div>
    </div>
  );
}
