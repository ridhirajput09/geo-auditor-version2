import React, { useState } from 'react';
import { AIRecommendationSimulatorItem } from '../types/geo.js';
import { Sliders, TrendingUp, Sparkles, CheckCircle2, Circle } from 'lucide-react';

interface SimulatorProps {
  initialScore: number;
  items: AIRecommendationSimulatorItem[];
}

export const AIRecommendationSimulator: React.FC<SimulatorProps> = ({ initialScore, items }) => {
  const [activeIds, setActiveIds] = useState<Set<string>>(() => {
    const set = new Set<string>();
    items.forEach((item) => {
      if (item.implemented) set.add(item.id);
    });
    return set;
  });

  const toggleItem = (id: string) => {
    const updated = new Set(activeIds);
    if (updated.has(id)) {
      updated.delete(id);
    } else {
      updated.add(id);
    }
    setActiveIds(updated);
  };

  const gainedPercentage = items
    .filter((item) => activeIds.has(item.id) && !item.implemented)
    .reduce((sum, item) => sum + item.gainPercentage, 0);

  const projectedScore = Math.min(99, initialScore + gainedPercentage);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                AI Recommendation Simulator
              </h3>
              <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-sky-500/10 text-sky-600 border border-sky-500/20">
                Predictive AI Engine
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Simulate visibility gains in real time before spending resources on web creation.
            </p>
          </div>
        </div>

        {/* Projected Score Badge */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-sky-500/10 via-indigo-500/10 to-emerald-500/10 border border-sky-500/30 flex items-center space-x-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
              Projected Rec Score
            </span>
            <span className="text-2xl font-extrabold text-sky-600 dark:text-sky-400">
              {projectedScore}%
            </span>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center space-x-0.5">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+{gainedPercentage}% Gain</span>
            </span>
            <span className="text-[10px] text-slate-400 block">vs current {initialScore}%</span>
          </div>
        </div>
      </div>

      {/* Toggles */}
      <div className="space-y-3">
        {items.map((item) => {
          const isSelected = activeIds.has(item.id);

          return (
            <div
              key={item.id}
              onClick={() => toggleItem(item.id)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-4 ${
                isSelected
                  ? 'bg-sky-50/60 dark:bg-sky-950/20 border-sky-500/40'
                  : 'bg-slate-50/60 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 opacity-80 hover:opacity-100'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="mt-0.5">
                  {isSelected ? (
                    <CheckCircle2 className="w-5 h-5 text-sky-500" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-400" />
                  )}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">
                      {item.actionTitle}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-semibold">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="text-right flex-shrink-0">
                <span className="px-3 py-1 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-extrabold text-xs border border-emerald-500/20 font-mono">
                  Estimated +{Math.max(5, item.gainPercentage - 3)}–{item.gainPercentage + 3}% Rec Gain
                </span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
