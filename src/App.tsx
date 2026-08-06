import React, { useState, useEffect } from 'react';
import { AnalysisReport } from './types/geo';
import { analyzeWebsite } from './services/api';
import { SAMPLE_NOTION_REPORT } from './data/sampleData';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { AnalysisLoading } from './components/AnalysisLoading';
import { Dashboard } from './components/Dashboard';
import { SampleReports } from './components/SampleReports';
import { DocsViewer } from './components/DocsViewer';

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'loading' | 'dashboard' | 'sample' | 'docs'>('landing');
  const [currentUrl, setCurrentUrl] = useState('');
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleStartAnalysis = async (url: string, competitorUrls: string[], searchQuery?: string) => {
    setCurrentUrl(url);
    setErrorMessage(null);
    setCurrentView('loading');

    try {
      const generatedReport = await analyzeWebsite(url, competitorUrls, searchQuery);
      setReport(generatedReport);
      setCurrentView('dashboard');
    } catch (err) {
      console.error('Analysis Error:', err);
      setErrorMessage((err as Error).message || 'Failed to analyze website. Please ensure the domain is active and accessible.');
      setCurrentView('landing');
    }
  };

  const handleSelectSampleReport = (sampleReport: AnalysisReport) => {
    setReport(sampleReport);
    setCurrentView('dashboard');
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Navbar */}
      <Navbar
        currentView={currentView === 'loading' ? 'landing' : currentView}
        onNavigate={(view) => {
          if (view === 'report' && report) {
            setCurrentView('dashboard');
          } else if (view === 'docs') {
            setCurrentView('docs');
          } else {
            setCurrentView(view as any);
          }
        }}
        hasActiveReport={!!report}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
      />

      {/* Error / Fallback Banner if applicable */}
      {errorMessage && (
        <div className="bg-amber-500/10 border-b border-amber-500/20 py-2.5 px-4 text-center text-xs text-amber-600 dark:text-amber-400 font-semibold flex items-center justify-center space-x-2">
          <span>⚠️ {errorMessage}</span>
          <button onClick={() => setErrorMessage(null)} className="underline ml-2">Dismiss</button>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1">
        {currentView === 'landing' && (
          <LandingPage
            onStartAnalysis={handleStartAnalysis}
            isLoading={false}
            onExploreBenchmark={() => setCurrentView('sample')}
          />
        )}

        {currentView === 'loading' && (
          <AnalysisLoading url={currentUrl} />
        )}

        {currentView === 'dashboard' && report && (
          <Dashboard
            report={report}
            onNewAnalysis={() => setCurrentView('landing')}
          />
        )}

        {currentView === 'sample' && (
          <SampleReports
            onSelectReport={handleSelectSampleReport}
            onCustomAnalysis={() => setCurrentView('landing')}
          />
        )}

        {currentView === 'docs' && (
          <DocsViewer />
        )}
      </main>

    </div>
  );
}
