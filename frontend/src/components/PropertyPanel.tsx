import { useState, useEffect } from 'react';
import type { Node } from 'reactflow';

export function PropertyPanel({ selectedNode, updateNodeData }: { selectedNode: Node | null, updateNodeData: (id: string, data: any) => void }) {
  if (!selectedNode) {
    return (
      <aside className="property-panel">
        <div className="property-header">
          <h2>Properties</h2>
        </div>
        <div className="property-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.5 }}>
          Select a node to configure
        </div>
      </aside>
    );
  }

  const { data } = selectedNode;
  const [config, setConfig] = useState<any>(data.config || {});

  // Sync state when selection changes
  useEffect(() => {
    setConfig(selectedNode.data.config || {});
  }, [selectedNode.id, selectedNode.data.config]);

  const handleChange = (key: string, value: string) => {
    const newConfig = { ...config, [key]: value };
    setConfig(newConfig);
    updateNodeData(selectedNode.id, { ...data, config: newConfig });
  };

  const renderFields = () => {
    switch (data.type) {
      case 'webhook_trigger':
        return (
          <>
            <div className="prop-group">
              <label className="prop-label">Webhook URL Path</label>
              <input 
                type="text" 
                value={config.path || '/webhook/trigger-1'} 
                onChange={(e) => handleChange('path', e.target.value)}
                className="prop-input"
              />
              <div className="prop-hint">
                Send a POST request to this URL to trigger the workflow.
              </div>
            </div>
          </>
        );
      case 'http_request':
        return (
          <>
            <div className="prop-group">
              <label className="prop-label">Method</label>
              <select 
                value={config.method || 'GET'} 
                onChange={(e) => handleChange('method', e.target.value)}
                className="prop-select"
              >
                <option>GET</option>
                <option>POST</option>
                <option>PUT</option>
                <option>DELETE</option>
              </select>
            </div>
            <div className="prop-group">
              <label className="prop-label">URL</label>
              <input 
                type="text" 
                value={config.url || ''} 
                onChange={(e) => handleChange('url', e.target.value)}
                className="prop-input"
                placeholder="https://api.example.com/data"
              />
            </div>
          </>
        );
      case 'openai':
      case 'ai_classify':
      case 'ai_extract':
        return (
          <>
            <div className="prop-group">
              <label className="prop-label">Model</label>
              <select 
                value={config.model || 'gpt-3.5-turbo'} 
                onChange={(e) => handleChange('model', e.target.value)}
                className="prop-select"
              >
                <option>gpt-3.5-turbo</option>
                <option>gpt-4</option>
                <option>gpt-4-turbo</option>
              </select>
            </div>
            {data.type === 'ai_classify' && (
              <div className="prop-group">
                <label className="prop-label">Categories (comma separated)</label>
                <input 
                  type="text" 
                  value={config.categories || 'Positive, Negative, Neutral'} 
                  onChange={(e) => handleChange('categories', e.target.value)}
                  className="prop-input"
                />
              </div>
            )}
            {data.type === 'ai_extract' && (
              <div className="prop-group">
                <label className="prop-label">JSON Schema</label>
                <textarea 
                  value={config.schema || '{\n  "name": "string",\n  "amount": "number"\n}'} 
                  onChange={(e) => handleChange('schema', e.target.value)}
                  className="prop-textarea font-mono"
                />
              </div>
            )}
            {data.type === 'openai' && (
              <div className="prop-group">
                <label className="prop-label">Prompt Template</label>
                <textarea 
                  value={config.prompt || ''} 
                  onChange={(e) => handleChange('prompt', e.target.value)}
                  className="prop-textarea"
                  placeholder="You can use variables like {{payload.text}}"
                />
              </div>
            )}
          </>
        );
      case 'slack_notification':
        return (
          <>
            <div className="prop-group">
              <label className="prop-label">Webhook URL</label>
              <input 
                type="text" 
                value={config.webhook_url || ''} 
                onChange={(e) => handleChange('webhook_url', e.target.value)}
                className="prop-input"
                placeholder="https://hooks.slack.com/services/..."
              />
            </div>
            <div className="prop-group">
              <label className="prop-label">Message</label>
              <textarea 
                value={config.message || 'Workflow finished successfully!'} 
                onChange={(e) => handleChange('message', e.target.value)}
                className="prop-textarea"
              />
            </div>
          </>
        );
      default:
        return (
          <div className="prop-hint">
            No specific configuration required for this node.
          </div>
        );
    }
  };

  return (
    <aside className="property-panel">
      <div className="property-header">
        <h2>Node Properties</h2>
        <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', padding: '0.2rem 0.4rem', backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: '4px', border: '1px solid var(--border-color)' }}>ID: {selectedNode.id}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--accent-hover)', fontWeight: 600 }}>{data.label}</span>
        </div>
      </div>
      <div className="property-content">
        {renderFields()}
      </div>
    </aside>
  );
}
