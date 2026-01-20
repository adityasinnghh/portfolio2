import { ReactNode, CSSProperties } from 'react';

interface GlowBadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'accent';
  className?: string;
  style?: CSSProperties;
}

const GlowBadge = ({ children, variant = 'primary', className = '', style }: GlowBadgeProps) => {
  const variantStyles = {
    primary: 'bg-primary/10 text-primary border-primary/30 hover:bg-primary/20 hover:box-glow',
    secondary: 'bg-secondary/10 text-secondary border-secondary/30 hover:bg-secondary/20 hover:box-glow-secondary',
    accent: 'bg-accent/10 text-accent border-accent/30 hover:bg-accent/20',
  };

  return (
    <span
      className={`
        inline-flex items-center px-4 py-2 text-sm font-medium rounded border
        transition-all duration-300 cursor-default
        ${variantStyles[variant]}
        ${className}
      `}
      style={style}
    >
      {children}
    </span>
  );
};

export default GlowBadge;
