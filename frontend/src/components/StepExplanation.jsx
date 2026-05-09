import { memo } from 'react';

const StepExplanation = memo(function StepExplanation({ stepData, hasStarted }) {
  if (!hasStarted) {
    return (
      <div className="card" style={{ padding: 20, minHeight: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--text-3)', fontSize: 13, textAlign: 'center' }}>
          Step explanations appear here as you navigate.
        </p>
      </div>
    );
  }

  if (!stepData) return null;

  const explanation = stepData.explanation || '';
  const isSuccess = explanation.startsWith('✅') || explanation.startsWith('🎉');
  const isWarning = explanation.startsWith('⚠️');
  const isError = explanation.startsWith('❌');

  const accentColor = isSuccess ? 'var(--success)' : isWarning ? 'var(--warning)' : isError ? 'var(--danger)' : 'var(--accent)';

  return (
    <section
      aria-label="Step explanation"
      aria-live="polite"
      aria-atomic="true"
      className="card animate-fade-in"
      style={{
        padding: 16,
        borderLeft: `3px solid ${accentColor}`,
        minHeight: 90,
      }}
    >
      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        <div style={{
          width: 6, height: 6, borderRadius: '50%',
          background: accentColor, marginTop: 7, flexShrink: 0,
        }} />
        <p style={{
          fontSize: 13, lineHeight: 1.7, color: 'var(--text-1)', margin: 0,
        }}>
          {explanation}
        </p>
      </div>
    </section>
  );
});

export default StepExplanation;
