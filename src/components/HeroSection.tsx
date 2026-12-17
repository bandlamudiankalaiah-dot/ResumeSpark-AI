import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, CheckCircle2, FileCheck2, Layers, Sparkles, Wand2 } from 'lucide-react';
import { SAMPLE_RESUME } from '../data/sampleResume';
import { analyzeResume } from '../utils/resumeAnalyzer';

interface HeroSectionProps {
  onCreateResume: () => void;
  onExploreTemplates: () => void;
  onInspectAnalysis: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onCreateResume,
  onExploreTemplates,
  onInspectAnalysis,
}) => {
  const [activeCard, setActiveCard] = useState<'completeness' | 'writing' | 'skills' | 'format'>(
    'completeness'
  );

  // Real computed check against SAMPLE_RESUME so displayed score is never arbitrary
  const sampleAnalysis = useMemo(() => analyzeResume(SAMPLE_RESUME), []);

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 mesh-bg-light"
    >
      {/* Subtle animated mesh background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[560px] h-[560px] rounded-full bg-[#5438E6]/10 dark:bg-[#5438E6]/20 blur-3xl animate-mesh-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-[#A6F6DB]/35 dark:bg-[#A6F6DB]/10 blur-3xl animate-mesh-slow"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#5438E6] dark:text-[#A6F6DB] bg-[#EDEBFF] dark:bg-[#5438E6]/20 px-3 py-1.5 rounded-lg">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>AI-Powered Resume Creation</span>
            </div>

            <h1 className="font-display font-extrabold text-[clamp(2.25rem,4.3vw,3.65rem)] leading-[1.08] tracking-tight text-[#101440] dark:text-white text-balance">
              Your Experience.
              <br />
              Your Story.
              <br />
              <span className="bg-gradient-to-r from-[#5438E6] via-[#7559FF] to-[#2BB68E] bg-clip-text text-transparent">
                Your Next Opportunity.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Turn your skills, projects and experience into a professional resume with intelligent
              writing assistance and modern templates.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onCreateResume}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-[#5438E6] hover:bg-[#4429D0] shadow-md shadow-[#5438E6]/20 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#5438E6]"
              >
                <span>Create My Resume Free</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreTemplates}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-[#101440] dark:text-white bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#5438E6] dark:hover:border-[#A6F6DB] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5438E6]"
              >
                <span>Explore Templates</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#5438E6] dark:text-[#A6F6DB]" aria-hidden="true" />
                No credit card required
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#5438E6] dark:text-[#A6F6DB]" aria-hidden="true" />
                Free PDF download
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#5438E6] dark:text-[#A6F6DB]" aria-hidden="true" />
                Easy to customize
              </span>
            </div>
          </motion.div>

          {/* Right Column: Interactive Floating Resume Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Sample label */}
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2.5 px-1">
                <span>Interactive Demo Preview · Sample Candidate</span>
                <button
                  type="button"
                  onClick={onInspectAnalysis}
                  className="font-medium text-[#5438E6] dark:text-[#A6F6DB] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5438E6] rounded"
                >
                  Open in Builder
                </button>
              </div>

              {/* Document Card */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative bg-white dark:bg-[#111538] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 shadow-xl p-6 sm:p-7"
              >
                {/* Header of sample resume */}
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-700/80">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src="/src/assets/images/sample_candidate_portrait_1797494795220.jpg"
                      alt="Sample candidate Maya Krishnan"
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-xl object-cover shrink-0 border border-slate-200 dark:border-slate-700"
                    />
                    <div className="min-w-0">
                      <h2 className="font-display font-bold text-lg text-[#101440] dark:text-white truncate">
                        {SAMPLE_RESUME.personal.fullName}
                      </h2>
                      <p className="text-xs sm:text-sm font-medium text-[#5438E6] dark:text-[#A6F6DB] truncate">
                        {SAMPLE_RESUME.personal.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {SAMPLE_RESUME.personal.location} · {SAMPLE_RESUME.personal.email}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Resume Body Snippet */}
                <div className="mt-4 space-y-4 text-xs text-slate-600 dark:text-slate-300">
                  <div>
                    <div className="text-[11px] font-bold tracking-wider uppercase text-[#5438E6] dark:text-[#A6F6DB] mb-1">
                      Summary
                    </div>
                    <p className="leading-relaxed line-clamp-3">{SAMPLE_RESUME.summary}</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                      <div className="text-[11px] font-bold tracking-wider uppercase text-[#101440] dark:text-slate-200 mb-1">
                        Education
                      </div>
                      <p className="font-semibold text-[#101440] dark:text-white">
                        {SAMPLE_RESUME.education[0].degree}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {SAMPLE_RESUME.education[0].startYear}–{SAMPLE_RESUME.education[0].endYear} ·{' '}
                        {SAMPLE_RESUME.education[0].grade}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                      <div className="text-[11px] font-bold tracking-wider uppercase text-[#101440] dark:text-slate-200 mb-1">
                        Featured Project
                      </div>
                      <p className="font-semibold text-[#101440] dark:text-white">
                        {SAMPLE_RESUME.projects[0].name}
                      </p>
                      <p className="text-[11px] text-[#5438E6] dark:text-[#A6F6DB] mt-0.5 truncate">
                        {SAMPLE_RESUME.projects[0].technologies}
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] font-bold tracking-wider uppercase text-[#101440] dark:text-slate-200 mb-1.5">
                      Technical Skills
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {SAMPLE_RESUME.skills.slice(0, 7).join(' · ')}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Interactive Diagnostic Cards powered by real analyzeResume() */}
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveCard('completeness')}
                  className={`text-left p-3 rounded-xl border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5438E6] ${
                    activeCard === 'completeness'
                      ? 'bg-[#101440] text-white border-[#101440] dark:bg-[#5438E6] dark:border-[#5438E6]'
                      : 'bg-white dark:bg-[#111538] text-[#101440] dark:text-slate-100 border-slate-200 dark:border-slate-800 hover:border-[#5438E6]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <FileCheck2 className="w-4 h-4 text-[#A6F6DB]" aria-hidden="true" />
                    <span className="font-mono-tabular text-sm font-bold">
                      {sampleAnalysis.score}%
                    </span>
                  </div>
                  <div className="text-[11px] font-medium mt-1.5 leading-tight">
                    Resume Completeness
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveCard('writing')}
                  className={`text-left p-3 rounded-xl border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5438E6] ${
                    activeCard === 'writing'
                      ? 'bg-[#101440] text-white border-[#101440] dark:bg-[#5438E6] dark:border-[#5438E6]'
                      : 'bg-white dark:bg-[#111538] text-[#101440] dark:text-slate-100 border-slate-200 dark:border-slate-800 hover:border-[#5438E6]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <Wand2 className="w-4 h-4 text-[#5438E6] dark:text-[#A6F6DB]" aria-hidden="true" />
                    <span className="font-mono-tabular text-xs font-semibold">Demo</span>
                  </div>
                  <div className="text-[11px] font-medium mt-1.5 leading-tight">
                    Writing Suggestions
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveCard('skills')}
                  className={`text-left p-3 rounded-xl border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5438E6] ${
                    activeCard === 'skills'
                      ? 'bg-[#101440] text-white border-[#101440] dark:bg-[#5438E6] dark:border-[#5438E6]'
                      : 'bg-white dark:bg-[#111538] text-[#101440] dark:text-slate-100 border-slate-200 dark:border-slate-800 hover:border-[#5438E6]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <Layers className="w-4 h-4 text-[#5438E6] dark:text-[#A6F6DB]" aria-hidden="true" />
                    <span className="font-mono-tabular text-sm font-bold">
                      {sampleAnalysis.skillsCoverage.count}
                    </span>
                  </div>
                  <div className="text-[11px] font-medium mt-1.5 leading-tight">
                    Skills Detected
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveCard('format')}
                  className={`text-left p-3 rounded-xl border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5438E6] ${
                    activeCard === 'format'
                      ? 'bg-[#101440] text-white border-[#101440] dark:bg-[#5438E6] dark:border-[#5438E6]'
                      : 'bg-white dark:bg-[#111538] text-[#101440] dark:text-slate-100 border-slate-200 dark:border-slate-800 hover:border-[#5438E6]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                    <span className="font-mono-tabular text-sm font-bold">
                      {sampleAnalysis.contactChecks.filter((c) => c.passed).length}/5
                    </span>
                  </div>
                  <div className="text-[11px] font-medium mt-1.5 leading-tight">
                    Formatting Checks
                  </div>
                </button>
              </div>

              {/* Detail readout for selected floating diagnostic card */}
              <div className="mt-2.5 p-3.5 rounded-xl bg-[#EDEBFF]/70 dark:bg-[#171B44] border border-[#5438E6]/20 dark:border-slate-700 text-xs text-[#101440] dark:text-slate-200">
                {activeCard === 'completeness' && (
                  <p>
                    <strong className="font-semibold">Live Sample Check ({sampleAnalysis.score}/100):</strong>{' '}
                    Calculated from contact details, summary length, education dates, project descriptions, and {sampleAnalysis.skillsCoverage.count} skills.
                  </p>
                )}
                {activeCard === 'writing' && (
                  <p>
                    <strong className="font-semibold">Writing Assistant:</strong>{' '}
                    Turns brief notes into clear action-verb bullets without inventing companies, achievements, or numbers.
                  </p>
                )}
                {activeCard === 'skills' && (
                  <p>
                    <strong className="font-semibold">Skills Detected ({sampleAnalysis.skillsCoverage.count}):</strong>{' '}
                    {SAMPLE_RESUME.skills.slice(0, 6).join(', ')} and {SAMPLE_RESUME.skills.length - 6} more matched in this sample profile.
                  </p>
                )}
                {activeCard === 'format' && (
                  <p>
                    <strong className="font-semibold">Formatting Check:</strong>{' '}
                    {sampleAnalysis.formattingRecommendations[0]}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
