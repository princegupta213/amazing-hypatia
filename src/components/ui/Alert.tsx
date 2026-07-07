import React from 'react';
import { AlertCircle, CheckCircle2, AlertTriangle, Info } from 'lucide-react';

type AlertVariant = 'default' | 'success' | 'warning' | 'danger' | 'info';

interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: AlertVariant;
  title?: string;
}

export function Alert({ children, variant = 'default', title, className = '', ...props }: AlertProps) {
  const iconMap = {
    default: <Info className="w-4.5 h-4.5 text-zinc-400" />,
    success: <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400" />,
    warning: <AlertTriangle className="w-4.5 h-4.5 text-amber-400" />,
    danger: <AlertCircle className="w-4.5 h-4.5 text-red-400" />,
    info: <Info className="w-4.5 h-4.5 text-sky-400" />
  };

  const borderStyles = {
    default: 'border-zinc-800 bg-zinc-950/20 border-l-4 border-l-zinc-700',
    success: 'border-emerald-500/10 bg-emerald-500/5 border-l-4 border-l-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.02)]',
    warning: 'border-amber-500/10 bg-amber-500/5 border-l-4 border-l-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.02)]',
    danger: 'border-red-500/10 bg-red-500/5 border-l-4 border-l-red-500 shadow-[0_0_15px_rgba(239,68,68,0.02)]',
    info: 'border-sky-500/10 bg-sky-500/5 border-l-4 border-l-sky-500 shadow-[0_0_15px_rgba(14,165,233,0.02)]'
  };

  return (
    <div 
      className={`glass-panel p-5 rounded-2xl border flex items-start gap-4 transition-all duration-350 ${borderStyles[variant]} ${className}`}
      {...props}
    >
      <div className="shrink-0 mt-0.5">
        {iconMap[variant]}
      </div>
      <div className="space-y-1 flex-1">
        {title && (
          <h4 className="text-xs font-bold text-zinc-150 tracking-tight">
            {title}
          </h4>
        )}
        <div className="text-[11px] text-zinc-400 font-light leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}
