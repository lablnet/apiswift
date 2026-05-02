import { useRequestStore, type ApiAssertion, type ApiResponse } from '@apiswift/store';
import { CheckCircle2, XCircle, Plus, Trash2 } from 'lucide-react';

export function ResponseAssertions() {
  const { activeRequest, setActiveRequest, activeResponse } = useRequestStore();

  const assertions = activeRequest.assertions || [];

  const handleAddAssertion = () => {
    setActiveRequest({
      assertions: [...assertions, { id: crypto.randomUUID(), source: 'status', operator: 'equals', value: '200' }]
    });
  };

  const handleUpdateAssertion = (id: string, updates: Partial<ApiAssertion>) => {
    setActiveRequest({
      assertions: assertions.map(a => a.id === id ? { ...a, ...updates } : a)
    });
  };

  const handleRemoveAssertion = (id: string) => {
    setActiveRequest({
      assertions: assertions.filter(a => a.id !== id)
    });
  };

  const evaluateAssertion = (assertion: ApiAssertion, res: ApiResponse | null) => {
    if (!res) return null;
    let actualValue: any;

    try {
      if (assertion.source === 'status') actualValue = res.status.toString();
      else if (assertion.source === 'time') actualValue = res.timeMs;
      else if (assertion.source === 'body') {
        const bodyStr = typeof res.data === 'object' ? JSON.stringify(res.data) : String(res.data);
        actualValue = bodyStr;
      }

      const expectedValue = assertion.value;

      switch (assertion.operator) {
        case 'equals': return actualValue === expectedValue;
        case 'not_equals': return actualValue !== expectedValue;
        case 'contains': return String(actualValue).includes(expectedValue);
        case 'less_than': return Number(actualValue) < Number(expectedValue);
        case 'greater_than': return Number(actualValue) > Number(expectedValue);
        default: return false;
      }
    } catch (e) {
      return false;
    }
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-semibold text-textMuted uppercase tracking-wider">Test Assertions</h3>
        <button
          onClick={handleAddAssertion}
          className="text-xs flex items-center gap-1 text-primary-500 hover:text-primary-400 font-medium bg-primary-500/10 px-2 py-1 rounded"
        >
          <Plus size={14} /> Add Test
        </button>
      </div>

      {assertions.length === 0 ? (
        <p className="text-sm text-textMuted italic">No assertions defined. Add tests to validate responses automatically.</p>
      ) : (
        <div className="space-y-2">
          {assertions.map(assertion => {
            const passed = evaluateAssertion(assertion, activeResponse);

            return (
              <div key={assertion.id} className="flex gap-2 items-center bg-surface p-2 rounded border border-border">
                {activeResponse && (
                  passed ? <CheckCircle2 size={16} className="text-green-500 flex-shrink-0" /> : <XCircle size={16} className="text-red-500 flex-shrink-0" />
                )}

                <select
                  value={assertion.source}
                  onChange={e => handleUpdateAssertion(assertion.id, { source: e.target.value as any })}
                  className="bg-background border border-border text-xs py-1 px-2 rounded"
                >
                  <option value="status">Status Code</option>
                  <option value="time">Response Time (ms)</option>
                  <option value="body">Response Body</option>
                </select>

                <select
                  value={assertion.operator}
                  onChange={e => handleUpdateAssertion(assertion.id, { operator: e.target.value as any })}
                  className="bg-background border border-border text-xs py-1 px-2 rounded"
                >
                  <option value="equals">Equals</option>
                  <option value="not_equals">Not Equals</option>
                  <option value="contains">Contains</option>
                  <option value="less_than">Less Than</option>
                  <option value="greater_than">Greater Than</option>
                </select>

                <input
                  type="text"
                  value={assertion.value}
                  onChange={e => handleUpdateAssertion(assertion.id, { value: e.target.value })}
                  placeholder="Expected value"
                  className="flex-1 bg-background border border-border text-xs py-1 px-2 rounded font-mono focus:outline-none focus:ring-1 focus:ring-primary-500"
                />

                <button
                  onClick={() => handleRemoveAssertion(assertion.id)}
                  className="p-1 text-textMuted hover:text-red-500 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
