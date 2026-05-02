import { useRequestStore } from '@apiswift/store';
import { Plus, Trash2, Code, Database } from 'lucide-react';
import { Textarea } from '../components/Textarea';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Select } from '../components/Select';
import { FilePicker } from '../components/FilePicker';

export function RequestBody() {
  const {
    activeRequest,
    setActiveRequest,
    addFormParam,
    updateFormParam,
    removeFormParam
  } = useRequestStore();

  const bodyType = activeRequest.bodyType;
  const methodsWithBody = ['POST', 'PUT', 'PATCH', 'DELETE'];

  if (!methodsWithBody.includes(activeRequest.method)) {
    return (
      <div className="h-full flex items-center justify-center p-8 text-center bg-background/50">
        <div className="max-w-xs space-y-2">
          <Database className="w-8 h-8 text-textMuted mx-auto mb-4 opacity-20" />
          <p className="text-sm font-bold text-textSecondary uppercase tracking-widest">Body Not Supported</p>
          <p className="text-[11px] text-textMuted leading-relaxed">
            Requests with method <span className="text-primary-500 font-bold">{activeRequest.method}</span> do not typically include a body payload.
          </p>
        </div>
      </div>
    );
  }

  const bodyTypeOptions = [
    { value: 'none', label: 'None' },
    { value: 'json', label: 'JSON' },
    { value: 'form', label: 'Form Data' },
    { value: 'text', label: 'Text' },
    { value: 'graphql', label: 'GraphQL' }
  ];

  return (
    <div className="flex-1 flex flex-col bg-background h-full overflow-hidden">
      <div className="flex items-center px-4 h-11 border-b border-border bg-surface/30 justify-between">
        <div className="flex items-center gap-2">
          <Code className="w-3.5 h-3.5 text-textMuted" />
          <span className="text-[11px] font-bold text-textMuted uppercase tracking-wider">Request Body</span>
        </div>
        <div className="w-32">
          <Select
            value={bodyType}
            onChange={(e) => setActiveRequest({ bodyType: e.target.value as any })}
            options={bodyTypeOptions}
            className="py-1 h-7 text-[9px]"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        {bodyType === 'none' && (
          <div className="h-full flex items-center justify-center text-textMuted italic text-xs border-2 border-dashed border-border rounded-xl">
            No body will be sent with this request.
          </div>
        )}

        {(bodyType === 'json' || bodyType === 'text' || bodyType === 'graphql') && (
          <div className="h-full animate-in fade-in duration-300">
            <Textarea
              value={activeRequest.body}
              onChange={(e) => setActiveRequest({ body: e.target.value })}
              placeholder={
                bodyType === 'json' ? '{\n  "key": "value"\n}' :
                bodyType === 'graphql' ? 'query {\n  user(id: 1) {\n    name\n  }\n}' :
                'Enter text body...'
              }
              className="h-full min-h-[300px] font-mono text-xs leading-relaxed p-4"
            />
          </div>
        )}

        {bodyType === 'form' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2 px-3 py-1 bg-surface border border-border rounded-full">
                 <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                 <span className="text-[9px] font-bold text-textSecondary uppercase tracking-widest">application/x-www-form-urlencoded</span>
              </div>
              <Button
                variant="primary"
                size="sm"
                onClick={addFormParam}
              >
                <Plus className="w-3.5 h-3.5" />
                Add Parameter
              </Button>
            </div>

            <div className="space-y-2">
              {(activeRequest.formBody || []).map((param) => (
                <div key={param.id} className="flex items-center gap-2 group animate-in slide-in-from-left-1 duration-200 h-10">
                  <input
                    type="checkbox"
                    checked={param.enabled}
                    onChange={(e) => updateFormParam(param.id, { enabled: e.target.checked })}
                    className="w-4 h-4 rounded border-border text-primary-500 focus:ring-primary-500 bg-surface accent-primary-500 cursor-pointer"
                  />
                  <div className="flex-1 flex items-center gap-2 h-full">
                    <Input
                      value={param.key}
                      onChange={(e) => updateFormParam(param.id, { key: e.target.value })}
                      placeholder="Key"
                      className="flex-1 h-full"
                    />
                    
                    <div className="w-24 h-full">
                      <Select
                        value={param.type}
                        onChange={(e) => updateFormParam(param.id, { type: e.target.value as any, value: '' })}
                        options={[
                          { value: 'text', label: 'Text' },
                          { value: 'file', label: 'File' }
                        ]}
                        className="h-full"
                      />
                    </div>

                    {param.type === 'file' ? (
                      <FilePicker
                        value={param.value}
                        onChange={(name) => updateFormParam(param.id, { value: name })}
                        onClear={() => updateFormParam(param.id, { value: '' })}
                        className="h-full"
                      />
                    ) : (
                      <Input
                        value={param.value}
                        onChange={(e) => updateFormParam(param.id, { value: e.target.value })}
                        placeholder="Value"
                        className="flex-1 h-full"
                      />
                    )}
                  </div>
                  <Button
                    variant="danger"
                    size="icon"
                    onClick={() => removeFormParam(param.id)}
                    className="opacity-0 group-hover:opacity-100 h-9 w-9"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              {(activeRequest.formBody || []).length === 0 && (
                <div className="py-12 text-center border-2 border-dashed border-border rounded-xl">
                  <p className="text-xs text-textMuted">No form parameters defined.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
