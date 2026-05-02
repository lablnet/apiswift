import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useThemeStore } from '@apiswift/store';
import { Sun, Moon, ExternalLink, Menu, X } from 'lucide-react';
import ApiTester from './pages/ApiTester';
import Landing from './pages/Landing';
import About from './pages/About';
import FAQ from './pages/FAQ';
import Settings from './pages/Settings';

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { isDark, toggleTheme } = useThemeStore();
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'API Tester', path: '/tester' },
    { name: 'About', path: '/about' },
    { name: 'FAQ', path: '/faq' },
  ];

  return (
    <nav className="border-b border-border bg-surface/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-primary-400 p-0.5 shadow-sm">
                <div className="w-full h-full bg-background rounded-[7px] flex items-center justify-center overflow-hidden">
                  <img src="/logo.png" alt="APISwift" className="w-5 h-5 object-contain" />
                </div>
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-primary-600">
                APISwift
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  location.pathname === item.path
                    ? 'bg-primary-500/10 text-primary-500'
                    : 'text-textMuted hover:bg-surface hover:text-text'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="w-px h-4 bg-border mx-2" />
            <a
              href="https://github.com/lablnet/apiswift"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-md text-textMuted hover:bg-surface hover:text-text transition-all"
              aria-label="GitHub Repository"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md text-textMuted hover:bg-surface hover:text-text transition-all"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md text-textMuted hover:bg-surface hover:text-text transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-textMuted hover:bg-surface hover:text-text transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-surface px-4 py-4 space-y-2 animate-in slide-in-from-top-4 duration-200">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded-xl text-base font-bold transition-all ${
                location.pathname === item.path
                  ? 'bg-primary-500/10 text-primary-500'
                  : 'text-textSecondary hover:bg-background'
              }`}
            >
              {item.name}
            </Link>
          ))}
          <a
            href="https://github.com/lablnet/apiswift"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-bold text-textSecondary hover:bg-background transition-all"
          >
            <ExternalLink className="w-5 h-5" />
            GitHub Repository
          </a>
        </div>
      )}
    </nav>
  );
}

function App() {
  const { isDark } = useThemeStore();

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
        <Navigation />
        <main className="flex-1">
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
