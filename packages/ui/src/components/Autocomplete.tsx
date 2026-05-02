import { useState, useRef, useEffect } from 'react';
import { cn } from '../lib/utils';

interface AutocompleteProps {
  value: string;
  onChange: (val: string) => void;
  options: string[];
  placeholder?: string;
  className?: string;
}

export function Autocomplete({ value, onChange, options, placeholder, className }: AutocompleteProps) {
  const [showOptions, setShowOptions] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowOptions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [wrapperRef]);

  const filteredOptions = options.filter(opt => opt.toLowerCase().includes(value.toLowerCase()));

  return (
    <div ref={wrapperRef} className="relative flex-1">
      <input
        type="text"
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setShowOptions(true);
        }}
        onFocus={() => setShowOptions(true)}
        placeholder={placeholder}
        className={cn(
          "w-full bg-surface border border-border rounded-md px-3 py-2 text-sm text-text transition-all outline-none",
          "placeholder:text-textMuted/50",
          "focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20",
          "hover:border-borderSecondary",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          className
        )}
      />
      {showOptions && filteredOptions.length > 0 && (
        <ul className="absolute z-10 w-full mt-1 bg-surface border border-border rounded-md shadow-lg max-h-48 overflow-y-auto">
          {filteredOptions.map((opt) => (
            <li
              key={opt}
              onClick={() => {
                onChange(opt);
                setShowOptions(false);
              }}
              className="px-3 py-2 cursor-pointer hover:bg-primary-500/10 hover:text-primary-500 text-sm"
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
