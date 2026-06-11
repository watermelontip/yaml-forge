import { useState, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { Toolbar } from './components/Toolbar';
import { CodeEditor } from './components/CodeEditor';
import { convert } from './lib/converter';
import type { ConversionDirection } from './lib/converter';
import { sampleYaml, sampleJson } from './lib/sampleData';

function App() {
  const [input, setInput] = useState('');
  const [direction, setDirection] = useState<ConversionDirection>('yaml-to-json');
  const [error, setError] = useState<string | null>(null);

  const output = useMemo(() => {
    if (!input.trim()) {
      setError(null);
      return '';
    }

    try {
      const result = convert(input, direction);
      setError(null);
      return result;
    } catch (e) {
      setError(e instanceof Error ? e.message : '转换失败');
      return '';
    }
  }, [input, direction]);

  const handleLoadSample = useCallback(() => {
    if (direction === 'yaml-to-json') {
      setInput(sampleYaml);
    } else {
      setInput(sampleJson);
    }
  }, [direction]);

  const handleFormat = useCallback(() => {
    if (!input.trim()) return;

    try {
      if (direction === 'yaml-to-json') {
        const parsed = JSON.parse(input);
        setInput(JSON.stringify(parsed, null, 2));
      } else {
        // For YAML, just re-convert
        const result = convert(input, direction);
        setInput(result);
      }
    } catch {
      // Ignore format errors
    }
  }, [input, direction]);

  const handleClear = useCallback(() => {
    setInput('');
    setError(null);
  }, []);

  const inputLabel = direction === 'yaml-to-json' ? 'YAML 输入' : 'JSON 输入';
  const outputLabel = direction === 'yaml-to-json' ? 'JSON 输出' : 'YAML 输出';
  const inputPlaceholder = direction === 'yaml-to-json' ? '在此粘贴或输入 YAML...' : '在此粘贴或输入 JSON...';

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Hero section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent mb-3">
            YAML ↔ JSON 转换
          </h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">
            双向转换 YAML 和 JSON，实时预览，支持格式化
          </p>
        </div>

        {/* Toolbar */}
        <div className="mb-6">
          <Toolbar
            direction={direction}
            onDirectionChange={setDirection}
            onLoadSample={handleLoadSample}
            onFormat={handleFormat}
            onClear={handleClear}
            hasInput={!!input.trim()}
          />
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <CodeEditor
            value={input}
            onChange={setInput}
            label={inputLabel}
            placeholder={inputPlaceholder}
            error={error}
          />
          <CodeEditor
            value={output}
            onChange={() => {}}
            label={outputLabel}
            placeholder="转换结果将在此显示..."
            readOnly
          />
        </div>

        {/* Features */}
        <div className="glass-card p-4 sm:p-6 mb-8 animate-fade-in">
          <h2 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-4">
            功能特点
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                <span className="text-primary-600 dark:text-primary-400">🔄</span>
              </div>
              <p className="text-xs font-medium text-dark-700 dark:text-dark-300">双向转换</p>
              <p className="text-[10px] text-dark-500 dark:text-dark-400">YAML ↔ JSON</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center">
                <span className="text-accent-600 dark:text-accent-400">⚡</span>
              </div>
              <p className="text-xs font-medium text-dark-700 dark:text-dark-300">实时预览</p>
              <p className="text-[10px] text-dark-500 dark:text-dark-400">输入即转换</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <span className="text-green-600 dark:text-green-400">📝</span>
              </div>
              <p className="text-xs font-medium text-dark-700 dark:text-dark-300">语法高亮</p>
              <p className="text-[10px] text-dark-500 dark:text-dark-400">代码高亮</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                <span className="text-orange-600 dark:text-orange-400">✨</span>
              </div>
              <p className="text-xs font-medium text-dark-700 dark:text-dark-300">格式化</p>
              <p className="text-[10px] text-dark-500 dark:text-dark-400">自动美化</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-dark-200 dark:border-dark-800">
          <p className="text-xs text-dark-400 dark:text-dark-500">
            YamlForge — YAML/JSON 转换工具 · 数据在浏览器本地处理 ·{' '}
            <a href="https://github.com/watermelontip/yaml-forge" target="_blank" rel="noopener noreferrer"
              className="text-primary-500 hover:text-primary-400 transition-colors">
              GitHub
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;