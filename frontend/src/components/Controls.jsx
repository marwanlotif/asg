import { memo } from 'react';

const PlayIcon = ({ isPlaying }) => isPlaying
  ? <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>
  : <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>;

const PrevIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15,18 9,12 15,6"/></svg>
);
const NextIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9,18 15,12 9,6"/></svg>
);
const ResetIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="1,4 1,10 7,10"/><path d="M3.51 15a9 9 0 1 0 .49-3.42"/></svg>
);

const SPEED_OPTIONS = [0.5, 1, 1.5, 2];

const Controls = memo(function Controls({
  isPlaying, isFirstStep, isLastStep, currentStep, totalSteps,
  speed, setSpeed, onPrev, onNext, onReset, onTogglePlay, hasStarted,
}) {
  if (!hasStarted) return null;

  const progress = totalSteps > 1 ? (currentStep / (totalSteps - 1)) * 100 : 0;

  return (
    <section aria-label="Controls" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Progress */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 12, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>
            Step <strong style={{ color: 'var(--text-1)' }}>{currentStep + 1}</strong> / {totalSteps}
          </span>
          <span style={{ fontSize: 12, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>
            {Math.round(progress)}%
          </span>
        </div>
        <div role="progressbar" aria-valuenow={currentStep + 1} aria-valuemin={1} aria-valuemax={totalSteps}
          style={{ height: 4, borderRadius: 2, background: 'var(--bg-3)', overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${progress}%`, borderRadius: 2,
            background: 'var(--accent)', transition: 'width 0.25s ease',
          }} />
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
        <button onClick={onReset} className="ctrl-btn ctrl-btn-danger" disabled={isFirstStep && !isPlaying}><ResetIcon /> Reset</button>
        <button onClick={onPrev} disabled={isFirstStep} className="ctrl-btn ctrl-btn-secondary"><PrevIcon /> Prev</button>
        <button onClick={onTogglePlay} className="ctrl-btn ctrl-btn-primary" style={{ minWidth: 110, justifyContent: 'center' }}>
          <PlayIcon isPlaying={isPlaying} /> {isPlaying ? 'Pause' : 'Auto Play'}
        </button>
        <button onClick={onNext} disabled={isLastStep} className="ctrl-btn ctrl-btn-secondary">Next <NextIcon /></button>

        {/* Speed */}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>Speed</span>
          <div style={{ display: 'flex', gap: 3 }}>
            {SPEED_OPTIONS.map(s => (
              <button key={s} onClick={() => setSpeed(s)} aria-pressed={speed === s}
                style={{
                  padding: '3px 8px', borderRadius: 4, cursor: 'pointer',
                  border: '1px solid', transition: 'all 0.15s',
                  borderColor: speed === s ? 'var(--accent)' : 'var(--border)',
                  background: speed === s ? 'var(--accent-subtle)' : 'var(--bg-2)',
                  color: speed === s ? 'var(--accent)' : 'var(--text-3)',
                  fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600,
                }}>
                {s}x
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

export default Controls;
