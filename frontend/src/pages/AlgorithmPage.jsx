import AlgorithmInfoCard from '../components/AlgorithmInfoCard';
import ArrayInput from '../components/ArrayInput';
import VisualizationPanel from '../components/VisualizationPanel';
import Controls from '../components/Controls';
import CodePanel from '../components/CodePanel';
import StepExplanation from '../components/StepExplanation';
import { useVisualizer } from '../hooks/useVisualizer';

export default function AlgorithmPage({ algo, isDark }) {
  const {
    currentStepData, currentStep, totalSteps,
    isFirstStep, isLastStep, isPlaying,
    speed, setSpeed, hasStarted,
    visualize, nextStep, prevStep, reset, togglePlay,
  } = useVisualizer();

  const handleVisualize = (array, target) => {
    if (algo) visualize(algo.id, array, target);
  };

  const activeCodeLine = currentStepData?.codeLine ?? -1;

  return (
    <main
      id="main-content"
      style={{
        maxWidth: 1360, margin: '0 auto',
        padding: '24px 24px 48px',
        display: 'grid',
        gridTemplateColumns: '280px 1fr',
        gap: 16,
      }}
    >
      {/* Sidebar */}
      <aside style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <AlgorithmInfoCard algo={algo} />
        <div className="card" style={{ padding: 16 }}>
          <ArrayInput algo={algo} onVisualize={handleVisualize} />
        </div>
      </aside>

      {/* Main */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0 }}>
        <VisualizationPanel stepData={currentStepData} hasStarted={hasStarted} />

        <div className="card" style={{ padding: 14 }}>
          <Controls
            isPlaying={isPlaying} isFirstStep={isFirstStep} isLastStep={isLastStep}
            currentStep={currentStep} totalSteps={totalSteps}
            speed={speed} setSpeed={setSpeed}
            onPrev={prevStep} onNext={nextStep} onReset={reset} onTogglePlay={togglePlay}
            hasStarted={hasStarted}
          />
          {!hasStarted && (
            <p style={{ color: 'var(--text-3)', fontSize: 13, textAlign: 'center', padding: '10px 0 2px' }}>
              Enter an array and click <strong style={{ color: 'var(--accent)' }}>Visualize</strong> to begin.
            </p>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <CodePanel algo={algo} activeCodeLine={activeCodeLine} isDark={isDark} />
          <StepExplanation stepData={currentStepData} hasStarted={hasStarted} />
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { main { grid-template-columns: 1fr !important; } }
        @media (max-width: 640px) { main > div > div:last-child { grid-template-columns: 1fr !important; } }
      `}</style>
    </main>
  );
}
