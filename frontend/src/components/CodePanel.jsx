import { useState, useCallback, memo } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';

const CopyIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
  </svg>
);
const CheckIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const CodePanel = memo(function CodePanel({ algo, activeCodeLine, isDark }) {
  const [activeTab, setActiveTab] = useState('pseudo');
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    if (!algo?.cppCode) return;
    try {
      await navigator.clipboard.writeText(algo.cppCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* noop */ }
  }, [algo]);

  if (!algo) {
    return (
      <div className="card" style={{ padding: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 200 }}>
        <p style={{ color: 'var(--text-3)', fontSize: 13 }}>Select an algorithm to view code.</p>
      </div>
    );
  }

  const syntaxStyle = isDark ? oneDark : oneLight;
  const targetLine = algo.codeLineMap?.[activeCodeLine] ?? -1;

  return (
    <section aria-label="Code panel" className="card" style={{ overflow: 'hidden' }}>
      {/* Tab bar */}
      <div style={{
        display: 'flex', alignItems: 'center', padding: '0 12px',
        borderBottom: '1px solid var(--border)', background: 'var(--bg-inset)', gap: 2,
      }}>
        <button className={`tab-btn ${activeTab === 'pseudo' ? 'active' : ''}`} onClick={() => setActiveTab('pseudo')} role="tab" aria-selected={activeTab === 'pseudo'}>
          Pseudocode
        </button>
        <button className={`tab-btn ${activeTab === 'cpp' ? 'active' : ''}`} onClick={() => setActiveTab('cpp')} role="tab" aria-selected={activeTab === 'cpp'}>
          C++
        </button>
        {activeTab === 'cpp' && (
          <button onClick={handleCopy} className="ctrl-btn ctrl-btn-secondary"
            style={{ marginLeft: 'auto', padding: '4px 10px', fontSize: 11, gap: 4, borderRadius: 4 }}>
            {copied ? <><CheckIcon /> Copied</> : <><CopyIcon /> Copy</>}
          </button>
        )}
      </div>

      {/* Content */}
      <div style={{ maxHeight: 280, overflowY: 'auto' }}>
        {activeTab === 'pseudo' ? (
          <pre style={{
            padding: 16, fontFamily: 'var(--font-mono)', fontSize: 12,
            lineHeight: 1.8, color: 'var(--text-2)', whiteSpace: 'pre-wrap', margin: 0,
          }}>
            {algo.pseudocode}
          </pre>
        ) : (
          <SyntaxHighlighter
            language="cpp" style={syntaxStyle} showLineNumbers wrapLines
            customStyle={{ margin: 0, borderRadius: 0, fontSize: 12, lineHeight: 1.7, background: 'transparent', padding: 16 }}
            lineProps={(lineNumber) => ({
              style: lineNumber - 1 === targetLine
                ? { background: 'var(--accent-subtle)', borderLeft: '3px solid var(--accent)', marginLeft: -16, paddingLeft: 13, display: 'block' }
                : { display: 'block' },
            })}
          >
            {algo.cppCode}
          </SyntaxHighlighter>
        )}
      </div>
    </section>
  );
});

export default CodePanel;
