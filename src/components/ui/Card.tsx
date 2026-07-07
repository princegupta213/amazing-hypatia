import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glow?: boolean;
  glowColor?: string;
}

export function Card({ children, className = '', glow = false, glowColor = 'rgba(139, 92, 246, 0.1)', ...props }: CardProps) {
  return (
    <div 
      className={`glass-card rounded-2xl p-5 border border-zinc-800/80 transition-all duration-300 ${className}`}
      style={glow ? { boxShadow: `0 8px 30px rgba(0, 0, 0, 0.5), 0 0 15px ${glowColor}` } : {}}
      {...props}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function CardHeader({ children, className = '', ...props }: CardHeaderProps) {
  return (
    <div className={`border-b border-zinc-900 pb-3 mb-4 flex items-center justify-between ${className}`} {...props}>
      {children}
    </div>
  );
}

interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export function CardTitle({ children, className = '', ...props }: CardTitleProps) {
  return (
    <h3 className={`font-bold text-zinc-100 text-sm tracking-tight ${className}`} {...props}>
      {children}
    </h3>
  );
}
