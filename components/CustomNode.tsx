
import { Handle, Position, NodeProps } from '@xyflow/react';
import { cn } from '@/lib/utils';
import { Layers, Type, Move, Palette, Box, Component } from 'lucide-react';

type NodeData = {
  label: string;
  type?: 'layout' | 'spacing' | 'background' | 'border' | 'typography' | 'component';
  content?: string;
};

// Map variants to icons
const formatIcons = {
  layout: Layers,
  spacing: Move,
  background: Palette,
  border: Box,
  typography: Type,
  component: Component,
};


interface CustomNodeProps {
  data: NodeData;
  selected?: boolean;
}

export function CustomNode({ data, selected }: CustomNodeProps) {
  const variant = data.type || 'layout';
  const Icon = formatIcons[variant] || Layers;

  return (
    <div
      className={cn(
        "rounded-xl border bg-card/80 backdrop-blur-sm text-card-foreground shadow-sm min-w-[240px] transition-all duration-300",
        selected ? "ring-2 ring-primary border-primary" : "border-border",
        `node-glow-${variant}`
      )}
    >
      <div className="p-4 flex flex-col gap-3">
        <div className="flex items-center gap-3 border-b border-border/50 pb-3">
           <div className={cn("p-2 rounded-lg bg-secondary",
             variant === 'layout' && "text-[hsl(var(--node-layout))]",
             variant === 'spacing' && "text-[hsl(var(--node-spacing))]",
             variant === 'background' && "text-[hsl(var(--node-background))]",
             variant === 'border' && "text-[hsl(var(--node-border))]",
             variant === 'typography' && "text-[hsl(var(--node-typography))]",
             variant === 'component' && "text-[hsl(var(--node-component))]",
           )}>
             <Icon className="w-5 h-5" />
           </div>
           <div className="flex flex-col">
             <span className="font-semibold text-sm">{data.label}</span>
             <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{variant}</span>
           </div>
        </div>
        {data.content && (
          <div className="text-xs text-muted-foreground leading-relaxed">
            {data.content}
          </div>
        )}
      </div>

      {/* Handles with larger interaction area */}
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3 !-left-1.5 transition-all"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!w-3 !h-3 !-right-1.5 transition-all"
      />
    </div>
  );
}
