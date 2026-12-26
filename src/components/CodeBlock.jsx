import { useMemo, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import { Check, Copy } from 'lucide-react';

// Register a clean, lightweight pseudocode grammar with Prism
if (!Prism.languages.pseudocode) {
  Prism.languages.pseudocode = {
    comment: /\/\/.*|#.*|\/\*[\s\S]*?\*\//,
    string: {
      pattern: /"(?:\\.|[^\\"\r\n])*"|'(?:\\.|[^\\'\r\n])*'/,
      greedy: true,
    },
    'pseudo-keyword':
      /\b(?:FUNCTION|ALGORITHM|PROCEDURE|CLASS|STRUCT|IF|ELSE\s+IF|ELSE|ELIF|THEN|END\s+IF|WHILE|FOR|EACH|IN|DO|UNTIL|REPEAT|RETURN|BREAK|CONTINUE|SWAP|CREATE|NEW|DELETE|SET|PRINT|OUTPUT|INPUT|NOT|AND|OR|TO|DOWNTO|STEP|BY|EMPTY|APPEND|PUSH|POP|ENQUEUE|DEQUEUE|INSERT|REMOVE|MIN|MAX|LENGTH|SIZE|FLOOR|CEIL|INFINITY|INF)\b/,
    boolean: /\b(?:TRUE|FALSE|NULL|NONE|NIL)\b/,
    function: /\b[A-Za-z_][A-Za-z0-9_]*(?=\s*\()/,
    number: /\b-?(?:\d+\.?\d*|\.\d+)\b/,
    operator: /<=|>=|!=|==|<-|->|→|\+|-|\*|\/|%|=|<|>|\^|&|\|/,
    punctuation: /[(){}[\],.:;]/,
  };
}

export default function CodeBlock({
  label,
  code = '',
  language = 'cpp',
  accent = 'teal',
}) {
  const [copied, setCopied] = useState(false);

  const normalizedCode = useMemo(() => code.replace(/\r\n/g, '\n').trimEnd(), [code]);

  const highlightedLines = useMemo(() => {
    const grammar =
      language === 'pseudocode'
        ? Prism.languages.pseudocode
        : Prism.languages.cpp || Prism.languages.c;

    const lines = normalizedCode.split('\n');
    // Highlight whole block so multi-line comments/strings work cleanly, then split lines
    const html = Prism.highlight(normalizedCode, grammar, language);
    const splitHtml = html.split('\n');
    // Ensure line count parity
    if (splitHtml.length === lines.length) {
      return splitHtml;
    }
    return lines.map((line) => Prism.highlight(line, grammar, language));
  }, [normalizedCode, language]);

  const fallbackCopy = (text) => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    } finally {
      document.body.removeChild(textarea);
    }
    return ok;
  };

  const handleCopy = async () => {
    const markCopied = () => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    };

    // Prefer modern Clipboard API when available
    let succeeded = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(normalizedCode);
        succeeded = true;
      } catch {
        succeeded = false;
      }
    }

    if (!succeeded) {
      succeeded = fallbackCopy(normalizedCode);
    }

    if (succeeded) {
      markCopied();
    }
  };

  const titleBarClass =
    accent === 'orange' ? 'retro-titlebar-orange' : 'retro-titlebar-teal';

  return (
    <div className="retro-window overflow-hidden">
      <div className={`retro-titlebar ${titleBarClass}`}>
        <div className="flex items-center gap-2 min-w-0">
          <span className="truncate font-mono">{label}</span>
          <span className="hidden sm:inline-block text-[10px] px-1.5 py-0.5 border border-[#3b2d26] bg-[#fbf4e9]/85 rounded-[2px] text-[#3b2d26] font-mono">
            {language === 'pseudocode' ? 'PSEUDO' : 'C++17'}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono font-semibold bg-[#fbf4e9] text-[#3b2d26] border border-[#3b2d26] rounded-[2px] shadow-[1.5px_1.5px_0_#3b2d26] hover:bg-[#e9c25b] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-colors cursor-pointer shrink-0"
          aria-label={`Copy ${label}`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#216d3c]" strokeWidth={2.5} />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" strokeWidth={2.2} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="code-surface overflow-x-auto">
        <pre className="m-0 py-4 px-4 min-w-max">
          <code>
            {highlightedLines.map((lineHtml, index) => (
              <div key={index} className="leading-[1.65] whitespace-pre">
                <span className="code-line-num" aria-hidden="true">
                  {index + 1}
                </span>
                <span
                  dangerouslySetInnerHTML={{
                    __html: lineHtml || ' ',
                  }}
                />
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
