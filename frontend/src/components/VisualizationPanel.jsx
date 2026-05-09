import BarChart from './BarChart';
import SearchCells from './SearchCells';

export default function VisualizationPanel({ stepData, hasStarted }) {
  if (!hasStarted) {
    return (
      <div
        className="card"
        style={{
          minHeight: 280, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          gap: 16, padding: 40, textAlign: 'center',
        }}
        aria-label="Visualization panel — idle"
        aria-live="polite"
      >
        <svg width="48" height="48" viewBox="0 0 100 100" fill="none" style={{ opacity: 0.4 }}>
          <rect x="10" y="55" width="12" height="35" rx="2" fill="var(--text-3)"/>
          <rect x="28" y="35" width="12" height="55" rx="2" fill="var(--text-3)"/>
          <rect x="46" y="15" width="12" height="75" rx="2" fill="var(--text-3)"/>
          <rect x="64" y="25" width="12" height="65" rx="2" fill="var(--text-3)"/>
          <rect x="82" y="45" width="12" height="45" rx="2" fill="var(--text-3)"/>
        </svg>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-0)' }}>
          Ready to Visualize
        </h2>
        <p style={{ color: 'var(--text-3)', fontSize: 14, maxWidth: 360, lineHeight: 1.6 }}>
          Select an algorithm, enter your array, and click <strong style={{ color: 'var(--accent)' }}>Visualize</strong> to watch it step by step.
        </p>
        <div style={{ display: 'flex', gap: 16, marginTop: 4 }}>
          {[
            { color: 'var(--warning)', label: 'Comparing' },
            { color: 'var(--danger)', label: 'Swapping' },
            { color: 'var(--success)', label: 'Sorted' },
            { color: 'var(--bg-3)', label: 'Default' },
          ].map(({ color, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: color }} />
              <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!stepData) return null;

  return (
    <div
      className="card"
      style={{ padding: '20px', minHeight: 280 }}
      aria-label="Visualization panel"
      aria-live="polite"
      aria-atomic="true"
    >
      {stepData.isSearch
        ? <SearchCells stepData={stepData} />
        : <BarChart stepData={stepData} />
      }
    </div>
  );
}
