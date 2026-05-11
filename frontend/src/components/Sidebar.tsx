export function Sidebar() {
  const onDragStart = (event: React.DragEvent, nodeType: string, nodeData: any) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.setData('application/reactflow-data', JSON.stringify(nodeData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Nodes Library</h2>
        <p>Drag components to build workflows</p>
      </div>
      <div className="sidebar-content">
        <div className="sidebar-section">
          <h3><span role="img" aria-label="trigger">⚡</span> Triggers</h3>
          <div 
            className="dndnode trigger"
            onDragStart={(e) => onDragStart(e, 'triggerNode', { label: 'Webhook', type: 'webhook_trigger' })}
            draggable
          >
            <span role="img" aria-label="webhook">🪝</span> Webhook Trigger
          </div>
          <div 
            className="dndnode trigger"
            onDragStart={(e) => onDragStart(e, 'triggerNode', { label: 'Manual Run', type: 'manual_trigger' })}
            draggable
          >
            <span role="img" aria-label="manual">👆</span> Manual Trigger
          </div>
        </div>

        <div className="sidebar-section">
          <h3><span role="img" aria-label="action">⚙️</span> Actions</h3>
          <div 
            className="dndnode action"
            onDragStart={(e) => onDragStart(e, 'actionNode', { label: 'HTTP Request', type: 'http_request' })}
            draggable
          >
            <span role="img" aria-label="http">🌐</span> HTTP Request
          </div>
          <div 
            className="dndnode action"
            onDragStart={(e) => onDragStart(e, 'actionNode', { label: 'Slack Notify', type: 'slack_notification' })}
            draggable
          >
            <span role="img" aria-label="slack">💬</span> Slack Notification
          </div>
        </div>

        <div className="sidebar-section">
          <h3><span role="img" aria-label="ai">✨</span> AI Nodes</h3>
          <div 
            className="dndnode ai"
            onDragStart={(e) => onDragStart(e, 'actionNode', { label: 'OpenAI Prompt', type: 'openai' })}
            draggable
          >
            <span role="img" aria-label="brain">🧠</span> OpenAI Prompt
          </div>
          <div 
            className="dndnode ai"
            onDragStart={(e) => onDragStart(e, 'actionNode', { label: 'AI Classify', type: 'ai_classify' })}
            draggable
          >
            <span role="img" aria-label="tags">🏷️</span> AI Classify
          </div>
          <div 
            className="dndnode ai"
            onDragStart={(e) => onDragStart(e, 'actionNode', { label: 'AI Extract JSON', type: 'ai_extract' })}
            draggable
          >
            <span role="img" aria-label="json">📄</span> AI Extract JSON
          </div>
        </div>
      </div>
    </aside>
  );
}
