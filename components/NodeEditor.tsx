"use client";

import { useCallback, useState, useRef, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  Connection,
  Edge,
  BackgroundVariant,
  Node,
  ReactFlowInstance,
  SelectionMode,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import PropertyNode from '@/components/nodes/PropertyNode';
import ComponentNode from '@/components/nodes/ComponentNode';
import { NodePalette } from '@/components/NodePalette';
import { StyleOutput } from '@/components/StyleOutput';
import { PropertyNodeData } from '@/types/nodes';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const nodeTypes = {
  propertyNode: PropertyNode,
  componentNode: ComponentNode,
};

const initialNodes: Node[] = [
  {
    id: 'component-1',
    type: 'componentNode',
    position: { x: 500, y: 200 },
    data: { label: 'My Component', styles: {} },
  },
];

const initialEdges: Edge[] = [];

export function NodeEditor() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const [componentStyles, setComponentStyles] = useState<Record<string, string>>({});

  // Sync component styles from nodes
  // Recursively gather styles from a node and its upstream connections
  const getStylesForNode = useCallback((nodeId: string, currentNodes: Node[], currentEdges: Edge[], visited: Set<string> = new Set()): Record<string, string> => {
    if (visited.has(nodeId)) return {};
    visited.add(nodeId);

    // Find incoming edges
    const incomingEdges = currentEdges.filter(e => e.target === nodeId);

    let upstreamStyles: Record<string, string> = {};

    // Collect styles from input nodes (traverse upstream)
    incomingEdges.forEach(edge => {
      const sourceStyles = getStylesForNode(edge.source, currentNodes, currentEdges, new Set(visited));
      upstreamStyles = { ...upstreamStyles, ...sourceStyles };
    });

    // Apply current node's property if it's a PropertyNode
    const currentNode = currentNodes.find(n => n.id === nodeId);
    if (currentNode && currentNode.type === 'propertyNode') {
      const data = currentNode.data as unknown as PropertyNodeData;
      // Current node overrides upstream if same property (cascading)
      return { ...upstreamStyles, [data.property]: data.value };
    }

    return upstreamStyles;
  }, []);

  // Update component styles based on connected edges with chaining support
  const updateComponentStyles = useCallback((currentNodes: Node[], currentEdges: Edge[]) => {
    const componentNode = currentNodes.find(n => n.type === 'componentNode');
    if (!componentNode) return;

    // Start recursion from the component node inputs
    // The component node itself doesn't have a "property" to apply, it just aggregates inputs.
    // So we just gather from all its inputs.
    const incomingEdges = currentEdges.filter(e => e.target === componentNode.id);
    let newStyles: Record<string, string> = {};

    incomingEdges.forEach(edge => {
      const sourceStyles = getStylesForNode(edge.source, currentNodes, currentEdges);
      newStyles = { ...newStyles, ...sourceStyles };
    });

    const currentStyles = (componentNode.data.styles as Record<string, string>) || {};

    // Only update if styles actually changed to prevent infinite loops
    if (JSON.stringify(newStyles) !== JSON.stringify(currentStyles)) {
      setComponentStyles(newStyles);

      // Update the component node's data
      setNodes(nds =>
        nds.map(n => {
          if (n.id === componentNode.id) {
            return {
              ...n,
              data: { ...n.data, styles: newStyles },
            };
          }
          return n;
        })
      );
    }
  }, [setNodes, getStylesForNode]);

  // Automatically update styles when nodes or edges change
  useEffect(() => {
    updateComponentStyles(nodes, edges);
  }, [nodes, edges, updateComponentStyles]);

  const onConnect = useCallback(
    (params: Connection) => {
      setEdges((eds) => {
        const targetNode = nodes.find(n => n.id === params.target);
        const sourceNode = nodes.find(n => n.id === params.source);

        let validEdges = eds;

        if (targetNode?.type === 'propertyNode') {
           // PropertyNode: Strict Single Input (Chain)
           validEdges = eds.filter(e => e.target !== params.target);
        } else if (targetNode?.type === 'componentNode' && sourceNode) {
           const sourceData = sourceNode.data as unknown as PropertyNodeData;
           const newProperty = sourceData?.property;

           if (newProperty) {
             validEdges = eds.filter(edge => {
               if (edge.target !== params.target) return true;

               const edgeSourceNode = nodes.find(n => n.id === edge.source);
               const edgeSourceData = edgeSourceNode?.data as unknown as PropertyNodeData;

               // Log collision check
               if (edgeSourceData?.property === newProperty) {
                 console.log('Replacing existing connection:', {
                    property: newProperty,
                    oldSource: edge.source,
                    newSource: params.source
                 });
                 return false;
               }
               return true;
             });
           }
        }

        return addEdge(
          {
            ...params,
            animated: true,
            style: { stroke: 'hsl(var(--primary))', strokeWidth: 2 },
          },
          validEdges
        );
      });

      toast.success('Nó conectado!');
    },
    [nodes, setEdges]
  );

  const onEdgesDelete = useCallback(
    (deletedEdges: Edge[]) => {
      const remainingEdges = edges.filter(e => !deletedEdges.find(de => de.id === e.id));
      updateComponentStyles(nodes, remainingEdges);
      toast.info('Conexão removida.');
    },
    [edges, nodes, updateComponentStyles]
  );

  const handleAddNode = useCallback((nodeType: string, data: Record<string, unknown>) => {
    const id = `${nodeType}-${Date.now()}`;
    const x = Math.random() * 300 + 100;
    const y = Math.random() * 300 + 100;

    const newNode: Node = {
      id,
      type: nodeType,
      position: { x, y },
      data,
    };
    setNodes((nds) => nds.concat(newNode));
    toast.success('Nó adicionado ao canvas!');
  }, [setNodes]);

  const handleNodeDoubleClick = useCallback((event: React.MouseEvent, node: Node) => {
    if (node.type === 'componentNode') {
      toast.warning('O componente base não pode ser removido.');
      return;
    }

    setNodes((nds) => nds.filter((n) => n.id !== node.id));
    setEdges((eds) => eds.filter((e) => e.source !== node.id && e.target !== node.id));

    // Clean up connections creates a new state, we need to calculate styles based on that
    // We can't use 'nodes' state here immediately as it's not updated yet in this scope
    // But updateComponentStyles relies on passed args or state.
    // Let's trigger an update in a timeout to let state settle, or compute derived state.
    setTimeout(() => {
        // We need to fetch the latest state, but we can't easily inside callback without ref or dependency.
        // Actually, updateComponentStyles accepts nodes/edges.
        // We can pass the filtered list.
        setNodes(currentNodes => {
            const filteredNodes = currentNodes.filter(n => n.id !== node.id);
            setEdges(currentEdges => {
                const filteredEdges = currentEdges.filter(e => e.source !== node.id && e.target !== node.id);
                updateComponentStyles(filteredNodes, filteredEdges);
                return filteredEdges;
            });
            return filteredNodes;
        });
    }, 0);

    toast.info('Nó removido.');
  }, [setNodes, setEdges, updateComponentStyles]);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      const dataString = event.dataTransfer.getData('application/nodedata');

      if (!type || !reactFlowInstance || !reactFlowWrapper.current) {
        return;
      }

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const nodeData = JSON.parse(dataString);
      const newNode: Node = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: nodeData,
      };

      setNodes((nds) => nds.concat(newNode));
      toast.success(`Nó "${nodeData.label}" adicionado!`);
    },
    [reactFlowInstance, setNodes]
  );

  const handleDragStart = (event: React.DragEvent, nodeType: string, data: Record<string, unknown>) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.setData('application/nodedata', JSON.stringify(data));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      {/* Left Sidebar - Node Palette */}
      <div className="hidden md:block h-full flex-shrink-0">
        <NodePalette onDragStart={handleDragStart} onAddNode={handleAddNode} />
      </div>

      {/* Main Canvas */}
      <div ref={reactFlowWrapper} className="flex-1 relative h-full">
        {/* Instructions Banner */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-card/90 backdrop-blur-sm border border-border rounded-lg px-4 py-2 flex items-center gap-2 max-w-md shadow-sm">
          <Info className="w-4 h-4 text-primary shrink-0" />
          <p className="text-xs text-muted-foreground">
            <strong className="text-foreground">Como usar:</strong> Arraste/Duplo-clique para adicionar. Conecte (Esq-Dir) para encadear estilos.
          </p>
        </div>

        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onEdgesDelete={onEdgesDelete}
          onNodeDoubleClick={handleNodeDoubleClick}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          fitView
          snapToGrid
          snapGrid={[20, 20]}
          className="bg-canvas-bg"
          selectionOnDrag
          panOnScroll
          selectionMode={SelectionMode.Partial}
          panOnDrag={false}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={20}
            size={1}
            color="hsl(var(--muted-foreground) / 0.2)"
          />
          <Controls className="!bottom-4 !left-4 bg-card border-border" />
          <MiniMap
            nodeColor={(node) => {
              if (node.type === 'componentNode') return 'hsl(var(--primary))';
              const data = node.data as unknown as PropertyNodeData;
              const colors: Record<string, string> = {
                layout: 'hsl(var(--node-layout))',
                dimensions: 'hsl(var(--node-spacing))',
                spacing: 'hsl(var(--node-spacing))',
                background: 'hsl(var(--node-background))',
                border: 'hsl(var(--node-border))',
                typography: 'hsl(var(--node-typography))',
                effects: 'hsl(var(--node-component))',
              };
              return colors[data?.category] || 'hsl(var(--primary))';
            }}
            className="!bottom-4 !right-4 bg-card border-border"
          />
        </ReactFlow>

        {/* Mobile Node Palette Toggle */}
        <div className="md:hidden absolute top-4 left-4 z-10">
          <MobileNodePalette onDragStart={handleDragStart} onAddNode={handleAddNode} />
        </div>
      </div>

      {/* Right Sidebar - Style Output */}
      <div className="hidden lg:block h-full">
        <StyleOutput styles={componentStyles} />
      </div>
    </div>
  );
}

// Mobile Node Palette Component
const MobileNodePalette = ({
  onDragStart,
  onAddNode
}: {
  onDragStart: (e: React.DragEvent, type: string, data: Record<string, unknown>) => void;
  onAddNode: (nodeType: string, data: Record<string, unknown>) => void;
}) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="secondary" size="icon" className="shadow-lg">
          <Menu className="w-5 h-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="p-0 w-72">
        <NodePalette onDragStart={onDragStart} onAddNode={onAddNode} />
      </SheetContent>
    </Sheet>
  );
};
