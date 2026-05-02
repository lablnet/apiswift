import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="w-full h-full flex flex-col">
        {label && (
          <label className="block text-xs font-medium text-textMuted mb-1 ml-1">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={cn(
            "w-full bg-surface border border-border rounded-md px-3 py-2 text-sm text-text transition-all outline-none resize-none",
            "placeholder:text-textMuted/50",
            "focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20",
            "hover:border-borderSecondary",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            "font-mono",
            error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1 text-xs text-red-500 ml-1">{error}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
