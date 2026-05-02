import React, { useRef } from 'react';
import { Upload, X, File as FileIcon } from 'lucide-react';
import { Button } from './Button';
import { cn } from '../lib/utils';

interface FilePickerProps {
  value?: string; // We'll store the filename or a placeholder string in the DB
  onChange: (fileName: string, file?: File) => void;
  onClear: () => void;
  className?: string;
}

export const FilePicker: React.FC<FilePickerProps> = ({ value, onChange, onClear, className }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onChange(file.name, file);
    }
  };

  return (
    <div className={cn("relative flex-1", className)}>
      <input
        type="file"
        ref={inputRef}
        onChange={handleFileChange}
        className="hidden"
      />
      {value ? (
        <div className="flex items-center gap-2 px-3 py-1.5 bg-primary-500/5 border border-primary-500/20 rounded-lg group transition-all hover:bg-primary-500/10 h-full">
          <FileIcon className="w-3.5 h-3.5 text-primary-500" />
          <span className="text-[11px] font-mono text-primary-400 truncate flex-1">{value}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClear();
            }}
            className="p-1 hover:bg-red-500/10 text-textMuted hover:text-red-500 rounded transition-all"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <Button
          variant="outline"
          size="sm"
          onClick={handleClick}
          className="w-full justify-start text-textMuted border-dashed hover:border-solid py-2 h-full"
        >
          <Upload className="w-3.5 h-3.5 mr-2" />
          <span className="text-[10px]">Select File</span>
        </Button>
      )}
    </div>
  );
};
