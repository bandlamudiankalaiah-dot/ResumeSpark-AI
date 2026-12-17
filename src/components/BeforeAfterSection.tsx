import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';

interface BeforeAfterSectionProps {
  onOpenAiAssistant: () => void;
}

export const BeforeAfterSection: React.FC<BeforeAfterSectionProps> = ({ onOpenAiAssistant }) => {
  const [sliderPos, setSliderPos] = useState(52);
  const [viewMode, setViewMode] = useState<'slider' | 'side-by-side'>('side-by-side');

  return (
    <section className="py-20 lg:py-24 bg-slate-50/70 dark:bg-[#0D1030]/60 border-y border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5438E6] dark:text-[#A6F6DB] mb-2">
              Illustrative Example · Clarity Upgrade
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#101440] dark:text-white tracking-tight text-balance">
              Turn Vague Bullets Into Clear Project Evidence
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 text-base">
              See how structured phrasing communicates what you actually built without exaggerating
              or inventing metrics.
            </p>
          </div>

          <div
            role="group"
            aria-label="Comparison view mode"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-800 self-start"
          >
            <button
              type="button"
              onClick={() => setViewMode('side-by-side')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                viewMode === 'side-by-side'
                  ? 'bg-[#5438E6] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#101440] dark:hover:text-white'
              }`}
            >
              Side-by-Side
            </button>
            <button
              type="button"
              onClick={() => setViewMode('slider')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                viewMode === 'slider'
                  ? 'bg-[#5438E6] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#101440] dark:hover:text-white'
              }`}
            >
              Interactive Slider
            </button>
          </div>
        </div>

        {viewMode === 'side-by-side' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-7 rounded-2xl bg-white dark:bg-[#111538] border border-rose-200/80 dark:border-rose-900/50">
              <div className="flex items-center gap-2 text-xs font-semibold text-rose-600 dark:text-rose-400 mb-4">
                <XCircle className="w-4 h-4" aria-hidden="true" />
                <span>Before · Illustrative Draft</span>
              </div>
              <p className="text-lg font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
                "Worked on a website."
              </p>
              <p className="mt-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Too brief: recruiters cannot tell which tools were used, what problem the site
                solved, or which features you built yourself.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#101440] text-white border border-[#5438E6]/50 shadow-lg">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#A6F6DB] mb-4">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>After · Illustrative Improved Version</span>
              </div>
              <p className="text-lg font-medium text-white leading-relaxed">
                "Built a responsive inventory management dashboard using React with product search,
                stock tracking and low-stock alerts."
              </p>
              <p className="mt-4 text-xs text-slate-300 leading-relaxed">
                Clear and specific: opens with an action verb, names the primary framework, and
                explains the concrete user features delivered.
              </p>
            </div>
          </div>
        ) : (
          <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111538] select-none [container-type:inline-size]">
            <div className="relative min-h-[250px] sm:min-h-[220px]">
              {/* Base layer: After */}
              <div className="p-6 sm:p-10 bg-[#101440] text-white min-h-[250px] sm:min-h-[220px] flex flex-col justify-center">
                <div className="text-xs font-semibold text-[#A6F6DB] mb-2">
                  After · Illustrative Improved Version
                </div>
                <p className="text-base sm:text-xl font-medium max-w-3xl leading-relaxed">
                  "Built a responsive inventory management dashboard using React with product
                  search, stock tracking and low-stock alerts."
                </p>
              </div>

              {/* Clipped overlay: Before */}
              <div
                style={{ width: `${sliderPos}%` }}
                className="absolute inset-y-0 left-0 overflow-hidden bg-white dark:bg-[#171B44] border-r-2 border-[#5438E6]"
              >
                <div className="p-6 sm:p-10 w-[100cqw] min-h-[250px] sm:min-h-[220px] flex flex-col justify-center">
                  <div className="text-xs font-semibold text-rose-600 dark:text-rose-400 mb-2">
                    Before · Illustrative Draft
                  </div>
                  <p className="text-base sm:text-xl font-medium text-[#101440] dark:text-slate-100 max-w-2xl leading-relaxed">
                    "Worked on a website."
                  </p>
                </div>
              </div>

              {/* Divider handle indicator */}
              <div
                aria-hidden="true"
                style={{ left: `${sliderPos}%` }}
                className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#5438E6] text-white shadow-md flex items-center justify-center text-xs font-bold border-2 border-white"
              >
                ↔
              </div>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-4">
              <label htmlFor="before-after-range" className="text-xs font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap">
                Drag Comparison:
              </label>
              <input
                id="before-after-range"
                type="range"
                min={10}
                max={90}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="w-full accent-[#5438E6] cursor-pointer"
              />
              <span className="font-mono-tabular text-xs font-semibold text-slate-600 dark:text-slate-300 w-10 text-right">
                {sliderPos}%
              </span>
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={onOpenAiAssistant}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#5438E6] dark:text-[#A6F6DB] hover:underline"
          >
            <span>Improve your own bullets in the Writing Assistant</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
