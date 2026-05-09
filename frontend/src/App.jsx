import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AlgorithmPage from './pages/AlgorithmPage';
import { algorithmsMetadata } from './data/algorithmsMetadata';

const DEFAULT_ALGO = algorithmsMetadata['bubble-sort'];

function App() {
  const [selectedAlgo, setSelectedAlgo] = useState(DEFAULT_ALGO);

  // Theme: persist to localStorage
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('dsa-theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('light', !isDark);
    localStorage.setItem('dsa-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <>
      <a
        href="#main-content"
        style={{
          position: 'absolute', left: -9999, top: 'auto', width: 1, height: 1, overflow: 'hidden',
        }}
        onFocus={e => { e.currentTarget.style.left = '16px'; e.currentTarget.style.width = 'auto'; e.currentTarget.style.height = 'auto'; }}
        onBlur={e => { e.currentTarget.style.left = '-9999px'; e.currentTarget.style.width = '1px'; e.currentTarget.style.height = '1px'; }}
      >
        Skip to main content
      </a>

      <Navbar
        selectedAlgo={selectedAlgo}
        onSelectAlgo={setSelectedAlgo}
        isDark={isDark}
        onToggleTheme={() => setIsDark(d => !d)}
      />

      <AlgorithmPage
        key={selectedAlgo.id}
        algo={selectedAlgo}
        isDark={isDark}
      />

      <Footer />
    </>
  );
}

export default App;
