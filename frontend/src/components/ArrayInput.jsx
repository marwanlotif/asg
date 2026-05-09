import { useState, useCallback } from 'react';

const MAX_ELEMENTS = 20;

function generateRandom(count = 12) {
  const arr = [];
  const used = new Set();
  while (arr.length < count) {
    const n = Math.floor(Math.random() * 90) + 5;
    if (!used.has(n)) { used.add(n); arr.push(n); }
  }
  return arr;
}

export default function ArrayInput({ algo, onVisualize }) {
  const [inputValue, setInputValue] = useState('');
  const [targetValue, setTargetValue] = useState('');
  const [error, setError] = useState('');
  const [targetError, setTargetError] = useState('');

  const isSearch = algo?.category === 'Searching';

  const handleRandom = useCallback(() => {
    const arr = generateRandom(12);
    setInputValue(arr.join(', '));
    setError('');
  }, []);

  const validate = () => {
    setError('');
    setTargetError('');

    const raw = inputValue.trim();
    if (!raw) { setError('Please enter at least 2 elements.'); return null; }

    const parts = raw.split(',').map(s => s.trim()).filter(Boolean);
    const nums = parts.map(Number);

    if (parts.some((p, i) => isNaN(nums[i]) || p === '')) {
      setError('Please enter numbers only, separated by commas.');
      return null;
    }
    if (nums.length < 2) { setError('Please enter at least 2 elements.'); return null; }
    if (nums.length > MAX_ELEMENTS) { setError(`Maximum ${MAX_ELEMENTS} elements allowed.`); return null; }

    if (isSearch) {
      const t = targetValue.trim();
      if (t === '' || isNaN(Number(t))) { setTargetError('Please enter a valid number.'); return null; }
      return { array: nums, target: Number(t) };
    }

    if (nums.length === 1) { setError('Single element — already sorted!'); return null; }
    return { array: nums };
  };

  const handleVisualize = () => {
    const result = validate();
    if (!result || !algo) return;
    onVisualize(result.array, result.target);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleVisualize();
  };

  const inputStyle = (hasError) => ({
    width: '100%', height: 36, padding: '0 12px', borderRadius: 6,
    border: `1px solid ${hasError ? 'var(--danger)' : 'var(--border)'}`,
    background: 'var(--bg-0)', color: 'var(--text-1)',
    fontFamily: 'var(--font-mono)', fontSize: 13,
    outline: 'none', transition: 'border-color 0.15s',
  });

  return (
    <section aria-label="Array input" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {/* Array */}
      <div>
        <label htmlFor="array-input" style={{
          display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-3)',
          letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 4,
        }}>
          Array Elements
        </label>
        <div style={{ display: 'flex', gap: 6 }}>
          <input
            id="array-input" type="text" value={inputValue}
            onChange={e => { setInputValue(e.target.value); setError(''); }}
            onKeyDown={handleKeyDown}
            placeholder="e.g. 5, 3, 8, 1, 9"
            aria-invalid={!!error}
            style={{ ...inputStyle(error), flex: 1 }}
            onFocus={e => { e.currentTarget.style.borderColor = 'var(--accent)'; }}
            onBlur={e => { e.currentTarget.style.borderColor = error ? 'var(--danger)' : 'var(--border)'; }}
          />
          <button onClick={handleRandom} className="ctrl-btn ctrl-btn-secondary" style={{ flexShrink: 0, fontSize: 12 }}>
            🎲 Random
          </button>
        </div>
        {error && <p role="alert" style={{ fontSize: 11, color: 'var(--danger)', marginTop: 4 }}>⚠ {error}</p>}
        <p style={{ fontSize: 10, color: 'var(--text-3)', marginTop: 3 }}>
          Comma-separated · Max {MAX_ELEMENTS} elements
        </p>
      </div>

      {/* Target */}
      {isSearch && (
        <div>
          <label htmlFor="target-input" style={{
            display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-3)',
            letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 4,
          }}>
            Search Target
          </label>
          <input
            id="target-input" type="number" value={targetValue}
            onChange={e => { setTargetValue(e.target.value); setTargetError(''); }}
            onKeyDown={handleKeyDown}
            placeholder="Number to find…"
            aria-invalid={!!targetError}
            style={inputStyle(targetError)}
            onFocus={e => { e.currentTarget.style.borderColor = 'var(--purple)'; }}
            onBlur={e => { e.currentTarget.style.borderColor = targetError ? 'var(--danger)' : 'var(--border)'; }}
          />
          {targetError && <p role="alert" style={{ fontSize: 11, color: 'var(--danger)', marginTop: 4 }}>⚠ {targetError}</p>}
        </div>
      )}

      {/* Go */}
      <button
        onClick={handleVisualize} disabled={!algo}
        className="ctrl-btn ctrl-btn-primary"
        style={{ width: '100%', fontSize: 13, height: 40, justifyContent: 'center', gap: 6 }}
      >
        ▶ Visualize {algo?.name || ''}
      </button>
    </section>
  );
}
