import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckSquare,
  Download,
  Eye,
  FileText,
  Palette,
  SearchCheck,
  Sparkles,
  Tags,
} from 'lucide-react';

interface FeaturesSectionProps {
  onOpenBuilderTab: (tab: 'preview' | 'ai' | 'analysis') => void;
  onScrollToTemplates: () => void;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({
  onOpenBuilderTab,
  onScrollToTemplates,
}) => {
  const features = [
    {
      title: 'AI Writing Assistant',
      description:
        'Refine summaries, project descriptions, and experience bullets into clear, active phrasing without inventing facts.',
      icon: Sparkles,
      actionLabel: 'Try Writing Assistant',
      onClick: () => onOpenBuilderTab('ai'),
      span: 'lg:col-span-2',
      highlight: true,
    },
    {
      title: 'Resume Completeness Checker',
      description:
        'Real-time scoring calculated directly from your contact info, summary, education, projects, and skills.',
      icon: CheckSquare,
      actionLabel: 'Check Your Resume',
      onClick: () => onOpenBuilderTab('analysis'),
      span: 'lg:col-span-1',
    },
    {
      title: 'Professional Templates',
      description:
        'Six structured layouts built for freshers, software developers, executives, and creative portfolios.',
      icon: FileText,
      actionLabel: 'Browse Templates',
      onClick: onScrollToTemplates,
      span: 'lg:col-span-1',
    },
    {
      title: 'Live Resume Preview',
      description:
        'See every keystroke reflected immediately on a print-ready resume canvas while you fill out each step.',
      icon: Eye,
      actionLabel: 'Open Split Editor',
      onClick: () => onOpenBuilderTab('preview'),
      span: 'lg:col-span-1',
    },
    {
      title: 'Skills Suggestions',
      description:
        'Get relevant technical and domain skill recommendations tailored to your target role and listed projects.',
      icon: Tags,
      actionLabel: 'Discover Skills',
      onClick: () => onOpenBuilderTab('ai'),
      span: 'lg:col-span-1',
    },
    {
      title: 'PDF Download',
      description:
        'Export crisp, selectable-text PDF resumes with clean margins and zero hidden watermarks or paywalls.',
      icon: Download,
      actionLabel: 'Build & Download',
      onClick: () => onOpenBuilderTab('preview'),
      span: 'lg:col-span-1',
    },
    {
      title: 'Customizable Designs',
      description:
        'Switch templates or update accent colors anytime while keeping all of your entered resume content intact.',
      icon: Palette,
      actionLabel: 'Customize Design',
      onClick: onScrollToTemplates,
      span: 'lg:col-span-1',
    },
    {
      title: 'Job Description Keyword Matching',
      description:
        'Paste any target job posting to see which keywords appear in your resume and which terms are missing.',
      icon: SearchCheck,
      actionLabel: 'Match Keywords',
      onClick: () => onOpenBuilderTab('analysis'),
      span: 'lg:col-span-2',
      highlight: true,
    },
  ];

  return (
    <section id="features" className="py-20 lg:py-24 bg-slate-50/70 dark:bg-[#0D1030]/60 border-y border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5438E6] dark:text-[#A6F6DB] mb-2">
            Platform Capabilities
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#101440] dark:text-white tracking-tight text-balance">
            Everything You Need to Build a Better Resume
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-base leading-relaxed">
            Practical tools designed to help students, fresh graduates, and professionals present
            their work clearly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className={`${feat.span} group flex flex-col justify-between p-6 rounded-2xl border transition-all duration-200 ${
                  feat.highlight
                    ? 'bg-white dark:bg-[#131742] border-[#5438E6]/25 dark:border-[#5438E6]/40 hover:border-[#5438E6] shadow-sm'
                    : 'bg-white dark:bg-[#111538] border-slate-200 dark:border-slate-800 hover:border-[#5438E6]/60 dark:hover:border-[#A6F6DB]/60'
                }`}
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#EDEBFF] dark:bg-[#5438E6]/25 text-[#5438E6] dark:text-[#A6F6DB] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#101440] dark:text-white">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {feat.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                  <button
                    type="button"
                    onClick={feat.onClick}
                    className="text-xs font-semibold text-[#5438E6] dark:text-[#A6F6DB] hover:underline inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5438E6] rounded"
                  >
                    <span>{feat.actionLabel}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
