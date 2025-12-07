import { memo, useCallback, useState } from 'react';
import { Handle, Position, useReactFlow } from '@xyflow/react';
import { PropertyNodeData, NodeCategory } from '@/types/nodes';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

const categoryStyles: Record<NodeCategory, string> = {
  layout: 'border-node-layout bg-node-layout/10',
  dimensions: 'border-node-spacing bg-node-spacing/10', // Reusing spacing color for dimensions
  spacing: 'border-node-spacing bg-node-spacing/10',
  background: 'border-node-background bg-node-background/10',
  border: 'border-node-border bg-node-border/10',
  typography: 'border-node-typography bg-node-typography/10',
  effects: 'border-node-component bg-node-component/10', // Reusing component color for effects
  component: 'border-node-component bg-node-component/10',
};

const categoryGlows: Record<NodeCategory, string> = {
  layout: 'node-glow-layout',
  dimensions: 'node-glow-spacing',
  spacing: 'node-glow-spacing',
  background: 'node-glow-background',
  border: 'node-glow-border',
  typography: 'node-glow-layout',
  effects: 'node-glow-layout',
  component: 'node-glow-layout',
};

const categoryIcons: Record<NodeCategory, string> = {
  layout: '⬚',
  dimensions: '📐',
  spacing: '↔',
  background: '◼',
  border: '◻',
  typography: 'T',
  effects: '✨',
  component: '⟨/⟩',
};

interface PropertyNodeProps {
  data: PropertyNodeData;
  id: string;
  selected?: boolean;
}

const PropertyNode = memo(({ data, id, selected }: PropertyNodeProps) => {
  const { setNodes } = useReactFlow();

  // Track custom input state. Initialize true if the current value is already custom.
  const [customInputOpen, setCustomInputOpen] = useState(() =>
    !!(data.options?.includes('custom') && !data.options.includes(data.value) && data.value !== 'custom')
  );

  const handleValueChange = useCallback((newValue: string) => {
    // Update this node's value
    setNodes((nodes) =>
      nodes.map((node) => {
        if (node.id === id) {
          return {
            ...node,
            data: { ...node.data, value: newValue },
          };
        }
        return node;
      })
    );
  }, [id, setNodes]);

  /* ... existing handleValueChange ... */
  // Auto-append px on blur for numeric values
  const handleBlur = useCallback(() => {
    const val = data.value;
    if (!val) return;

    const isNumeric = /^-?\d+(\.\d+)?$/.test(val);
    // Properties that rarely use px. (Most others like width, fontSize, padding default to px)
    const preventPx = ['zIndex', 'opacity', 'fontWeight', 'lineHeight', 'flex', 'order', 'aspectRatio', 'flexGrow', 'flexShrink'];

    if (isNumeric && !preventPx.includes(data.property)) {
        handleValueChange(`${val}px`);
    }
  }, [data.value, data.property, handleValueChange]);

  return (
    <div
      className={`
        min-w-[200px] rounded-lg border-2 backdrop-blur-sm
        transition-all duration-200 cursor-pointer
        ${categoryStyles[data.category]}
        ${selected ? categoryGlows[data.category] : ''}
      `}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!w-3 !h-3"
      />

      <div className="p-3">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg">{categoryIcons[data.category]}</span>
          <span className="text-sm font-medium text-foreground">{data.label}</span>
        </div>

        <div className="text-xs text-muted-foreground font-mono mb-2">
          {data.property}
        </div>

        {data.options ? (
          <div className="space-y-2">
            <Select
              value={(data.options.includes(data.value) && !customInputOpen) ? data.value : 'custom'}
              onValueChange={(val) => {
                if (val === 'custom') {
                  setCustomInputOpen(true);
                } else {
                  setCustomInputOpen(false);
                  handleValueChange(val);
                }
              }}
            >
              <SelectTrigger className="h-8 text-xs bg-background/50 border-border/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {data.options.map((option) => (
                  <SelectItem key={option} value={option} className="text-xs font-mono">
                    {data.category === 'background' && option.startsWith('#') ? (
                      <div className="flex items-center gap-2">
                        <div
                          className="w-4 h-4 rounded border border-border"
                          style={{ backgroundColor: option }}
                        />
                        {option}
                      </div>
                    ) : (
                      option
                    )}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Custom Input */}
            {(customInputOpen || (data.options.includes('custom') && !data.options.includes(data.value) && data.value !== 'custom')) && (
               <input
                 className="w-full h-7 px-2 rounded-md border border-border/50 bg-background/50 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/50 transition-all"
                 placeholder="Custom value..."
                 value={data.value === 'custom' ? '' : data.value}
                 onChange={(e) => handleValueChange(e.target.value)}
                 onBlur={handleBlur}
                 autoFocus
               />
            )}
          </div>
        ) : (
          <div className="px-2 py-1 rounded bg-background/50 text-xs font-mono">
            {data.value}
          </div>
        )}

        {/* Show current value indicator */}
        <div className="mt-2 text-xs text-primary font-mono truncate">
          → {data.value}
        </div>
      </div>
    </div>
  );
});

PropertyNode.displayName = 'PropertyNode';

export default PropertyNode;
