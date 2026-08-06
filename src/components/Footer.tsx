import React from 'react';
import { Sparkles, Shield, Cpu, BookOpen } from 'lucide-react';

interface FooterProps {
  onNavigateDocs: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateDocs }) => {
  return (
    <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 mt-20 text-slate-600 dark:text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-sky-500 flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-bold text-lg text-slate-900 dark:text-white">GEO Insight</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
              The AI Search & Recommendation Intelligence Platform. We reverse engineer Large Language Model decision frameworks (ChatGPT, Gemini, Perplexity, Claude) to make your business the recommended answer.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-3">
              5 Pillars of Intelligence
            </h4>
            <ul className="space-y-2 text-xs">
              <li>• AI Discoverability</li>
              <li>• AI Answerability</li>
              <li>• AI Trust & E-E-A-T</li>
              <li>• Recommendation Intelligence</li>
              <li>• Action Engine Roadmap</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-3">
              Documentation & API
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={onNavigateDocs} className="hover:text-sky-500 transition-colors flex items-center space-x-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Architecture & Methodology</span>
                </button>
              </li>
              <li>• API Endpoints v1</li>
              <li>• Gemini 3.6 RAG Reasoning</li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} GEO Insight — AI Recommendation Intelligence Platform.
          </div>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <span className="flex items-center space-x-1">
              <Shield className="w-3.5 h-3.5 text-emerald-500" />
              <span>Zero-Key Exposure Guaranteed</span>
            </span>
            <span className="flex items-center space-x-1">
              <Cpu className="w-3.5 h-3.5 text-indigo-500" />
              <span>Powered by Gemini 3.6 Flash</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
