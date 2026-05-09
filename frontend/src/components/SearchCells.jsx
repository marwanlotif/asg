import { memo } from 'react';

function getCellClass(index, stepData) {
  const { highlighted = [], found = [], eliminated = [] } = stepData;
  if (found.includes(index)) return 'cell-found';
  if (highlighted.includes(index)) return 'cell-comparing';
  if (eliminated.includes(index)) return 'cell-eliminated';
  return 'cell-default';
}

const SearchCells = memo(function SearchCells({ stepData }) {
  const { array } = stepData;
  const cellSize = array.length <= 10 ? 60 : array.length <= 15 ? 50 : 42;

  return (
    <div
      role="img"
      aria-label={`Search array of ${array.length} elements`}
      style={{
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: 20, minHeight: 240, padding: '16px 0',
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 6 }}>
        {array.map((val, i) => {
          const cellClass = getCellClass(i, stepData);
          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div
                className={cellClass}
                style={{
                  width: cellSize, height: cellSize, borderRadius: 8,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-mono)', fontWeight: 600,
                  fontSize: cellSize > 50 ? 18 : 14,
                  transition: 'all 0.25s ease',
                }}
                aria-label={`Index ${i}: value ${val}`}
              >
                {val}
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-3)' }}>
                [{i}]
              </span>
            </div>
          );
        })}
      </div>

      {stepData.searchRange && (
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '4px 12px', borderRadius: 6,
          background: 'var(--bg-2)', border: '1px solid var(--border)',
          fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-2)',
        }}>
          Range: [{stepData.searchRange[0]} … {stepData.searchRange[1]}]
        </div>
      )}
    </div>
  );
});

export default SearchCells;
