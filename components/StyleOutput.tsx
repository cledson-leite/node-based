import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface StyleOutputProps {
  styles: Record<string, string>;
}

export const StyleOutput = ({ styles }: StyleOutputProps) => {
  const [copied, setCopied] = useState(false);

  const generateCSS = () => {
    if (Object.keys(styles).length === 0) {
      return '/* Connect nodes to generate styles */';
    }

    const cssLines = Object.entries(styles)
      .map(([prop, value]) => {
        // Convert camelCase to kebab-case
        const kebabProp = prop.replace(/([A-Z])/g, '-$1').toLowerCase();
        return `  ${kebabProp}: ${value};`;
      })
      .join('\n');

    return `.component {\n${cssLines}\n}`;
  };

  const generateTailwind = () => {
    if (Object.keys(styles).length === 0) {
      return '/* Connect nodes to generate classes */';
    }

    // Simple mapping - in real app would be more comprehensive
    const tailwindMap: Record<string, (v: string) => string> = {
      display: (v) => v === 'flex' ? 'flex' : v === 'grid' ? 'grid' : v === 'none' ? 'hidden' : '',
      flexDirection: (v) => v === 'column' ? 'flex-col' : v === 'row' ? 'flex-row' : '',
      justifyContent: (v) => `justify-${v.replace('flex-', '').replace('space-', '')}`,
      alignItems: (v) => `items-${v.replace('flex-', '')}`,
      padding: (v) => `p-[${v}]`,
      margin: (v) => `m-[${v}]`,
      borderRadius: (v) => `rounded-[${v}]`,
      fontSize: (v) => `text-[${v}]`,
      fontWeight: (v) => `font-[${v}]`,
    };

    const classes = Object.entries(styles)
      .map(([prop, value]) => {
        if (tailwindMap[prop]) {
          return tailwindMap[prop](value);
        }
        return `[${prop.replace(/([A-Z])/g, '-$1').toLowerCase()}:${value}]`;
      })
      .filter(Boolean)
      .join(' ');

    return `className="${classes}"`;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-64 lg:w-80 bg-sidebar border-l border-sidebar-border flex flex-col h-full bg-card">
      <div className="p-4 border-b border-sidebar-border">
        <h2 className="text-lg font-semibold text-foreground">Output</h2>
        <p className="text-xs text-muted-foreground mt-1">
          Generated CSS & Tailwind
        </p>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {/* CSS Output */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">CSS</span>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 px-2"
                onClick={() => copyToClipboard(generateCSS())}
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              </Button>
            </div>
            <pre className="p-3 rounded-lg bg-background/80 border border-border/30 text-xs font-mono overflow-x-auto">
              <code className="text-primary">{generateCSS()}</code>
            </pre>
          </div>

          {/* Tailwind Output */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Tailwind</span>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 px-2"
                onClick={() => copyToClipboard(generateTailwind())}
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              </Button>
            </div>
            <pre className="p-3 rounded-lg bg-background/80 border border-border/30 text-xs font-mono overflow-x-auto whitespace-pre-wrap break-all">
              <code className="text-foreground">{generateTailwind()}</code>
            </pre>
          </div>

          {/* Style Properties */}
          <div>
            <span className="text-sm font-medium text-foreground block mb-2">
              Active Properties ({Object.keys(styles).length})
            </span>
            <div className="space-y-1">
              {Object.entries(styles).map(([prop, value]) => (
                <div
                  key={prop}
                  className="flex items-center justify-between p-2 rounded bg-background/50 border border-border/20"
                >
                  <span className="text-xs font-mono text-muted-foreground">{prop}</span>
                  <span className="text-xs font-mono text-primary truncate max-w-[120px]">
                    {value}
                  </span>
                </div>
              ))}
              {Object.keys(styles).length === 0 && (
                <div className="text-xs text-muted-foreground text-center py-4">
                  No styles applied yet
                </div>
              )}
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
};
