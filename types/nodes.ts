export type NodeCategory = 'layout' | 'spacing' | 'dimensions' | 'background' | 'border' | 'typography' | 'effects' | 'component';

export interface PropertyOption {
  value: string;
  label?: string;
}

export interface PropertyDefinition {
  label: string;
  property: string;
  type: 'select' | 'input' | 'color';
  options?: string[];
  defaultValue?: string;
}

export const CSS_PROPERTIES: Record<NodeCategory, PropertyDefinition[]> = {
  layout: [
    { label: 'Display', property: 'display', type: 'select', options: ['flex', 'grid', 'block', 'inline', 'none', 'inline-flex', 'inline-block'] },
    { label: 'Direction', property: 'flexDirection', type: 'select', options: ['row', 'column', 'row-reverse', 'column-reverse'] },
    { label: 'Justify', property: 'justifyContent', type: 'select', options: ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'] },
    { label: 'Align', property: 'alignItems', type: 'select', options: ['stretch', 'flex-start', 'center', 'flex-end', 'baseline'] },
    { label: 'Wrap', property: 'flexWrap', type: 'select', options: ['nowrap', 'wrap', 'wrap-reverse'] },
    { label: 'Gap', property: 'gap', type: 'select', options: ['0', '4px', '8px', '12px', '16px', '20px', '24px', '28px', '32px', '36px', '40px', '44px', '48px', '52px', '56px', '60px', '64px'] },
    { label: 'Position', property: 'position', type: 'select', options: ['static', 'relative', 'absolute', 'fixed', 'sticky'] },
    { label: 'Z-Index', property: 'zIndex', type: 'select', options: ['auto', '0', '10', '20', '30', '40', '50'] },
    { label: 'Overflow', property: 'overflow', type: 'select', options: ['visible', 'hidden', 'scroll', 'auto'] },
  ],
  dimensions: [
    { label: 'Width', property: 'width', type: 'select', options: ['auto', '100%', '50%', '25%', '100vw', 'fit-content', 'max-content', '4px', '8px', '12px', '16px', '20px', '24px', '28px', '32px', '36px', '40px', '44px', '48px', '52px', '56px', '60px', '64px', 'custom'] },
    { label: 'Height', property: 'height', type: 'select', options: ['auto', '100%', '50%', '25%', '100vh', 'fit-content', '4px', '8px', '12px', '16px', '20px', '24px', '28px', '32px', '36px', '40px', '44px', '48px', '52px', '56px', '60px', '64px', 'custom'] },
    { label: 'Min-W', property: 'minWidth', type: 'select', options: ['0', '4px', '8px', '12px', '16px', '20px', '24px', '28px', '32px', '36px', '40px', '44px', '48px', '52px', '56px', '60px', '64px', '100%', '200px', '300px', 'custom'] },
    { label: 'Min-H', property: 'minHeight', type: 'select', options: ['0', '4px', '8px', '12px', '16px', '20px', '24px', '28px', '32px', '36px', '40px', '44px', '48px', '52px', '56px', '60px', '64px', '100%', '200px', '300px', 'custom'] },
    { label: 'Max-W', property: 'maxWidth', type: 'select', options: ['none', '100%', '4px', '8px', '12px', '16px', '20px', '24px', '28px', '32px', '36px', '40px', '44px', '48px', '52px', '56px', '60px', '64px', '600px', '800px', '1200px', 'custom'] },
    { label: 'Max-H', property: 'maxHeight', type: 'select', options: ['none', '100%', '4px', '8px', '12px', '16px', '20px', '24px', '28px', '32px', '36px', '40px', '44px', '48px', '52px', '56px', '60px', '64px', '600px', '800px', 'custom'] },
  ],
  spacing: [
    { label: 'Padding', property: 'padding', type: 'select', options: ['0', '4px', '8px', '12px', '16px', '20px', '24px', '28px', '32px', '36px', '40px', '44px', '48px', '52px', '56px', '60px', '64px'] },
    { label: 'P-Top', property: 'paddingTop', type: 'select', options: ['0', '4px', '8px', '12px', '16px', '20px', '24px', '28px', '32px', '36px', '40px', '44px', '48px', '52px', '56px', '60px', '64px'] },
    { label: 'P-Right', property: 'paddingRight', type: 'select', options: ['0', '4px', '8px', '12px', '16px', '20px', '24px', '28px', '32px', '36px', '40px', '44px', '48px', '52px', '56px', '60px', '64px'] },
    { label: 'P-Bottom', property: 'paddingBottom', type: 'select', options: ['0', '4px', '8px', '12px', '16px', '20px', '24px', '28px', '32px', '36px', '40px', '44px', '48px', '52px', '56px', '60px', '64px'] },
    { label: 'P-Left', property: 'paddingLeft', type: 'select', options: ['0', '4px', '8px', '12px', '16px', '20px', '24px', '28px', '32px', '36px', '40px', '44px', '48px', '52px', '56px', '60px', '64px'] },
    { label: 'Margin', property: 'margin', type: 'select', options: ['0', 'auto', '4px', '8px', '12px', '16px', '20px', '24px', '28px', '32px', '36px', '40px', '44px', '48px', '52px', '56px', '60px', '64px'] },
  ],
  background: [
    { label: 'Color', property: 'backgroundColor', type: 'color', options: ['transparent', '#ffffff', '#000000', '#f3f4f6', '#e5e7eb', '#9ca3af', '#ef4444', '#f97316', '#f59e0b', '#84cc16', '#10b981', '#06b6d4', '#0ea5e9', '#3b82f6', '#6366f1', '#8b5cf6', '#d946ef', '#f43f5e'] },
    { label: 'Opacity', property: 'opacity', type: 'select', options: ['0', '0.25', '0.5', '0.75', '1'] },
    { label: 'Size', property: 'backgroundSize', type: 'select', options: ['auto', 'cover', 'contain'] },
    { label: 'Pos', property: 'backgroundPosition', type: 'select', options: ['center', 'top', 'bottom', 'left', 'right'] },
  ],
  border: [
    { label: 'Width', property: 'borderWidth', type: 'select', options: ['0', '1px', '2px', '4px', '8px'] },
    { label: 'Color', property: 'borderColor', type: 'color', options: ['transparent', '#e5e7eb', '#d1d5db', '#9ca3af', '#000000', '#3b82f6'] },
    { label: 'Radius', property: 'borderRadius', type: 'select', options: ['0', '4px', '8px', '12px', '16px', '20px', '24px', '28px', '32px', '36px', '40px', '44px', '48px', '52px', '56px', '60px', '64px', 'full'] },
    { label: 'Style', property: 'borderStyle', type: 'select', options: ['solid', 'dashed', 'dotted', 'double', 'none'] },
  ],
  typography: [
    { label: 'Size', property: 'fontSize', type: 'select', options: ['8px', '12px', '16px', '20px', '24px', '28px', '32px', '36px', '40px', '44px', '48px', '52px', '56px', '60px', '64px'] },
    { label: 'Weight', property: 'fontWeight', type: 'select', options: ['400', '500', '600', '700', '800', '900'] },
    { label: 'Color', property: 'color', type: 'color', options: ['inherit', '#ffffff', '#000000', '#374151', '#4b5563', '#9ca3af', '#3b82f6', '#ef4444'] },
    { label: 'Align', property: 'textAlign', type: 'select', options: ['left', 'center', 'right', 'justify'] },
    { label: 'Height', property: 'lineHeight', type: 'select', options: ['1', '1.25', '1.5', '1.75', '2'] },
    { label: 'Spacing', property: 'letterSpacing', type: 'select', options: ['normal', '0.025em', '0.05em', '0.1em'] },
    { label: 'Transform', property: 'textTransform', type: 'select', options: ['none', 'uppercase', 'lowercase', 'capitalize'] },
    { label: 'Decor', property: 'textDecoration', type: 'select', options: ['none', 'underline', 'line-through'] },
  ],
  effects: [
    { label: 'Shadow', property: 'boxShadow', type: 'select', options: ['none', 'sm', 'md', 'lg', 'xl', '2xl'] },
    { label: 'Cursor', property: 'cursor', type: 'select', options: ['auto', 'default', 'pointer', 'wait', 'text', 'move', 'not-allowed'] },
    { label: 'Trans', property: 'transition', type: 'select', options: ['none', 'all 0.2s', 'all 0.3s ease'] },
  ],
  component: [],
};

export interface PropertyNodeData {
  label: string;
  category: NodeCategory;
  property: string;
  value: string;
  options?: string[];
  [key: string]: unknown;
}

export interface ComponentNodeData {
  label: string;
  styles?: Record<string, string>;
  [key: string]: unknown;
}
