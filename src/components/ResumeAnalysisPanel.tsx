import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, SearchCheck } from 'lucide-react';
import { ResumeData } from '../types/resume';
import { analyzeResume, compareWithJobDescription } from '../utils/resumeAnalyzer';

interface ResumeAnalysisPanelProps {
  resume: ResumeData;
}

export const ResumeAnalysisPanel: React.FC<ResumeAnalysisPanelProps> = ({ resume }) => {
  const [jobDescription, setJobDescription] = useState('');

  const analysis = useMemo(() => analyzeResume(resume), [resume]);
  const keywordMatch = useMemo(
    () => compareWithJobDescription(resume, jobDescription),
    [resume, jobDescription]
  );

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (analysis.score / 100) * circumference;

  return (
    <div className="space-y-6">
      {/* Completeness Score Ring + Summary */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center gap-5">
        <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
          <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-slate-200 dark:text-slate-800"
            />
            <motion.circle
              cx="50"
              cy="50"
              r={radius}
              stroke="#5438E6"
              strokeWidth="8"
              strokeLinecap="round"
              fill="transparent"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono-tabular text-2xl font-extrabold text-[#101440] dark:text-white">
              {analysis.score}%
            </span>
            <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
              Complete
            </span>
          </div>
        </div>

        <div className="flex-1 text-center sm:text-left">
          <h3 className="font-display font-bold text-base text-[#101440] dark:text-white">
            Resume Completeness Score
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Calculated directly from your entered fields across 6 weighted categories (total 100
            points). This measures structural completeness, not hiring outcomes or ATS guarantees.
          </p>
        </div>
      </div>

      {/* Transparent Score Calculation Breakdown */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-display font-bold text-sm text-[#101440] dark:text-white">
            How Your Score Is Calculated
          </h4>
          <span className="font-mono-tabular text-xs font-semibold text-[#5438E6] dark:text-[#A6F6DB]">
            {analysis.score} / 100 pts
          </span>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {analysis.breakdown.map((item) => (
            <div key={item.category} className="py-2.5 first:pt-1 last:pb-0">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#101440] dark:text-slate-100">
                  {item.category}
                </span>
                <span
                  className={`font-mono-tabular font-bold ${
                    item.status === 'complete'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : item.status === 'partial'
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {item.earned} / {item.max}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                {item.explanation}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Checks & Skills Coverage */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-800">
          <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Contact Information Checks
          </h4>
          <ul className="space-y-2">
            {analysis.contactChecks.map((check) => (
              <li key={check.label} className="flex items-start gap-2 text-xs">
                {check.passed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div>
                  <div className="font-semibold text-[#101440] dark:text-white">{check.label}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">{check.detail}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-4">
          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Skills Coverage
            </h4>
            <div className="flex items-baseline justify-between">
              <span className="font-mono-tabular text-xl font-bold text-[#101440] dark:text-white">
                {analysis.skillsCoverage.count} skills
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Target: {analysis.skillsCoverage.recommendedMin}+
              </span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                style={{
                  width: `${Math.min(
                    100,
                    (analysis.skillsCoverage.count / analysis.skillsCoverage.recommendedMin) * 100
                  )}%`,
                }}
                className="h-full bg-[#5438E6] dark:bg-[#A6F6DB] rounded-full transition-all duration-300"
              />
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Missing Sections
            </h4>
            {analysis.missingSections.length === 0 ? (
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                All core and optional sections are populated.
              </p>
            ) : (
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {analysis.missingSections.join(' · ')}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Formatting & Improvement Suggestions */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2.5">
        <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Formatting & Improvement Recommendations
        </h4>
        <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4">
          {analysis.formattingRecommendations.map((rec, i) => (
            <li key={`fmt-${i}`}>{rec}</li>
          ))}
          {analysis.writingSuggestions.map((sug, i) => (
            <li key={`sug-${i}`}>{sug}</li>
          ))}
        </ul>
      </div>

      {/* Job Description Keyword Comparison */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-center gap-2">
          <SearchCheck className="w-4 h-4 text-[#5438E6] dark:text-[#A6F6DB]" aria-hidden="true" />
          <h4 className="font-display font-bold text-sm text-[#101440] dark:text-white">
            Job Description Keyword Comparison
          </h4>
        </div>

        <label htmlFor="jd-input" className="block text-xs text-slate-600 dark:text-slate-300">
          Paste a target job description below to compare key terms against your current resume.
        </label>
        <textarea
          id="jd-input"
          rows={4}
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste job responsibilities, required technologies, and qualifications here..."
          className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5438E6]"
        />

        {keywordMatch.totalExtracted > 0 && (
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#101440] dark:text-white">
                Keyword Overlap
              </span>
              <span className="font-mono-tabular font-bold text-[#5438E6] dark:text-[#A6F6DB]">
                {keywordMatch.matchedKeywords.length} / {keywordMatch.totalExtracted} matched (
                {keywordMatch.matchPercentage}%)
              </span>
            </div>

            {keywordMatch.matchedKeywords.length > 0 && (
              <div>
                <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
                  Found in Your Resume:
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {keywordMatch.matchedKeywords.join(' · ')}
                </p>
              </div>
            )}

            {keywordMatch.missingKeywords.length > 0 && (
              <div>
                <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-400 mb-1">
                  Not Found in Your Resume (add only if genuinely applicable):
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {keywordMatch.missingKeywords.join(' · ')}
                </p>
              </div>
            )}
          </div>
        )}

        <p className="flex items-start gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 pt-1">
          <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            This comparison checks literal keyword overlap in your text. It is an editorial guide
            and does not guarantee ATS compatibility or interview selection.
          </span>
        </p>
      </div>
    </div>
  );
};
