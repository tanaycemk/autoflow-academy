import React, { useCallback } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
  MarkerType,
} from 'reactflow';
import { motion } from 'framer-motion';

// Initial Nodes mocking an automation workflow
const initialNodes: Node[] = [
  { 
    id: '1', 
    type: 'input', 
    data: { label: 'Webhook (Start)' }, 
    position: { x: 250, y: 50 },
    style: { background: '#f59e0b', color: '#fff', border: 'none', width: 150 } 
  },
  { 
    id: '2', 
    data: { label: 'HTTP Request (Get Jobs)' }, 
    position: { x: 250, y: 150 },
    style: { background: '#3b82f6', color: '#fff', border: 'none', width: 180 }
  },
  { 
    id: '3', 
    data: { label: 'Gemini AI (Filter)' }, 
    position: { x: 250, y: 250 },
    style: { background: '#8b5cf6', color: '#fff', border: 'none', width: 150 }
  },
  { 
    id: '4', 
    data: { label: 'Google Sheets (Save)' }, 
    position: { x: 100, y: 380 },
    style: { background: '#10b981', color: '#fff', border: 'none', width: 150 }
  },
  { 
    id: '5', 
    type: 'output', 
    data: { label: 'Slack (Notify)' }, 
    position: { x: 400, y: 380 },
    style: { background: '#ec4899', color: '#fff', border: 'none', width: 150 }
  },
];

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#94a3b8' } },
  { id: 'e2-3', source: '2', target: '3', animated: true, style: { stroke: '#94a3b8' } },
];

const WorkflowBuilder: React.FC = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge({ 
      ...params, 
      animated: true, 
      style: { stroke: '#f97316', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#f97316' }
    }, eds)),
    [setEdges]
  );

  return (
    <div className="h-full flex flex-col p-4 md:p-8">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">n8n Playground</h2>
          <p className="text-slate-400">
            Drag nodes to rearrange. Connect the AI node to destinations to complete the automation.
          </p>
        </div>
        <div className="hidden md:block">
          <span className="text-xs font-mono bg-slate-800 px-3 py-1 rounded text-orange-400 border border-orange-500/20">
            Interactive Canvas
          </span>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex-1 rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 shadow-2xl relative min-h-[500px]"
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
          attributionPosition="bottom-left"
        >
          <Background color="#334155" gap={20} />
          <Controls className="bg-slate-800 border-slate-700 fill-slate-200" />
          <MiniMap 
            nodeColor={(node) => {
              return node.style?.background as string || '#eee';
            }}
            maskColor="rgba(15, 23, 42, 0.7)"
            className="bg-slate-800 border border-slate-700"
          />
        </ReactFlow>

        {/* Floating Instruction overlay */}
        <div className="absolute top-4 right-4 bg-slate-800/90 backdrop-blur p-4 rounded-lg border border-slate-700 max-w-xs shadow-lg">
          <h4 className="font-bold text-orange-400 mb-2 text-sm">Challenge</h4>
          <p className="text-xs text-slate-300">
            The workflow is incomplete! Connect the <span className="text-purple-400 font-bold">Gemini AI</span> node to both <span className="text-emerald-400 font-bold">Google Sheets</span> (to save data) and <span className="text-pink-400 font-bold">Slack</span> (to notify you).
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default WorkflowBuilder;