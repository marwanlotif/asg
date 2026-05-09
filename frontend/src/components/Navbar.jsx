import { sortingAlgorithms, searchingAlgorithms, algorithmList } from '../data/algorithmsMetadata';

const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
);

const MoonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

export default function Navbar({ selectedAlgo, onSelectAlgo, isDark, onToggleTheme }) {
  return (
    <nav
      role="navigation"
      aria-label="Main navigation"
      style={{
        background: 'var(--bg-1)',
        borderBottom: '1px solid var(--border)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      <div style={{
        maxWidth: 1360, margin: '0 auto', padding: '0 24px',
        display: 'flex', alignItems: 'center', height: 56, gap: 16,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 6,
            background: 'var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, fontWeight: 700, color: '#fff',
            fontFamily: 'var(--font-mono)',
          }}>
            Σ
          </div>
          <span style={{
            fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 16,
            color: 'var(--text-0)', letterSpacing: '-0.3px',
          }}>
            DSA Visualizer
          </span>
        </div>

        {/* Desktop nav */}
        <div
          role="menubar"
          aria-label="Algorithm selector"
          style={{ display: 'flex', gap: 2, flex: 1, alignItems: 'center' }}
          className="hidden-mobile"
        >
          <span style={{
            fontSize: 11, fontWeight: 600, color: 'var(--text-3)',
            textTransform: 'uppercase', letterSpacing: '1px', marginRight: 6,
          }}>Sort</span>
          {sortingAlgorithms.map(algo => (
            <NavBtn key={algo.id} algo={algo} selected={selectedAlgo} onClick={onSelectAlgo} />
          ))}

          <div style={{ width: 1, height: 20, background: 'var(--border)', margin: '0 8px' }} />

          <span style={{
            fontSize: 11, fontWeight: 600, color: 'var(--text-3)',
            textTransform: 'uppercase', letterSpacing: '1px', marginRight: 6,
          }}>Search</span>
          {searchingAlgorithms.map(algo => (
            <NavBtn key={algo.id} algo={algo} selected={selectedAlgo} onClick={onSelectAlgo} />
          ))}
        </div>

        {/* Mobile dropdown */}
        <div style={{ flex: 1 }} className="show-mobile">
          <select
            value={selectedAlgo?.id || ''}
            onChange={e => {
              const a = algorithmList.find(x => x.id === e.target.value);
              if (a) onSelectAlgo(a);
            }}
            aria-label="Select algorithm"
            style={{
              width: '100%', padding: '6px 10px', borderRadius: 6,
              border: '1px solid var(--border)', background: 'var(--bg-2)',
              color: 'var(--text-1)', fontFamily: 'var(--font-sans)',
              fontWeight: 500, fontSize: 13, cursor: 'pointer',
            }}
          >
            <optgroup label="Sorting">
              {sortingAlgorithms.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
            </optgroup>
            <optgroup label="Searching">
              {searchingAlgorithms.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
            </optgroup>
          </select>
        </div>

        {/* Theme toggle */}
        <button
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: 34, height: 34, borderRadius: 6,
            border: '1px solid var(--border)',
            background: 'var(--bg-2)', color: 'var(--text-2)',
            cursor: 'pointer', transition: 'all 0.15s', flexShrink: 0,
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--text-3)'; e.currentTarget.style.color = 'var(--text-1)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-2)'; }}
        >
          {isDark ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </nav>
  );
}

function NavBtn({ algo, selected, onClick }) {
  const isActive = selected?.id === algo.id;
  return (
    <button
      role="menuitem"
      aria-current={isActive ? 'page' : undefined}
      onClick={() => onClick(algo)}
      style={{
        padding: '4px 10px', borderRadius: 6, fontSize: 13, fontWeight: 500,
        fontFamily: 'var(--font-sans)', cursor: 'pointer', whiteSpace: 'nowrap',
        border: '1px solid', transition: 'all 0.15s',
        borderColor: isActive ? 'var(--accent)' : 'transparent',
        background: isActive ? 'var(--accent-subtle)' : 'transparent',
        color: isActive ? 'var(--accent)' : 'var(--text-2)',
      }}
      onMouseEnter={e => { if (!isActive) { e.currentTarget.style.color = 'var(--text-1)'; e.currentTarget.style.background = 'var(--bg-2)'; }}}
      onMouseLeave={e => { if (!isActive) { e.currentTarget.style.color = 'var(--text-2)'; e.currentTarget.style.background = 'transparent'; }}}
    >
      {algo.name}
    </button>
  );
}
