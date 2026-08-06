import React from 'react';
import { SAMPLE_NOTION_REPORT } from '../data/sampleData';
import { AnalysisReport } from '../types/geo';
import { FileText, ArrowRight, Trophy, Sparkles, CheckCircle2 } from 'lucide-react';

interface SampleReportsProps {
  onSelectReport: (report: AnalysisReport) => void;
}

export const SampleReports: React.FC<SampleReportsProps> = ({ onSelectReport }) => {
  return (
    <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-10">
      
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-semibold">
          <Trophy className="w-3.5 h-3.5" />
          <span>Pre-Computed Benchmark Analysis</span>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Explore Sample Intelligence Reports
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
          Inspect a full GEO Insight report built for high-growth tech platforms competing in AI recommendation engines.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Sample 1: Notion vs Coda */}
        <div
          onClick={() => onSelectReport(SAMPLE_NOTION_REPORT)}
          className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-lg hover:border-sky-500 transition-all cursor-pointer group space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-900 dark:text-white text-lg">
                N
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                  notion.so
                </h3>
                <p className="text-xs text-slate-400">vs coda.io & clickup.com</p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-2xl font-extrabold text-sky-600 dark:text-sky-400">
                86 / 100
              </span>
              <span className="text-[10px] text-slate-400 block">GEO Score</span>
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Examines why ChatGPT and Perplexity frequently cite Coda over Notion for automated workflows, and provides Notion's 5-day action plan to capture 94% recommendation probability.
          </p>

          <div className="pt-2 flex items-center justify-between text-xs font-bold text-sky-600 dark:text-sky-400 group-hover:translate-x-1 transition-transform">
            <span>View Full Report Analysis</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

      </div>

    </div>
  );
};
