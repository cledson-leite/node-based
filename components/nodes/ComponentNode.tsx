import { memo, useMemo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { ComponentNodeData } from '@/types/nodes';

interface ComponentNodeProps {
  data: ComponentNodeData;
  id: string;
  selected?: boolean;
}

const ComponentNode = memo(({ data, selected }: ComponentNodeProps) => {
  const previewStyle = useMemo(() => {
    const baseStyles: React.CSSProperties = {
      minWidth: '80px',
      minHeight: '80px',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    };

    // Merge with applied styles
    return { ...baseStyles, ...data.styles };
  }, [data.styles]);

  const styleCount = Object.keys(data.styles || {}).length;

  return (
    <div
      className={`
        min-w-[300px] rounded-lg border-2 border-node-component
        bg-node-component/10 backdrop-blur-sm
        transition-all duration-200
        ${selected ? 'node-glow' : ''}
      `}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!w-4 !h-4"
      />

      <div className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">⟨/⟩</span>
          <span className="text-sm font-semibold text-foreground">{data.label}</span>
          <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary">
            {styleCount} {styleCount === 1 ? 'estilo' : 'estilos'}
          </span>
        </div>

        {/* Preview Area */}
        <div className="bg-background/80 rounded-lg p-4 border border-border/30">
          <div className="text-xs text-muted-foreground mb-2 uppercase tracking-wider flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Preview ao vivo
          </div>
          <div className="flex items-center justify-center min-h-[120px] bg-canvas-bg rounded border border-border/20 overflow-hidden">
            <div style={previewStyle}>
              <span>Component</span>
            </div>
          </div>
        </div>

        {/* Applied Styles */}
        <div className="mt-3 p-2 bg-background/50 rounded border border-border/20">
          <div className="text-xs text-muted-foreground mb-2">Estilos Aplicados:</div>
          {styleCount > 0 ? (
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {Object.entries(data.styles || {}).map(([prop, value]) => (
                <div
                  key={prop}
                  className="flex items-center justify-between text-xs p-1.5 rounded bg-card/50"
                >
                  <span className="font-mono text-muted-foreground">{prop}</span>
                  <span className="font-mono text-primary truncate max-w-[140px]">
                    {String(value)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-xs text-muted-foreground/50 text-center py-2 italic">
              Conecte nós de propriedades aqui
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

ComponentNode.displayName = 'ComponentNode';

export default ComponentNode;
