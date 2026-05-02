import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, ExternalLink, Menu, X } from 'lucide-react';

interface NavItem {
  name: string;
  path: string;
}

interface NavigationProps {
  navItems: NavItem[];
  isDark: boolean;
  toggleTheme: () => void;
  githubUrl?: string;
}

export function Navigation({ navItems, isDark, toggleTheme, githubUrl }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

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
            {githubUrl && (
              <>
                <div className="w-px h-4 bg-border mx-2" />
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-md text-textMuted hover:bg-surface hover:text-text transition-all"
                  aria-label="GitHub Repository"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </>
            )}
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
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-bold text-textSecondary hover:bg-background transition-all"
            >
              <ExternalLink className="w-5 h-5" />
              GitHub Repository
            </a>
          )}
        </div>
      )}
    </nav>
  );
}
