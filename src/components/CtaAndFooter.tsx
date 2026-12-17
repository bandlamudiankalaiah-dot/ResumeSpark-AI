import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { Logo } from './Logo';

interface CtaAndFooterProps {
  onOpenBuilder: () => void;
}

export const CtaAndFooter: React.FC<CtaAndFooterProps> = ({ onOpenBuilder }) => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <>
      {/* Final Call to Action */}
      <section className="py-20 bg-gradient-to-br from-[#101440] via-[#271C7A] to-[#5438E6] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-balance">
            Your Next Opportunity Starts Here.
          </h2>
          <p className="text-base sm:text-lg text-[#EDEBFF] max-w-2xl mx-auto leading-relaxed">
            Create a resume that clearly communicates what you can do.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onOpenBuilder}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl text-base font-bold text-[#101440] bg-[#A6F6DB] hover:bg-[#8CF0CE] shadow-lg transition-colors"
            >
              <span>Build My Free Resume</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B0E2C] text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-4">
              <div className="inline-block bg-white px-3.5 py-2 rounded-xl">
                <Logo size="sm" />
              </div>
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                Build Smarter. Apply Better. ResumeSpark AI helps students, freshers, and job
                seekers turn their education, projects, and skills into clear, structured resumes.
              </p>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h3 className="font-display font-bold text-sm text-white">Quick Links</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#home" className="hover:text-[#A6F6DB] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-[#A6F6DB] transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#A6F6DB] transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#A6F6DB] transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="font-display font-bold text-sm text-white">Product</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#features" className="hover:text-[#A6F6DB] transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#templates" className="hover:text-[#A6F6DB] transition-colors">
                    Templates
                  </a>
                </li>
                <li>
                  <a href="#marketing-assets" className="hover:text-[#A6F6DB] transition-colors">
                    Social Media Kit
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenBuilder}
                    className="hover:text-[#A6F6DB] transition-colors text-left"
                  >
                    Open Resume Builder
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h3 className="font-display font-bold text-sm text-white">Support & Legal</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#contact" className="hover:text-[#A6F6DB] transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('privacy')}
                    className="hover:text-[#A6F6DB] transition-colors text-left"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('terms')}
                    className="hover:text-[#A6F6DB] transition-colors text-left"
                  >
                    Terms and Conditions
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>Copyright 2026 ResumeSpark AI. All rights reserved.</p>
            <p>Build Smarter. Apply Better.</p>
          </div>
        </div>
      </footer>

      {/* Privacy Policy & Terms Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={legalModal === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
          className="fixed inset-0 z-50 bg-[#101440]/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-[#111538] rounded-2xl border border-slate-200 dark:border-slate-700 max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-[#101440] dark:text-white">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal dialog"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {legalModal === 'privacy' ? (
              <div className="text-sm text-slate-600 dark:text-slate-300 space-y-3 leading-relaxed">
                <p>
                  ResumeSpark AI processes your resume details directly in your browser. Optional
                  draft saving uses your browser&apos;s LocalStorage and can be turned off or cleared
                  at any time using the Reset button.
                </p>
                <p>
                  When server-side AI writing assistance is active, only the specific text snippet
                  you choose to refine is sent to generate phrasing suggestions without retaining
                  user profiles on the server.
                </p>
              </div>
            ) : (
              <div className="text-sm text-slate-600 dark:text-slate-300 space-y-3 leading-relaxed">
                <p>
                  ResumeSpark AI provides resume formatting templates, completeness checks, and
                  writing suggestions to help you present your own truthful education, projects,
                  and experience.
                </p>
                <p>
                  Users are responsible for reviewing and verifying all resume text before applying
                  to employers. ResumeSpark AI does not guarantee applicant tracking outcomes or job
                  placement.
                </p>
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#5438E6] text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
