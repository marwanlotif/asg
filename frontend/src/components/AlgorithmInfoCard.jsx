import { memo, useRef, useCallback } from 'react';

const COMPLEXITY_COLORS = {
  'O(1)': 'var(--success)',
  'O(log n)': 'var(--success)',
  'O(n)': 'var(--warning)',
  'O(n log n)': 'var(--warning)',
  'O(n²)': 'var(--danger)',
};

function Badge({ label, color }) {
  return (
    <code style={{
      fontSize: 11, fontWeight: 600,
      fontFamily: 'var(--font-mono)',
      color, padding: '2px 6px', borderRadius: 4,
      background: 'var(--bg-2)',
    }}>{label}</code>
  );
}

function Row({ label, value }) {
  const color = COMPLEXITY_COLORS[value] || 'var(--text-2)';
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '6px 0', borderBottom: '1px solid var(--border-subtle)',
    }}>
      <span style={{ fontSize: 12, color: 'var(--text-3)', fontWeight: 500 }}>{label}</span>
      <Badge label={value} color={color} />
    </div>
  );
}

const AlgorithmInfoCard = memo(function AlgorithmInfoCard({ algo }) {
  if (!algo) {
    return (
      <aside className="card" style={{ padding: 20, textAlign: 'center', minHeight: 180, display: 'flex', alignItems: 'center', justifyContent: 'center' }} aria-label="Algorithm info">
        <p style={{ color: 'var(--text-3)', fontSize: 13 }}>Select an algorithm to see its details.</p>
      </aside>
    );
  }

  const isSearch = algo.category === 'Searching';

  return (
    <aside className="card animate-fade-in" style={{ padding: 20 }} aria-label={`${algo.name} info`}>
      {/* Header */}
      <div style={{ marginBottom: 14 }}>
        <span style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase',
          color: isSearch ? 'var(--purple)' : 'var(--accent)',
          fontFamily: 'var(--font-mono)',
        }}>
          {algo.category}
        </span>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-0)', lineHeight: 1.3, margin: '6px 0 8px' }}>
          {algo.name}
        </h2>
        <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6 }}>{algo.description}</p>
      </div>

      {/* Complexity */}
      <div style={{ marginBottom: 14 }}>
        <h3 style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-3)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 6 }}>Complexity</h3>
        <Row label="Best" value={algo.timeComplexity.best} />
        <Row label="Average" value={algo.timeComplexity.average} />
        <Row label="Worst" value={algo.timeComplexity.worst} />
        <Row label="Space" value={algo.spaceComplexity} />
      </div>

      {algo.stable !== null && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid var(--border-subtle)', marginBottom: 14 }}>
          <span style={{ fontSize: 12, color: 'var(--text-3)', fontWeight: 500 }}>Stable</span>
          <Badge label={algo.stable ? 'Yes' : 'No'} color={algo.stable ? 'var(--success)' : 'var(--danger)'} />
        </div>
      )}

      {/* Use case */}
      <div style={{ marginBottom: 14 }}>
        <h3 style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-3)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 4 }}>Use Case</h3>
        <p style={{ fontSize: 12, color: 'var(--text-2)', lineHeight: 1.6 }}>{algo.bestUseCase}</p>
      </div>

      {/* Legend */}
      <div style={{ paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
        <h3 style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-3)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 6 }}>Legend</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {[
            { color: 'var(--warning)', label: 'Comparing' },
            { color: 'var(--danger)', label: isSearch ? 'Eliminated' : 'Swapping' },
            { color: 'var(--success)', label: isSearch ? 'Found' : 'Sorted' },
            ...(!isSearch ? [{ color: 'var(--purple)', label: 'Pivot' }] : []),
            { color: 'var(--bg-3)', label: 'Unvisited' },
          ].map(({ color, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: color, flexShrink: 0 }} />
              <span style={{ fontSize: 12, color: 'var(--text-2)' }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
});

export default AlgorithmInfoCard;
