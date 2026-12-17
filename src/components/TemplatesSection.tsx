import React, { useState } from 'react';
import { Check, Download, Eye, X } from 'lucide-react';
import { ACCENT_SWATCHES, RESUME_TEMPLATES } from '../data/templates';
import { SAMPLE_RESUME } from '../data/sampleResume';
import { ResumeData, TemplateId } from '../types/resume';
import { ResumePreview } from './ResumePreview';
import { downloadResumePdf } from '../utils/pdfExport';

interface TemplatesSectionProps {
  activeTemplate: TemplateId;
  accentColor: string;
  userResume: ResumeData;
  onSelectTemplate: (id: TemplateId, defaultAccent: string) => void;
  onAccentChange: (hex: string) => void;
}

export const TemplatesSection: React.FC<TemplatesSectionProps> = ({
  activeTemplate,
  accentColor,
  userResume,
  onSelectTemplate,
  onAccentChange,
}) => {
  const [previewModalTemplate, setPreviewModalTemplate] = useState<TemplateId | null>(null);
  const [useLiveDataInPreview, setUseLiveDataInPreview] = useState(false);

  const hasUserData = Boolean(
    userResume.personal.fullName.trim() ||
      userResume.summary.trim() ||
      userResume.skills.length > 0
  );

  const previewData = useLiveDataInPreview && hasUserData ? userResume : SAMPLE_RESUME;
  const activeModalConfig = RESUME_TEMPLATES.find((t) => t.id === previewModalTemplate);

  return (
    <section id="templates" className="py-20 lg:py-24 bg-white dark:bg-[#090B24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5438E6] dark:text-[#A6F6DB] mb-2">
              Six Structured Designs
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#101440] dark:text-white tracking-tight">
              Resume Templates Built for Clarity
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 text-base">
              Preview any design, customize its accent color, and switch layouts anytime without
              losing your entered information.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
              Accent Color:
            </span>
            <div className="flex items-center gap-2">
              {ACCENT_SWATCHES.map((swatch) => (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => onAccentChange(swatch.hex)}
                  aria-label={`Set accent color to ${swatch.name}`}
                  title={swatch.name}
                  style={{ backgroundColor: swatch.hex }}
                  className={`w-7 h-7 rounded-full transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#5438E6] ${
                    accentColor.toLowerCase() === swatch.hex.toLowerCase()
                      ? 'ring-2 ring-offset-2 ring-[#5438E6] scale-110'
                      : 'hover:scale-105'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {RESUME_TEMPLATES.map((tpl) => {
            const isSelected = activeTemplate === tpl.id;
            const cardAccent = isSelected ? accentColor : tpl.defaultAccent;

            return (
              <div
                key={tpl.id}
                className={`group rounded-2xl border overflow-hidden flex flex-col transition-all duration-200 ${
                  isSelected
                    ? 'border-[#5438E6] dark:border-[#A6F6DB] shadow-md bg-white dark:bg-[#111538]'
                    : 'border-slate-200 dark:border-slate-800 hover:border-[#5438E6]/60 bg-white dark:bg-[#111538]'
                }`}
              >
                {/* Live scaled resume preview container */}
                <div className="relative h-72 bg-slate-100 dark:bg-[#0D1030] overflow-hidden p-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="origin-top-left scale-[0.44] w-[227%] pointer-events-none select-none">
                    <ResumePreview
                      data={hasUserData ? userResume : SAMPLE_RESUME}
                      templateId={tpl.id}
                      accentColor={cardAccent}
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-100 via-slate-100/80 to-transparent dark:from-[#0D1030] dark:via-[#0D1030]/80 pointer-events-none" />

                  {isSelected && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#5438E6] text-white text-[11px] font-semibold shadow-sm">
                      <Check className="w-3 h-3" aria-hidden="true" />
                      Active
                    </span>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {tpl.category} · {tpl.bestFor}
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#101440] dark:text-white mt-1">
                      {tpl.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {tpl.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPreviewModalTemplate(tpl.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Preview</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectTemplate(tpl.id, tpl.defaultAccent)}
                      className="flex-1 inline-flex items-center justify-center px-3 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#5438E6] hover:bg-[#4429D0] transition-colors whitespace-nowrap"
                    >
                      Use Template
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full Template Preview Modal */}
      {previewModalTemplate && activeModalConfig && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeModalConfig.name} template preview`}
          className="fixed inset-0 z-50 bg-[#101440]/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-[#111538] rounded-2xl border border-slate-200 dark:border-slate-700 max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display font-bold text-lg text-[#101440] dark:text-white">
                  {activeModalConfig.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {useLiveDataInPreview && hasUserData
                    ? 'Showing your entered resume details'
                    : 'Showing sample candidate data (Maya Krishnan)'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {hasUserData && (
                  <button
                    type="button"
                    onClick={() => setUseLiveDataInPreview((v) => !v)}
                    className="px-3 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    {useLiveDataInPreview ? 'Show Sample Data' : 'Show My Draft'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    downloadResumePdf(
                      previewData,
                      previewModalTemplate,
                      previewModalTemplate === activeTemplate
                        ? accentColor
                        : activeModalConfig.defaultAccent
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSelectTemplate(previewModalTemplate, activeModalConfig.defaultAccent);
                    setPreviewModalTemplate(null);
                  }}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#5438E6] hover:bg-[#4429D0]"
                >
                  Use Template
                </button>

                <button
                  type="button"
                  onClick={() => setPreviewModalTemplate(null)}
                  aria-label="Close template preview"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-100 dark:bg-[#090B24]">
              <div className="max-w-[740px] mx-auto">
                <ResumePreview
                  data={previewData}
                  templateId={previewModalTemplate}
                  accentColor={
                    previewModalTemplate === activeTemplate
                      ? accentColor
                      : activeModalConfig.defaultAccent
                  }
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
