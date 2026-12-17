import React from 'react';
import { Compass, GraduationCap, Layers, Target } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-24 bg-white dark:bg-[#090B24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Illustration & Visual */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#EDEBFF]/40 dark:bg-[#111538] shadow-sm">
              <img
                src="/src/assets/images/about_career_workspace_1797494795946.jpg"
                alt="Students and young professionals organizing structured resumes on laptops"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#111538] border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-xs font-bold text-[#5438E6] dark:text-[#A6F6DB] mb-1.5">
                  <Target className="w-4 h-4" aria-hidden="true" />
                  <span>Our Mission</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Give students, freshers, and career changers transparent tools to present real
                  skills and coursework clearly without paywalls.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#111538] border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-xs font-bold text-[#5438E6] dark:text-[#A6F6DB] mb-1.5">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>Our Vision</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Make early-career job applications honest, structured, and accessible regardless
                  of prior corporate network access.
                </p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5438E6] dark:text-[#A6F6DB] mb-2">
                About ResumeSpark AI
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#101440] dark:text-white tracking-tight text-balance">
                Why We Built a Resume Platform Focused on Clarity
              </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                ResumeSpark AI helps students, freshers, and job seekers create professional resumes
                by turning their education, projects, skills, and experience into clear,
                well-structured documents.
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#111538] border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2.5 font-display font-bold text-base text-[#101440] dark:text-white mb-2">
                  <GraduationCap className="w-5 h-5 text-[#5438E6] dark:text-[#A6F6DB]" aria-hidden="true" />
                  <span>Helping Freshers Present Projects & Skills Effectively</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Most traditional resume templates leave awkward empty spaces when you do not have
                  years of full-time employment. ResumeSpark AI lets freshers skip work history
                  without penalty, places academic projects and technical stacks front and center,
                  and turns short notes into specific, honest descriptions of what you actually
                  built.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#111538] border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2.5 font-display font-bold text-base text-[#101440] dark:text-white mb-2">
                  <Layers className="w-5 h-5 text-[#5438E6] dark:text-[#A6F6DB]" aria-hidden="true" />
                  <span>Who ResumeSpark AI Serves & What Makes It Different</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Designed for college students, fresh graduates, active job seekers, working
                  professionals, and career changers. Unlike tools that lock PDF downloads behind
                  surprise subscriptions or invent unverified buzzwords, ResumeSpark AI keeps every
                  suggestion transparent, lets you review edits before applying, and exports clean
                  PDFs for free.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
