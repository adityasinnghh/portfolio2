import { ReactNode } from 'react';

interface TerminalWindowProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

const TerminalWindow = ({ title = 'terminal', children, className = '' }: TerminalWindowProps) => {
  return (
    <div className={`terminal-border rounded-lg overflow-hidden bg-card ${className}`}>
      <div className="flex items-center gap-2 px-4 py-3 border-b border-primary/20 bg-muted/30">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-destructive/70" />
          <div className="w-3 h-3 rounded-full bg-accent/70" />
          <div className="w-3 h-3 rounded-full bg-primary/70" />
        </div>
        <span className="text-sm text-muted-foreground ml-2">{title}</span>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
};

export default TerminalWindow;
