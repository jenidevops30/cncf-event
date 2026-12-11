import { useState } from 'react';
import { Highlight, themes } from 'prism-react-renderer';
import { Check, Copy, Terminal } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  highlightLines?: number[];
  compact?: boolean;
}

export function CodeBlock({
  code,
  language = 'dockerfile',
  filename,
  highlightLines = [],
  compact = false,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in some contexts
    }
  };

  return (
    <div className="glass-panel overflow-hidden rounded-xl border border-slate-700/60 bg-[#080f24]/90">
      {filename && (
        <div className="flex items-center justify-between border-b border-slate-800/90 bg-slate-900/70 px-4 py-2.5">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-300 font-mono">
              <Terminal className="h-3.5 w-3.5 text-[#2496ED]" />
              <span>{filename}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-md border border-slate-700/70 bg-slate-800/70 px-2.5 py-1 text-xs text-slate-300 transition hover:border-[#2496ED]/60 hover:text-white"
            title="Copy code"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      )}

      <Highlight theme={themes.nightOwl} code={code.trim()} language={language}>
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className={`${className} overflow-x-auto ${
              compact ? 'p-3.5 text-sm leading-6' : 'p-5 text-[15px] leading-7'
            } font-mono`}
            style={{ ...style, background: 'transparent', margin: 0 }}
          >
            {tokens.map((line, i) => {
              const lineNumber = i + 1;
              const isHighlighted = highlightLines.includes(lineNumber);
              return (
                <div
                  key={i}
                  {...getLineProps({ line })}
                  className={`flex items-start rounded px-2 transition-colors ${
                    isHighlighted
                      ? 'bg-[#2496ED]/20 border-l-2 border-[#2496ED]'
                      : 'border-l-2 border-transparent'
                  }`}
                >
                  <span className="mr-4 w-5 shrink-0 select-none text-right text-xs text-slate-500 leading-7">
                    {lineNumber}
                  </span>
                  <span className="flex-1">
                    {line.map((token, key) => (
                      <span key={key} {...getTokenProps({ token })} />
                    ))}
                  </span>
                </div>
              );
            })}
          </pre>
        )}
      </Highlight>
    </div>
  );
}
