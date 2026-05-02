import React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, options, label, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-[10px] font-bold text-textMuted uppercase tracking-widest mb-1.5 ml-1">
            {label}
          </label>
        )}
        <div className="relative group">
          <select
            ref={ref}
            className={cn(
              "w-full appearance-none bg-surface border border-border text-[11px] font-bold py-2.5 pl-3 pr-10 rounded-lg text-textSecondary outline-none transition-all cursor-pointer hover:border-borderSecondary focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 uppercase tracking-wider",
              className
            )}
            {...props}
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-background text-text py-2">
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-textMuted pointer-events-none group-hover:text-primary-500 transition-colors" />
        </div>
      </div>
    );
  }
);

Select.displayName = 'Select';
