import { useMemo, memo } from 'react';

function getBarClass(index, stepData) {
  const { highlighted = [], swapped = [], sorted = [], pivot = [] } = stepData;
  if (sorted.includes(index)) return 'bar-sorted';
  if (swapped.includes(index)) return 'bar-swapping';
  if (pivot?.includes(index)) return 'bar-pivot';
  if (highlighted.includes(index)) return 'bar-comparing';
  return 'bar-default';
}

const BarChart = memo(function BarChart({ stepData }) {
  const { array } = stepData;
  const maxVal = useMemo(() => Math.max(...array, 1), [array]);

  const barWidth = useMemo(() => {
    const n = array.length;
    if (n <= 6) return 52;
    if (n <= 8) return 44;
    if (n <= 12) return 34;
    if (n <= 16) return 28;
    return 22;
  }, [array.length]);

  const gap = array.length <= 8 ? 8 : array.length <= 14 ? 5 : 3;

  return (
    <div style={{ padding: '8px 0 0' }}>
      <div
        role="img"
        aria-label={`Bar chart of ${array.length} elements`}
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap,
          height: 240,
          paddingBottom: 28,
          position: 'relative',
          transform: 'rotateX(4deg)',
          transformStyle: 'preserve-3d',
          perspective: '800px',
        }}
      >
        {array.map((val, i) => {
          const barClass = getBarClass(i, stepData);
          const heightPct = Math.max((val / maxVal) * 100, 5);
          const heightPx = heightPct * 2;
          const isActive = stepData.highlighted?.includes(i) || stepData.swapped?.includes(i);

          return (
            <div
              key={i}
              style={{
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', gap: 4, position: 'relative',
              }}
            >
              {/* Value */}
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: Math.max(10, 13 - array.length * 0.2),
                color: isActive ? 'var(--text-0)' : 'var(--text-2)',
                fontWeight: 600, lineHeight: 1,
                transition: 'color 0.2s',
              }}>
                {val}
              </span>

              {/* 3D Bar */}
              <div
                className={`${barClass} bar-transition bar-3d`}
                style={{
                  width: barWidth,
                  height: `${heightPx}px`,
                  minHeight: 8,
                }}
                aria-label={`Element ${val}`}
              />

              {/* Index */}
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 10,
                color: 'var(--text-3)', position: 'absolute', bottom: -20,
              }}>
                {i}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
});

export default BarChart;
