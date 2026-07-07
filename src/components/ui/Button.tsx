import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: ButtonVariant;
}

export function Button({ children, variant = 'secondary', className = '', ...props }: ButtonProps) {
  const baseStyle = 'inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const variantStyles = {
    primary: 'bg-violet-600 hover:bg-violet-500 text-white border border-violet-500/25 shadow-[0_4px_15px_rgba(139,92,246,0.2)]',
    secondary: 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-850',
    outline: 'border border-zinc-800 hover:border-zinc-700 bg-transparent text-zinc-300 hover:text-white',
    ghost: 'bg-transparent hover:bg-zinc-900/50 text-zinc-400 hover:text-zinc-200',
    danger: 'bg-red-600 hover:bg-red-500 text-white border border-red-500/25'
  };

  return (
    <button
      className={`${baseStyle} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
