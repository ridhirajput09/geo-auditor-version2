import React, { useState } from 'react';
import { ActionPlanItem } from '../types/geo.js';
import { generateContentApi } from '../services/api.js';
import { Sparkles, Copy, Check, X, FileText, Loader2 } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: ActionPlanItem | null;
  domain: string;
}

export const AIContentGeneratorModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  task,
  domain,
}) => {
  const [contentMarkdown, setContentMarkdown] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen || !task) return null;

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const generated = await generateContentApi(domain, task.contentType, task.title);
      setContentMarkdown(generated);
    } catch (err) {
      setContentMarkdown(`# Error Generating Content\nFailed to reach Gemini API. Please verify network connection or try again.`);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(contentMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                1-Click AI Content Generator
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Generating RAG-optimized Markdown copy for {domain} ({task.contentType})
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Task Summary */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1 text-xs">
          <span className="font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider block">
            Target Task ({task.day}): {task.title}
          </span>
          <p className="text-slate-600 dark:text-slate-300">{task.description}</p>
        </div>

        {/* Content Area */}
        {contentMarkdown ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1">
                <FileText className="w-4 h-4 text-sky-500" />
                <span>Generated Markdown Copy (Ready for Publication)</span>
              </span>

              <button
                onClick={handleCopy}
                className="px-3 py-1.5 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400 font-bold text-xs hover:bg-sky-500/20 transition-colors flex items-center space-x-1 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied to Clipboard!' : 'Copy Markdown'}</span>
              </button>
            </div>

            <pre className="p-4 rounded-2xl bg-slate-950 text-slate-100 text-xs font-mono whitespace-pre-wrap overflow-x-auto max-h-80 border border-slate-800 leading-relaxed">
              {contentMarkdown}
            </pre>
          </div>
        ) : (
          <div className="text-center py-10 space-y-4">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Generate structured, RAG-optimized Markdown text engineered specifically for search engine indexing and LLM citation retrieval.
            </p>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 text-white font-bold text-sm shadow-lg shadow-sky-500/25 hover:from-sky-600 hover:to-purple-700 transition-all flex items-center space-x-2 mx-auto cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating RAG Content via Gemini 3.6...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate AI Content Copy Now</span>
                </>
              )}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
