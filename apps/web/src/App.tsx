import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { useThemeStore, useSettingsStore } from '@apiswift/store';
import { Navigation } from '@apiswift/ui';
import ApiTester from './pages/ApiTester';
import Landing from './pages/Landing';
import About from './pages/About';
import FAQ from './pages/FAQ';
import Settings from './pages/Settings';

function App() {
  const { isDark, toggleTheme } = useThemeStore();
  const { showNavigation } = useSettingsStore();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'API Tester', path: '/tester' },
    { name: 'About', path: '/about' },
    { name: 'FAQ', path: '/faq' },
  ];

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="min-h-screen flex flex-col bg-background text-text transition-colors duration-200">
        {showNavigation && (
          <Navigation 
            navItems={navItems} 
            isDark={isDark} 
            toggleTheme={toggleTheme} 
            githubUrl="https://github.com/lablnet/apiswift"
          />
        )}
        <main className="flex-1 overflow-hidden flex flex-col">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/tester" element={<ApiTester />} />
            <Route path="/about" element={<About />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
