import { useRequestStore } from '@apiswift/store';
import { Plus, Trash2, HelpCircle } from 'lucide-react';
import { Input } from '../components/Input';

export function RequestParams() {
  const { activeRequest, addParam, updateParam, removeParam } = useRequestStore();

  return (
    <div className="flex-1 flex flex-col bg-background min-h-[300px]">
      <div className="flex border-b border-border items-center px-4 py-1.5 justify-between">
        <div className="flex items-center gap-1">
          <span className="text-xs font-bold text-textMuted uppercase tracking-wider">Query Params</span>
          <HelpCircle className="w-3.5 h-3.5 text-textMuted/50 cursor-help" />
        </div>
        <button 
          onClick={addParam}
          className="p-1 hover:bg-surface rounded text-primary-500 transition-colors"
          title="Add Parameter"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 p-4 overflow-auto space-y-2">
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
          <div className="py-12 text-center border-2 border-dashed border-border rounded-xl">
            <p className="text-xs text-textMuted">No query parameters defined. They will be appended to the URL as ?key=value.</p>
          </div>
        )}
      </div>
    </div>
  );
}
