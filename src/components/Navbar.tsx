import React from 'react';
import { Sparkles, BarChart2, FileText, Zap, Sun, Moon, Compass, ChevronRight } from 'lucide-react';

interface NavbarProps {
  currentView: 'landing' | 'dashboard' | 'sample' | 'report' | 'docs';
  onNavigate: (view: 'landing' | 'dashboard' | 'sample' | 'report' | 'docs') => void;
  hasActiveReport: boolean;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  hasActiveReport,
  isDarkMode,
  onToggleTheme,
}) => {
  return (
    <header className={`no-print sticky top-0 z-50 backdrop-blur-xl border-b transition-colors duration-200 ${
      isDarkMode 
        ? 'bg-slate-950/90 border-slate-800/80 text-slate-100 shadow-lg shadow-black/20' 
        : 'bg-white/90 border-slate-200/90 text-slate-900 shadow-xs'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Tagline */}
        <div 
          className="flex items-center space-x-3 cursor-pointer group"
          onClick={() => onNavigate('landing')}
        >
          <div className="w-9 h-9 rounded-xl bg-slate-900 dark:bg-sky-500 text-white flex items-center justify-center font-extrabold shadow-sm group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4 text-sky-400 dark:text-slate-950" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                GEO Insight
              </span>
              <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest rounded-md bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                Enterprise
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium hidden md:block">
              AI Search & Recommendation Intelligence
            </p>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex items-center space-x-1 sm:space-x-2">
          <button
            onClick={() => onNavigate('landing')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
              currentView === 'landing'
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Analyzer</span>
          </button>

          {hasActiveReport && (
            <button
              onClick={() => onNavigate('dashboard')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
                currentView === 'dashboard'
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
              }`}
            >
              <BarChart2 className="w-3.5 h-3.5" />
              <span>Intelligence Dashboard</span>
            </button>
          )}

          <button
            onClick={() => onNavigate('sample')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
              currentView === 'sample'
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Benchmark</span> Reports
          </button>

          {/* Professional Theme Toggle Switch */}
          <div className="pl-2 border-l border-slate-200 dark:border-slate-800">
            <button
              onClick={onToggleTheme}
              className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center space-x-1.5 cursor-pointer"
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <div className={`p-1 rounded-lg ${isDarkMode ? 'bg-transparent text-slate-400' : 'bg-white text-amber-500 shadow-xs'}`}>
                <Sun className="w-3.5 h-3.5" />
              </div>
              <div className={`p-1 rounded-lg ${isDarkMode ? 'bg-slate-900 text-sky-400 shadow-xs' : 'bg-transparent text-slate-400'}`}>
                <Moon className="w-3.5 h-3.5" />
              </div>
            </button>
          </div>
        </nav>

      </div>
    </header>
  );
};

