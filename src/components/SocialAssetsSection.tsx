import React, { useState } from 'react';
import { Briefcase, Download, X } from 'lucide-react';

interface SocialCreativeSpec {
  id: string;
  title: string;
  platform: string;
  dimensionsLabel: string;
  width: number;
  height: number;
  filename: string;
  getSvgString: () => string;
}

const CREATIVES: SocialCreativeSpec[] = [
  {
    id: 'instagram-launch',
    title: 'Instagram Launch Post',
    platform: 'Instagram Portrait (4:5)',
    dimensionsLabel: '1080 × 1350 px',
    width: 1080,
    height: 1350,
    filename: 'resumespark-instagram-launch-1080x1350',
    getSvgString: () => `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350" fill="none">
  <defs>
    <linearGradient id="igBg" x1="0" y1="0" x2="1080" y2="1350" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#101440"/>
      <stop offset="65%" stop-color="#1D1A6B"/>
      <stop offset="100%" stop-color="#5438E6"/>
    </linearGradient>
    <radialGradient id="igGlow" cx="0.82" cy="0.18" r="0.45">
      <stop offset="0%" stop-color="#A6F6DB" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#A6F6DB" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1080" height="1350" fill="url(#igBg)"/>
  <rect width="1080" height="1350" fill="url(#igGlow)"/>
  <!-- Brand Logo Mark -->
  <rect x="84" y="84" width="64" height="64" rx="16" fill="#FFFFFF" fill-opacity="0.12" stroke="#A6F6DB" stroke-opacity="0.4"/>
  <path d="M99 98C99 96.8954 99.8954 96 101 96H117L127 106V134C127 135.105 126.105 136 125 136H101C99.8954 136 99 135.105 99 134V98Z" fill="#FFFFFF"/>
  <rect x="105" y="112" width="15" height="3.5" rx="1.75" fill="#5438E6"/>
  <rect x="105" y="120" width="12" height="3" rx="1.5" fill="#101440" fill-opacity="0.35"/>
  <path d="M129 91C129.6 97.5 132.5 100.4 139 101C132.5 101.6 129.6 104.5 129 111C128.4 104.5 125.5 101.6 119 101C125.5 100.4 128.4 97.5 129 91Z" fill="#A6F6DB"/>
  <text x="172" y="127" fill="#FFFFFF" font-family="Manrope, Inter, Arial, sans-serif" font-size="34" font-weight="800">ResumeSpark AI</text>

  <!-- Main Headline -->
  <text x="84" y="290" fill="#A6F6DB" font-family="Inter, Arial, sans-serif" font-size="28" font-weight="700" letter-spacing="2">BUILD SMARTER. APPLY BETTER.</text>
  <text x="84" y="385" fill="#FFFFFF" font-family="Manrope, Inter, Arial, sans-serif" font-size="82" font-weight="800">Meet</text>
  <text x="84" y="480" fill="#FFFFFF" font-family="Manrope, Inter, Arial, sans-serif" font-size="82" font-weight="800">ResumeSpark AI</text>
  <text x="84" y="555" fill="#EDEBFF" font-family="Inter, Arial, sans-serif" font-size="32" font-weight="500">Turn your education, projects, and skills</text>
  <text x="84" y="600" fill="#EDEBFF" font-family="Inter, Arial, sans-serif" font-size="32" font-weight="500">into a clear, structured resume for free.</text>

  <!-- Resume Card Preview -->
  <rect x="84" y="675" width="912" height="510" rx="32" fill="#FFFFFF"/>
  <rect x="132" y="725" width="12" height="72" rx="6" fill="#5438E6"/>
  <text x="166" y="758" fill="#101440" font-family="Manrope, Arial, sans-serif" font-size="34" font-weight="800">Maya Krishnan · Sample Profile</text>
  <text x="166" y="795" fill="#5438E6" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="600">Frontend Software Engineer (Graduate)</text>
  <line x1="132" y1="835" x2="948" y2="835" stroke="#E2E8F0" stroke-width="2"/>
  <text x="132" y="885" fill="#5438E6" font-family="Inter, Arial, sans-serif" font-size="20" font-weight="700">PROJECTS &amp; SKILLS</text>
  <rect x="132" y="910" width="816" height="90" rx="16" fill="#EDEBFF"/>
  <text x="160" y="948" fill="#101440" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="700">Campus Inventory Dashboard</text>
  <text x="160" y="982" fill="#334155" font-family="Inter, Arial, sans-serif" font-size="20">React · TypeScript · Search &amp; Stock Tracking</text>
  <rect x="132" y="1028" width="240" height="56" rx="14" fill="#101440"/>
  <text x="164" y="1064" fill="#A6F6DB" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="700">6 Templates</text>
  <rect x="394" y="1028" width="260" height="56" rx="14" fill="#5438E6"/>
  <text x="428" y="1064" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="700">Free PDF Export</text>
  <rect x="676" y="1028" width="272" height="56" rx="14" fill="#A6F6DB"/>
  <text x="706" y="1064" fill="#101440" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="700">Fresher Friendly</text>

  <text x="84" y="1265" fill="#A6F6DB" font-family="Inter, Arial, sans-serif" font-size="26" font-weight="700">Start Free Today · resumespark.ai</text>
</svg>`,
  },
  {
    id: 'linkedin-educational',
    title: 'LinkedIn Educational Post',
    platform: 'LinkedIn Square (1:1)',
    dimensionsLabel: '1200 × 1200 px',
    width: 1200,
    height: 1200,
    filename: 'resumespark-linkedin-5-mistakes-1200x1200',
    getSvgString: () => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200" fill="none">
  <rect width="1200" height="1200" fill="#EDEBFF"/>
  <rect x="56" y="56" width="1088" height="1088" rx="36" fill="#FFFFFF" stroke="#D8D4FA" stroke-width="3"/>
  <!-- Top Brand Header -->
  <rect x="110" y="105" width="52" height="52" rx="14" fill="#101440"/>
  <path d="M123 117C123 116.448 123.448 116 124 116H136L144 124V146C144 146.552 143.552 147 143 147H124C123.448 147 123 146.552 123 146V117Z" fill="#FFFFFF"/>
  <path d="M146 112C146.4 117 148.6 119.2 153.6 119.6C148.6 120 146.4 122.2 146 127.2C145.6 122.2 143.4 120 138.4 119.6C143.4 119.2 145.6 117 146 112Z" fill="#A6F6DB"/>
  <text x="180" y="142" fill="#101440" font-family="Manrope, Arial, sans-serif" font-size="30" font-weight="800">ResumeSpark AI</text>
  <text x="895" y="140" fill="#5438E6" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="700">CAREER GUIDE</text>

  <!-- Headline -->
  <text x="110" y="245" fill="#101440" font-family="Manrope, Arial, sans-serif" font-size="54" font-weight="800">5 Resume Mistakes</text>
  <text x="110" y="312" fill="#5438E6" font-family="Manrope, Arial, sans-serif" font-size="54" font-weight="800">Freshers Should Avoid</text>

  <!-- 5 Numbered Cards -->
  <rect x="110" y="365" width="980" height="118" rx="20" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="2"/>
  <text x="144" y="418" fill="#5438E6" font-family="Manrope, Arial, sans-serif" font-size="32" font-weight="800">01</text>
  <text x="215" y="416" fill="#101440" font-family="Inter, Arial, sans-serif" font-size="26" font-weight="700">Vague project lines like "Worked on a website"</text>
  <text x="215" y="454" fill="#475569" font-family="Inter, Arial, sans-serif" font-size="22">Name the tools used and specific features you built.</text>

  <rect x="110" y="505" width="980" height="118" rx="20" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="2"/>
  <text x="144" y="558" fill="#5438E6" font-family="Manrope, Arial, sans-serif" font-size="32" font-weight="800">02</text>
  <text x="215" y="556" fill="#101440" font-family="Inter, Arial, sans-serif" font-size="26" font-weight="700">Leaving an empty "Work Experience" block</text>
  <text x="215" y="594" fill="#475569" font-family="Inter, Arial, sans-serif" font-size="22">Lead with education, academic projects, and skills instead.</text>

  <rect x="110" y="645" width="980" height="118" rx="20" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="2"/>
  <text x="144" y="698" fill="#5438E6" font-family="Manrope, Arial, sans-serif" font-size="32" font-weight="800">03</text>
  <text x="215" y="696" fill="#101440" font-family="Inter, Arial, sans-serif" font-size="26" font-weight="700">Missing GitHub, LinkedIn, or portfolio links</text>
  <text x="215" y="734" fill="#475569" font-family="Inter, Arial, sans-serif" font-size="22">Make it effortless for reviewers to verify your work.</text>

  <rect x="110" y="785" width="980" height="118" rx="20" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="2"/>
  <text x="144" y="838" fill="#5438E6" font-family="Manrope, Arial, sans-serif" font-size="32" font-weight="800">04</text>
  <text x="215" y="836" fill="#101440" font-family="Inter, Arial, sans-serif" font-size="26" font-weight="700">Generic summaries with zero focus</text>
  <text x="215" y="874" fill="#475569" font-family="Inter, Arial, sans-serif" font-size="22">State your target role and top 3–4 relevant tools clearly.</text>

  <rect x="110" y="925" width="980" height="118" rx="20" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="2"/>
  <text x="144" y="978" fill="#5438E6" font-family="Manrope, Arial, sans-serif" font-size="32" font-weight="800">05</text>
  <text x="215" y="976" fill="#101440" font-family="Inter, Arial, sans-serif" font-size="26" font-weight="700">Cluttered layouts that bury key skills</text>
  <text x="215" y="1014" fill="#475569" font-family="Inter, Arial, sans-serif" font-size="22">Use clean hierarchy and export a crisp, readable PDF.</text>

  <!-- Footer Strip -->
  <text x="110" y="1100" fill="#5438E6" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="700">Build Smarter. Apply Better. · ResumeSpark AI</text>
</svg>`,
  },
  {
    id: 'promotional-square',
    title: 'Promotional Post',
    platform: 'Square Promo (1:1)',
    dimensionsLabel: '1080 × 1080 px',
    width: 1080,
    height: 1080,
    filename: 'resumespark-promo-1080x1080',
    getSvgString: () => `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080" fill="none">
  <defs>
    <linearGradient id="promoGrad" x1="0" y1="0" x2="1080" y2="1080" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#5438E6"/>
      <stop offset="100%" stop-color="#101440"/>
    </linearGradient>
  </defs>
  <rect width="1080" height="1080" fill="url(#promoGrad)"/>
  <circle cx="960" cy="140" r="240" fill="#A6F6DB" fill-opacity="0.16"/>
  <circle cx="140" cy="960" r="260" fill="#EDEBFF" fill-opacity="0.1"/>

  <text x="90" y="140" fill="#A6F6DB" font-family="Manrope, Arial, sans-serif" font-size="30" font-weight="800">ResumeSpark AI</text>

  <text x="90" y="310" fill="#FFFFFF" font-family="Manrope, Arial, sans-serif" font-size="76" font-weight="800">Create Your Free</text>
  <text x="90" y="400" fill="#A6F6DB" font-family="Manrope, Arial, sans-serif" font-size="76" font-weight="800">Resume Today</text>

  <text x="90" y="485" fill="#EDEBFF" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="500">Guided steps · Live preview · Free PDF export</text>

  <rect x="90" y="560" width="900" height="290" rx="28" fill="#FFFFFF"/>
  <text x="135" y="630" fill="#101440" font-family="Manrope, Arial, sans-serif" font-size="30" font-weight="800">Built for Students, Freshers &amp; Job Seekers</text>
  <text x="135" y="690" fill="#334155" font-family="Inter, Arial, sans-serif" font-size="25">✓ 6 Modern &amp; ATS-Friendly Templates</text>
  <text x="135" y="740" fill="#334155" font-family="Inter, Arial, sans-serif" font-size="25">✓ AI Writing Assistant &amp; Completeness Checker</text>
  <text x="135" y="790" fill="#334155" font-family="Inter, Arial, sans-serif" font-size="25">✓ No Credit Card Required</text>

  <rect x="90" y="905" width="430" height="84" rx="20" fill="#A6F6DB"/>
  <text x="138" y="958" fill="#101440" font-family="Manrope, Arial, sans-serif" font-size="28" font-weight="800">Build My Resume Free →</text>
</svg>`,
  },
];

function downloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const SocialAssetsSection: React.FC = () => {
  const [planOpen, setPlanOpen] = useState(false);

  const handleDownloadSvg = (spec: SocialCreativeSpec) => {
    const svg = spec.getSvgString();
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    downloadBlob(blob, `${spec.filename}.svg`);
  };

  const handleDownloadPng = (spec: SocialCreativeSpec) => {
    const svg = spec.getSvgString();
    const svgBlob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = spec.width;
      canvas.height = spec.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, spec.width, spec.height);
        canvas.toBlob((pngBlob) => {
          if (pngBlob) downloadBlob(pngBlob, `${spec.filename}.png`);
          URL.revokeObjectURL(url);
        }, 'image/png');
      } else {
        URL.revokeObjectURL(url);
      }
    };
    img.src = url;
  };

  return (
    <section
      id="marketing-assets"
      className="py-20 lg:py-24 bg-slate-50/70 dark:bg-[#0D1030]/60 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5438E6] dark:text-[#A6F6DB] mb-2">
              Campaign Kit · Social Media Assets
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#101440] dark:text-white tracking-tight">
              Ready-to-Download Brand Creatives
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 text-base">
              Three original campaign graphics built with ResumeSpark AI typography and colors,
              exportable in SVG or full-resolution PNG.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPlanOpen(true)}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#101440] dark:bg-[#5438E6] text-white hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            <Briefcase className="w-4 h-4 text-[#A6F6DB]" aria-hidden="true" />
            <span>View Acquisition Plan &amp; Targets</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-start">
          {CREATIVES.map((creative) => {
            const encodedSvg = encodeURIComponent(creative.getSvgString());
            return (
              <div
                key={creative.id}
                className="rounded-2xl bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col"
              >
                <div className="bg-slate-100 dark:bg-[#090B24] p-4 flex items-center justify-center border-b border-slate-200 dark:border-slate-800">
                  <img
                    src={`data:image/svg+xml;utf8,${encodedSvg}`}
                    alt={`${creative.title} (${creative.dimensionsLabel})`}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-80 object-contain rounded-xl shadow-sm"
                  />
                </div>

                <div className="p-5 space-y-4">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {creative.platform} · {creative.dimensionsLabel}
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#101440] dark:text-white mt-1">
                      {creative.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleDownloadSvg(creative)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>SVG</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadPng(creative)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#5438E6] hover:bg-[#4429D0] transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>PNG ({creative.width}px)</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* First-Customer Acquisition Plan Modal */}
      {planOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="First-Customer Acquisition Plan"
          className="fixed inset-0 z-50 bg-[#101440]/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-[#111538] rounded-2xl border border-slate-200 dark:border-slate-700 max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-lg text-[#101440] dark:text-white">
                  First-Customer Acquisition Plan (90-Day Launch)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Proposed campaign targets only — not achieved results
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPlanOpen(false)}
                aria-label="Close acquisition plan"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-sm text-slate-700 dark:text-slate-300">
              {[
                {
                  num: '01',
                  title: 'College Placement Cell Partnerships',
                  how: 'Provide university Training & Placement offices a zero-paywall tool for pre-placement formatting.',
                  target: 'Proposed Target: 10 campus partners · 1,500 student drafts created.',
                },
                {
                  num: '02',
                  title: 'Instagram Educational Content',
                  how: 'Publish 3 reels and 2 Before/After project-bullet carousels weekly.',
                  target: 'Proposed Target: 25,000 organic impressions · 1,200 saves · 4% bio CTR.',
                },
                {
                  num: '03',
                  title: 'LinkedIn Marketing for Fresh Graduates',
                  how: 'Share weekly educational breakdowns ("5 Resume Mistakes Freshers Should Avoid") to student communities.',
                  target: 'Proposed Target: 40,000 impressions · 800 direct template visits.',
                },
                {
                  num: '04',
                  title: 'Student Referral Campaigns',
                  how: 'Prompt graduates exporting PDFs to share the free builder with study groups and hackathon peers.',
                  target: 'Proposed Target: 15% peer-share rate · 300+ referred sessions.',
                },
                {
                  num: '05',
                  title: 'Free Resume Review Workshops',
                  how: 'Host bi-weekly 45-minute live workshops turning semester projects into clear resume bullets.',
                  target: 'Proposed Target: 6 sessions · 50+ attendees each · 60% live completion.',
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1"
                >
                  <div className="font-display font-bold text-[#101440] dark:text-white">
                    {item.num}. {item.title}
                  </div>
                  <p className="text-xs leading-relaxed">{item.how}</p>
                  <p className="text-xs font-semibold text-[#5438E6] dark:text-[#A6F6DB]">
                    {item.target}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
