import { CSS_PROPERTIES, NodeCategory } from '@/types/nodes';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  LayoutGrid,
  Move,
  Paintbrush,
  Square,
  Type,
  ChevronDown,
  Component
} from 'lucide-react';
import { useState } from 'react';

interface NodePaletteProps {
  onDragStart: (event: React.DragEvent, nodeType: string, data: Record<string, unknown>) => void;
  onAddNode?: (nodeType: string, data: Record<string, unknown>) => void;
}

const categoryIcons: Record<NodeCategory, React.ReactNode> = {
  layout: <LayoutGrid className="w-4 h-4" />,
  dimensions: <Move className="w-4 h-4" />,
  spacing: <Move className="w-4 h-4" />,
  background: <Paintbrush className="w-4 h-4" />,
  border: <Square className="w-4 h-4" />,
  typography: <Type className="w-4 h-4" />,
  effects: <Component className="w-4 h-4" />,
  component: <Component className="w-4 h-4" />,
};

const categoryColors: Record<NodeCategory, string> = {
  layout: 'text-node-layout border-node-layout/30 hover:bg-node-layout/10',
  dimensions: 'text-node-spacing border-node-spacing/30 hover:bg-node-spacing/10',
  spacing: 'text-node-spacing border-node-spacing/30 hover:bg-node-spacing/10',
  background: 'text-node-background border-node-background/30 hover:bg-node-background/10',
  border: 'text-node-border border-node-border/30 hover:bg-node-border/10',
  typography: 'text-node-typography border-node-typography/30 hover:bg-node-typography/10',
  effects: 'text-node-component border-node-component/30 hover:bg-node-component/10',
  component: 'text-node-component border-node-component/30 hover:bg-node-component/10',
};

const categoryLabels: Record<NodeCategory, string> = {
  layout: 'Layout',
  dimensions: 'Dimensions',
  spacing: 'Spacing',
  background: 'Background',
  border: 'Border',
  typography: 'Typography',
  effects: 'Effects',
  component: 'Component',
};

export const NodePalette = ({ onDragStart, onAddNode }: NodePaletteProps) => {
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
    layout: true,
    dimensions: true,
    spacing: true,
    background: true,
    border: true,
    typography: true,
    effects: true,
  });

  const toggleCategory = (category: string) => {
    setOpenCategories(prev => ({ ...prev, [category]: !prev[category] }));
  };

  return (
    <div className="w-64 lg:w-72 bg-card border-r border-border flex flex-col h-full shadow-sm z-10 min-h-0">
      <div className="p-5 border-b border-border bg-card/50 backdrop-blur-sm">
        <h2 className="text-lg font-bold text-foreground tracking-tight">Node Palette</h2>
        <p className="text-sm text-muted-foreground mt-1 font-normal">
          Drag nodes to the canvas
        </p>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-muted-foreground/20 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-muted-foreground/40">
        <div className="p-4 space-y-6">
          {/* Component Node */}
          <div className="space-y-3">
             <div
              draggable
              onDragStart={(e) => onDragStart(e, 'componentNode', {
                label: 'Container',
                styles: {},
              })}
              onDoubleClick={() => onAddNode?.('componentNode', {
                label: 'Container',
                styles: {},
              })}
              className={`
                group flex items-center gap-3 p-3 rounded-lg border-2 border-primary/20 cursor-pointer
                transition-all duration-200 bg-background hover:bg-accent hover:border-primary/50
                shadow-sm hover:shadow-md active:scale-95
              `}
            >
              <div className="p-2 rounded-md bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                {categoryIcons.component}
              </div>
              <span className="text-sm font-semibold">React Component</span>
            </div>
          </div>

          <div className="space-y-4">
            {/* Property Categories */}
            {(Object.keys(CSS_PROPERTIES) as NodeCategory[]).map((category) => (
              <Collapsible
                key={category}
                open={openCategories[category]}
                onOpenChange={() => toggleCategory(category)}
                className="space-y-1"
              >
                <CollapsibleTrigger className="flex items-center gap-2 w-full px-1 py-2 rounded-md hover:bg-accent/50 transition-colors group">
                    <span className={`text-sm font-medium ${categoryColors[category].split(' ')[0]}`}>
                      {categoryIcons[category]}
                    </span>
                    <span className="text-sm font-bold text-foreground/80 group-hover:text-foreground flex-1 text-left capitalize">
                      {categoryLabels[category]}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-muted-foreground/70 transition-transform duration-200 ${
                        openCategories[category] ? 'rotate-180' : ''
                      }`}
                    />
                </CollapsibleTrigger>

                <CollapsibleContent>
                  <div className="space-y-2 pl-2 pr-1 pt-1 pb-2">
                    {CSS_PROPERTIES[category].map((prop) => (
                      <div
                        key={prop.property}
                        draggable
                        onDragStart={(e) => onDragStart(e, 'propertyNode', {
                          label: prop.label,
                          category,
                          property: prop.property,
                          value: prop.options?.[0] || '',
                          options: prop.options,
                        })}
                        onDoubleClick={() => onAddNode?.('propertyNode', {
                          label: prop.label,
                          category,
                          property: prop.property,
                          value: prop.options?.[0] || '',
                          options: prop.options,
                        })}
                        className={`
                          relative flex items-center p-2.5 rounded-lg border border-border/60 cursor-pointer
                          text-sm font-medium transition-all duration-200 bg-background/50
                          hover:bg-accent hover:text-accent-foreground hover:border-accent
                          active:scale-[0.98] group
                        `}
                      >
                         <div className={`mr-3 ${categoryColors[category].split(' ')[0]}`}>
                           {categoryIcons[category]}
                         </div>
                        <span className="truncate flex-1">{prop.label}</span>
                      </div>
                    ))}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
