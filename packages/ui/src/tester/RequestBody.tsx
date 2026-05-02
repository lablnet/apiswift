import { useRequestStore } from '@apiswift/store';
import { Plus, Trash2, HelpCircle, FileJson } from 'lucide-react';
import { Input } from '../components/Input';
import { Textarea } from '../components/Textarea';
import { Button } from '../components/Button';

export function RequestBody() {
  const { 
    activeRequest, 
    setActiveRequest, 
    addFormParam, 
    updateFormParam, 
    removeFormParam 
  } = useRequestStore();

  const methodsWithBody = ['POST', 'PUT', 'PATCH'];
  const hasBody = methodsWithBody.includes(activeRequest.method);

  if (!hasBody) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-background p-8 text-center h-full">
        <div className="bg-surface p-4 rounded-full mb-4 border border-border">
          <HelpCircle className="w-8 h-8 text-textMuted/30" />
        </div>
        <h3 className="text-sm font-medium text-textSecondary mb-1 uppercase tracking-wider">No Body for {activeRequest.method}</h3>
        <p className="text-xs text-textMuted max-w-[200px]">
          This HTTP method typically does not include a request body.
        </p>
      </div>
    );
  }

  const handleTypeChange = (type: any) => {
    setActiveRequest({ bodyType: type });
  };

  return (
    <div className="flex-1 flex flex-col bg-background h-full">
      <div className="flex items-center px-4 h-11 border-b border-border bg-surface/30 justify-between">
        <div className="flex items-center gap-2">
          <FileJson className="w-3.5 h-3.5 text-textMuted" />
          <span className="text-[11px] font-bold text-textMuted uppercase tracking-wider">Body</span>
        </div>
        <select
          value={activeRequest.bodyType}
          onChange={e => handleTypeChange(e.target.value)}
          className="bg-surface border border-border text-[10px] font-bold py-1 px-2.5 rounded-md text-textSecondary focus:outline-none hover:border-borderSecondary transition-colors uppercase tracking-wider cursor-pointer"
        >
          <option value="json">JSON</option>
          <option value="form">Form</option>
          <option value="text">Text</option>
          <option value="graphql">GraphQL</option>
        </select>
      </div>

      <div className="flex-1 p-4 overflow-auto min-h-0">
        {activeRequest.bodyType === 'graphql' ? (
          <div className="flex flex-col h-full gap-4">
            <div className="flex-1 flex flex-col">
              <label className="text-[10px] font-bold text-textMuted mb-1.5 ml-1 uppercase tracking-widest">Query</label>
              <Textarea 
                value={activeRequest.body}
                onChange={(e) => setActiveRequest({ body: e.target.value })}
                placeholder="query { ... }"
                spellCheck="false"
                className="flex-1"
              />
            </div>
            <div className="h-1/3 flex flex-col">
              <label className="text-[10px] font-bold text-textMuted mb-1.5 ml-1 uppercase tracking-widest">Variables (JSON)</label>
              <Textarea 
                placeholder='{"id": 1}'
                spellCheck="false"
                className="flex-1"
              />
            </div>
          </div>
        ) : activeRequest.bodyType === 'form' ? (
          <div className="space-y-4 h-full flex flex-col">
            <div className="flex items-center gap-3">
              <Button 
                variant="primary"
                size="sm"
                onClick={addFormParam}
              >
                <Plus className="w-3.5 h-3.5" />
                Add Parameter
              </Button>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-surface/50 border border-border">
                <input type="checkbox" checked readOnly className="w-3.5 h-3.5 accent-primary-500" />
                <span className="text-[10px] text-textMuted font-mono">application/x-www-form-urlencoded</span>
              </div>
            </div>

            <div className="flex-1 space-y-2 overflow-y-auto pr-2">
              {(activeRequest.formBody || []).map((param) => (
                <div key={param.id} className="flex items-center gap-2 group animate-in fade-in slide-in-from-left-2 duration-200">
                  <input
                    type="checkbox"
                    checked={param.enabled}
                    onChange={(e) => updateFormParam(param.id, { enabled: e.target.checked })}
                    className="w-4 h-4 rounded border-border text-primary-500 focus:ring-primary-500 bg-surface accent-primary-500 cursor-pointer"
                  />
                  <div className="flex-1 grid grid-cols-12 gap-2">
                    <div className="col-span-4">
                      <Input
                        value={param.key}
                        onChange={(e) => updateFormParam(param.id, { key: e.target.value })}
                        placeholder="Key"
                      />
                    </div>
                    <div className="col-span-5 relative">
                      <Input
                        value={param.value}
                        onChange={(e) => updateFormParam(param.id, { value: e.target.value })}
                        placeholder="Value"
                      />
                    </div>
                    <div className="col-span-3">
                      <select
                        value={param.type}
                        onChange={(e) => updateFormParam(param.id, { type: e.target.value as any })}
                        className="w-full bg-surface border border-border text-[10px] font-bold py-2 px-2 rounded-md text-textSecondary focus:outline-none hover:border-borderSecondary transition-colors uppercase tracking-wider cursor-pointer h-full"
                      >
                        <option value="text">Text</option>
                        <option value="file">File</option>
                      </select>
                    </div>
                  </div>
                  <Button
                    variant="danger"
                    size="icon"
                    onClick={() => removeFormParam(param.id)}
                    className="opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              ))}
              {(activeRequest.formBody || []).length === 0 && (
                <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-border rounded-xl py-12">
                  <p className="text-[11px] font-medium text-textMuted uppercase tracking-widest">No parameters defined</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col">
            <Textarea 
              value={activeRequest.body}
              onChange={(e) => setActiveRequest({ body: e.target.value })}
              className="flex-1 resize-none"
              placeholder={activeRequest.bodyType === 'json' ? '{\n  "key": "value"\n}' : 'Enter raw body text...'}
              spellCheck="false"
            />
          </div>
        )}
      </div>
    </div>
  );
}
