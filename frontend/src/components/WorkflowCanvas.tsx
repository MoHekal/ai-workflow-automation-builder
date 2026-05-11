import { useState, useCallback, useRef } from 'react';
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
} from 'reactflow';
import type { Connection, Edge } from 'reactflow';
import 'reactflow/dist/style.css';

import { TriggerNode, ActionNode } from './CustomNodes';
import { Sidebar } from './Sidebar';
import { PropertyPanel } from './PropertyPanel';

const nodeTypes = {
  triggerNode: TriggerNode,
  actionNode: ActionNode,
};

let id = 0;
const getId = () => `dndnode_${id++}`;

export default function WorkflowCanvas() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);
  const [selectedNode, setSelectedNode] = useState<any>(null);

  const onConnect = useCallback(
    (params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      const dataStr = event.dataTransfer.getData('application/reactflow-data');

      if (typeof type === 'undefined' || !type) {
        return;
      }

      let data = {};
      try {
        data = JSON.parse(dataStr);
      } catch (e) {
        console.error("Failed to parse node data");
      }

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });
      const newNode = {
        id: getId(),
        type,
        position,
        data: data,
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  const onSave = useCallback(async () => {
      if (reactFlowInstance) {
          const flow = reactFlowInstance.toObject();
          try {
              const response = await fetch('http://localhost:8000/api/v1/workflows/', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(flow)
              });
              const data = await response.json();
              alert(data.message || 'Workflow saved successfully');
          } catch (error) {
              console.error("Save error:", error);
              alert('Failed to save workflow. Is the backend running?');
          }
      }
  }, [reactFlowInstance]);

  const onExecute = useCallback(async () => {
      if (reactFlowInstance) {
          const flow = reactFlowInstance.toObject();
          try {
              const response = await fetch('http://localhost:8000/api/v1/workflows/execute', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(flow)
              });
              const data = await response.json();
              if (response.ok) {
                  alert('Execution Results:\n' + JSON.stringify(data.results, null, 2));
              } else {
                  alert('Execution Error: ' + data.detail);
              }
          } catch (error) {
              console.error("Execute error:", error);
              alert('Failed to execute workflow. Is the backend running?');
          }
      }
  }, [reactFlowInstance]);

  const onSelectionChange = useCallback((elements: any) => {
    if (elements.nodes && elements.nodes.length > 0) {
      setSelectedNode(elements.nodes[0]);
    } else {
      setSelectedNode(null);
    }
  }, []);

  const updateNodeData = (nodeId: string, newData: any) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          node.data = newData;
        }
        return node;
      })
    );
    if (selectedNode && selectedNode.id === nodeId) {
      setSelectedNode((prev: any) => ({ ...prev, data: newData }));
    }
  };

  return (
    <div className="app-container">
      <Sidebar />
      <div className="canvas-area" ref={reactFlowWrapper}>
        <div className="canvas-header">
            <h1>
                <span className="icon">❖</span> AI Automation
            </h1>
            <div className="header-actions">
                <button 
                    onClick={onExecute}
                    className="btn-execute"
                >
                    <span role="img" aria-label="play">▶</span> Execute
                </button>
                <button 
                    onClick={onSave}
                    className="btn-primary"
                >
                    Save Flow
                </button>
            </div>
        </div>
        <div className="reactflow-wrapper">
            <ReactFlowProvider>
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    onInit={setReactFlowInstance}
                    onDrop={onDrop}
                    onDragOver={onDragOver}
                    onSelectionChange={onSelectionChange}
                    nodeTypes={nodeTypes}
                    fitView
                >
                    <Background color="#334155" gap={16} />
                    <Controls />
                </ReactFlow>
            </ReactFlowProvider>
        </div>
      </div>
      <PropertyPanel selectedNode={selectedNode} updateNodeData={updateNodeData} />
    </div>
  );
}
