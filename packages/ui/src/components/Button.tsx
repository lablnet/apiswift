import React from 'react';
import { cn } from '../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, children, disabled, ...props }, ref) => {
    const variants = {
      primary: 'bg-primary-600 hover:bg-primary-500 text-white shadow-lg shadow-primary-500/20 border border-primary-400/20',
      secondary: 'bg-surface hover:bg-surfaceSecondary text-textSecondary border border-border hover:border-borderSecondary',
      danger: 'bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20',
      ghost: 'hover:bg-surface text-textMuted hover:text-text',
      outline: 'bg-transparent border border-border hover:border-primary-500/50 text-textSecondary hover:text-primary-500',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-md',
      md: 'px-6 py-2.5 text-xs font-bold uppercase tracking-widest rounded-lg',
      lg: 'px-8 py-3 text-sm font-bold uppercase tracking-widest rounded-xl',
      icon: 'p-2 rounded-lg',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          'inline-flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 outline-none',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {loading && (
          <div className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
        )}
        {!loading && children}
      </button>
    );
  }
);

Button.displayName = 'Button';
