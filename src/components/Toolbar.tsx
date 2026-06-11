import type { ConversionDirection } from '../lib/converter';

interface ToolbarProps {
  direction: ConversionDirection;
  onDirectionChange: (direction: ConversionDirection) => void;
  onLoadSample: () => void;
  onFormat: () => void;
  onClear: () => void;
  hasInput: boolean;
}

export function Toolbar({ direction, onDirectionChange, onLoadSample, onFormat, onClear, hasInput }: ToolbarProps) {
  return (
    <div className="glass-card p-4 sm:p-6 animate-fade-in">
      <div className="flex flex-wrap items-center gap-4">
        {/* Direction selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-dark-500 dark:text-dark-400">转换方向:</span>
          <div className="flex rounded-lg overflow-hidden border border-dark-200 dark:border-dark-700">
            <button
              onClick={() => onDirectionChange('yaml-to-json')}
              className={`px-4 py-2 text-sm transition-all ${
                direction === 'yaml-to-json'
                  ? 'bg-primary-500 text-white'
                  : 'bg-dark-50 dark:bg-dark-900 text-dark-600 dark:text-dark-300 hover:bg-primary-100 dark:hover:bg-primary-900/30'
              }`}
            >
              YAML → JSON
            </button>
            <button
              onClick={() => onDirectionChange('json-to-yaml')}
              className={`px-4 py-2 text-sm transition-all ${
                direction === 'json-to-yaml'
                  ? 'bg-primary-500 text-white'
                  : 'bg-dark-50 dark:bg-dark-900 text-dark-600 dark:text-dark-300 hover:bg-primary-100 dark:hover:bg-primary-900/30'
              }`}
            >
              JSON → YAML
            </button>
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <button onClick={onLoadSample}
            className="px-3 py-2 text-xs rounded-lg bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors">
            示例
          </button>
          <button onClick={onFormat} disabled={!hasInput}
            className="px-3 py-2 text-xs rounded-lg bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors disabled:opacity-50">
            格式化
          </button>
          {hasInput && (
            <button onClick={onClear}
              className="px-3 py-2 text-xs rounded-lg bg-dark-100 dark:bg-dark-800 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
              清空
            </button>
          )}
        </div>
      </div>
    </div>
  );
}