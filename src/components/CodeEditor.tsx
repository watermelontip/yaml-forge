import { useState, useCallback } from 'react';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder: string;
  readOnly?: boolean;
  error?: string | null;
}

export function CodeEditor({ value, onChange, label, placeholder, readOnly = false, error }: CodeEditorProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [value]);

  return (
    <div className="glass-card p-4 sm:p-6 animate-fade-in h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-medium text-dark-600 dark:text-dark-300">
          {label}
        </h2>
        <div className="flex items-center gap-2">
          {error && (
            <span className="text-xs text-red-500">{error}</span>
          )}
          {value && (
            <span className="text-xs text-dark-400 dark:text-dark-500">
              {value.split('\n').length} 行
            </span>
          )}
          {value && (
            <button
              onClick={handleCopy}
              className={`px-2 py-1 text-xs rounded transition-all ${
                copied
                  ? 'bg-green-500 text-white'
                  : 'bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 hover:bg-primary-100 dark:hover:bg-primary-900/30'
              }`}
            >
              {copied ? '✓' : '复制'}
            </button>
          )}
        </div>
      </div>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        readOnly={readOnly}
        className={`flex-1 min-h-[300px] w-full p-4 rounded-lg bg-dark-50 dark:bg-dark-900 border ${
          error
            ? 'border-red-300 dark:border-red-700'
            : 'border-dark-200 dark:border-dark-700 focus:border-primary-500 dark:focus:border-primary-400'
        } focus:ring-2 focus:ring-primary-500/20 outline-none resize-y font-mono text-sm leading-relaxed text-dark-800 dark:text-dark-200 placeholder-dark-400 dark:placeholder-dark-600 transition-all ${readOnly ? 'cursor-default' : ''}`}
        spellCheck={false}
      />
    </div>
  );
}