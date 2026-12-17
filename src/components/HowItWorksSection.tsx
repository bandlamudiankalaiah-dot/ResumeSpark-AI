import React from 'react';
import { motion } from 'framer-motion';

interface HowItWorksSectionProps {
  onStartBuilding: () => void;
}

const STEPS = [
  {
    number: '01',
    title: 'Enter Your Details',
    description:
      'Fill in your education, projects, skills, and optional work history using guided steps tailored for both freshers and experienced applicants.',
    illustration: (
      <svg viewBox="0 0 120 84" fill="none" className="w-full h-24" aria-hidden="true">
        <rect x="12" y="10" width="96" height="64" rx="10" fill="#EDEBFF" />
        <rect x="22" y="22" width="42" height="6" rx="3" fill="#5438E6" />
        <rect x="22" y="34" width="76" height="5" rx="2.5" fill="#101440" fillOpacity="0.22" />
        <rect x="22" y="45" width="60" height="5" rx="2.5" fill="#101440" fillOpacity="0.22" />
        <rect x="22" y="57" width="32" height="8" rx="4" fill="#A6F6DB" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Customize Your Resume',
    description:
      'Switch between six clean templates, refine wording with the writing assistant, and inspect your real-time completeness and keyword match.',
    illustration: (
      <svg viewBox="0 0 120 84" fill="none" className="w-full h-24" aria-hidden="true">
        <rect x="16" y="10" width="54" height="64" rx="8" fill="#101440" />
        <rect x="24" y="20" width="24" height="4" rx="2" fill="#A6F6DB" />
        <rect x="24" y="30" width="38" height="3.5" rx="1.75" fill="#FFFFFF" fillOpacity="0.55" />
        <rect x="24" y="38" width="32" height="3.5" rx="1.75" fill="#FFFFFF" fillOpacity="0.55" />
        <rect x="54" y="18" width="50" height="56" rx="8" fill="#FFFFFF" stroke="#5438E6" strokeWidth="2" />
        <circle cx="94" cy="24" r="5" fill="#5438E6" />
        <rect x="63" y="36" width="32" height="4" rx="2" fill="#5438E6" />
        <rect x="63" y="46" width="28" height="4" rx="2" fill="#101440" fillOpacity="0.25" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Download and Apply',
    description:
      'Export a clean, selectable-text PDF or print directly from your browser. Your entered data stays under your control with optional local draft saving.',
    illustration: (
      <svg viewBox="0 0 120 84" fill="none" className="w-full h-24" aria-hidden="true">
        <rect x="26" y="8" width="68" height="56" rx="9" fill="#EDEBFF" />
        <rect x="38" y="18" width="44" height="4" rx="2" fill="#101440" fillOpacity="0.3" />
        <rect x="38" y="27" width="36" height="4" rx="2" fill="#101440" fillOpacity="0.2" />
        <circle cx="60" cy="54" r="18" fill="#5438E6" />
        <path
          d="M60 46V60M60 60L54 54M60 60L66 54"
          stroke="#A6F6DB"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ onStartBuilding }) => {
  return (
    <section id="how-it-works" className="py-20 lg:py-24 bg-white dark:bg-[#090B24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5438E6] dark:text-[#A6F6DB] mb-2">
              Three Simple Steps
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#101440] dark:text-white tracking-tight">
              How ResumeSpark AI Works
            </h2>
          </div>
          <button
            type="button"
            onClick={onStartBuilding}
            className="self-start md:self-auto px-5 py-2.5 rounded-xl text-sm font-semibold text-[#5438E6] dark:text-[#A6F6DB] bg-[#EDEBFF] dark:bg-[#5438E6]/20 hover:bg-[#E1DDFF] dark:hover:bg-[#5438E6]/30 transition-colors whitespace-nowrap shrink-0"
          >
            Start Step 01 Now →
          </button>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Connecting line on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-14 left-[18%] right-[18%] h-px bg-gradient-to-r from-[#5438E6]/30 via-[#5438E6] to-[#A6F6DB]"
          />

          {STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative bg-white dark:bg-[#111538] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono-tabular text-sm font-bold text-[#5438E6] dark:text-[#A6F6DB] bg-[#EDEBFF] dark:bg-[#5438E6]/25 px-3 py-1 rounded-lg">
                  {step.number}
                </span>
              </div>
              <div className="mb-5 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-900/50 p-3">
                {step.illustration}
              </div>
              <h3 className="font-display font-bold text-xl text-[#101440] dark:text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
