import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'Is ResumeSpark AI free?',
    a: 'Yes. You can fill in your details, switch across all six templates, check your resume completeness, use the writing assistant, and download your PDF resume completely free with no credit card required.',
  },
  {
    q: 'Can freshers use this platform?',
    a: 'Yes. ResumeSpark AI includes a dedicated Fresher Resume template and a fresher track toggle inside the builder that emphasizes your education, academic projects, certifications, and technical skills.',
  },
  {
    q: 'Can I download my resume as PDF?',
    a: 'Yes. Inside the Resume Builder and template previews, click "Download PDF" to generate a clean, selectable-text PDF document formatted for your selected template and accent color. You can also use the Print button for browser-native printing.',
  },
  {
    q: 'Can I change my resume template?',
    a: 'Yes. You can switch between Modern Professional, Minimal Classic, Software Developer, Fresher Resume, Corporate Executive, and Creative Portfolio at any time—all of your entered information is preserved automatically.',
  },
  {
    q: 'How does the resume checker work?',
    a: 'The Resume Analysis dashboard calculates your completeness score out of 100 points directly from the fields you have filled in (Contact & Header, Summary, Education, Experience/Projects, Skills, and Certifications/Languages) and displays the exact point breakdown. It also compares keywords from a pasted job description against your resume text.',
  },
  {
    q: 'Is my personal information stored?',
    a: 'By default, your resume data stays in your browser session. You can toggle "Draft Auto-Save" on or off to save drafts locally in your browser\'s LocalStorage so your progress remains if you refresh.',
  },
  {
    q: 'Can I create a resume without work experience?',
    a: 'Yes. Step 4 (Work Experience) lets you check "I am a student / fresher with no formal work experience" and skip directly to Skills and Projects without hurting your completeness calculation.',
  },
  {
    q: 'How does AI writing assistance work?',
    a: 'When a server AI key is configured, the writing assistant improves phrasing via a secure backend endpoint without exposing keys in the browser. When no external AI key is active, the assistant runs transparently in Demo Mode using a rule-based editor—and always lets you review suggestions before applying them without inventing companies or fake results.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-20 lg:py-24 bg-slate-50/70 dark:bg-[#0D1030]/60 border-y border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5438E6] dark:text-[#A6F6DB] mb-2">
            Frequently Asked Questions
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#101440] dark:text-white tracking-tight">
            Clear Answers About How It Works
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-800 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5438E6]"
                >
                  <span className="font-display font-bold text-base text-[#101440] dark:text-white">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#5438E6] dark:text-[#A6F6DB]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/80 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
