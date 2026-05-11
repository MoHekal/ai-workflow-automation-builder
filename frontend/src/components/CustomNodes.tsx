import { Handle, Position } from 'reactflow';

export function TriggerNode({ data }: { data: any }) {
  return (
    <div className="custom-node node-trigger">
      <div className="custom-node-header">
        <span role="img" aria-label="trigger">⚡</span> Trigger
      </div>
      <div className="custom-node-body">
        <div className="label">{data.label}</div>
        <div className="type">{data.type}</div>
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export function ActionNode({ data }: { data: any }) {
  const isAI = data.type?.startsWith('ai_') || data.type === 'openai' || data.type === 'ollama';
  const nodeClass = isAI ? 'node-ai' : 'node-action';
  const icon = isAI ? '✨' : '⚙️';
  
  return (
    <div className={`custom-node ${nodeClass}`}>
      <Handle type="target" position={Position.Left} />
      <div className="custom-node-header">
        <span role="img" aria-hidden="true">{icon}</span> {isAI ? 'AI Action' : 'Action'}
      </div>
      <div className="custom-node-body">
        <div className="label">{data.label}</div>
        <div className="type">{data.type}</div>
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
