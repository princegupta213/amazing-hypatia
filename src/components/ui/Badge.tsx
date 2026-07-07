import React from 'react';

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info' | 'violet';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: BadgeVariant;
}

export function Badge({ children, variant = 'default', className = '', ...props }: BadgeProps) {
  const baseStyle = 'inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border transition-all';
  
  const variantStyles = {
    default: 'bg-zinc-900 border-zinc-800 text-zinc-400',
    success: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
    warning: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
    error: 'bg-red-500/10 border-red-500/20 text-red-400',
    info: 'bg-sky-500/10 border-sky-500/20 text-sky-400',
    violet: 'bg-violet-500/10 border-violet-500/20 text-violet-400'
  };

  return (
    <span 
      className={`${baseStyle} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
