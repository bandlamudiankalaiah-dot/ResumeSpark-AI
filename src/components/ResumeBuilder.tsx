import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Plus,
  Printer,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { ACCENT_SWATCHES, RESUME_TEMPLATES } from '../data/templates';
import { EMPTY_RESUME, SAMPLE_RESUME } from '../data/sampleResume';
import { PersonalInfo, ResumeData, TemplateId } from '../types/resume';
import { downloadResumePdf } from '../utils/pdfExport';
import { analyzeResume } from '../utils/resumeAnalyzer';
import { AiAssistantPanel } from './AiAssistantPanel';
import { ResumeAnalysisPanel } from './ResumeAnalysisPanel';
import { ResumePreview } from './ResumePreview';

const personalSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name (at least 2 characters).'),
  title: z.string().trim().min(2, 'Please enter a professional title or target role.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim(),
  location: z.string().trim(),
  linkedin: z.string().trim(),
  github: z.string().trim(),
  portfolio: z.string().trim(),
});

const STEPS = [
  'Personal Info',
  'Summary',
  'Education',
  'Experience',
  'Skills',
  'Projects',
  'Certifications',
  'Languages',
  'Review & Download',
];

interface ResumeBuilderProps {
  resume: ResumeData;
  setResume: React.Dispatch<React.SetStateAction<ResumeData>>;
  activeTemplate: TemplateId;
  setActiveTemplate: (id: TemplateId) => void;
  accentColor: string;
  setAccentColor: (hex: string) => void;
  saveDraftEnabled: boolean;
  setSaveDraftEnabled: (enabled: boolean) => void;
  aiConfigured: boolean;
  initialRightTab?: 'preview' | 'ai' | 'analysis';
  onCloseBuilder: () => void;
}

export const ResumeBuilder: React.FC<ResumeBuilderProps> = ({
  resume,
  setResume,
  activeTemplate,
  setActiveTemplate,
  accentColor,
  setAccentColor,
  saveDraftEnabled,
  setSaveDraftEnabled,
  aiConfigured,
  initialRightTab = 'preview',
  onCloseBuilder,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [rightTab, setRightTab] = useState<'preview' | 'ai' | 'analysis'>(initialRightTab);
  const [mobileView, setMobileView] = useState<'form' | 'preview'>('form');
  const [skillInput, setSkillInput] = useState('');
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [draftStatusMsg, setDraftStatusMsg] = useState<string | null>(null);

  const {
    register,
    formState: { errors },
    trigger,
    reset: resetPersonalForm,
  } = useForm<PersonalInfo>({
    resolver: zodResolver(personalSchema),
    mode: 'onChange',
    defaultValues: resume.personal,
  });

  useEffect(() => {
    setRightTab(initialRightTab);
  }, [initialRightTab]);

  const updatePersonalField = (field: keyof PersonalInfo, value: string) => {
    setResume((prev) => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }));
  };

  const registerPersonalField = (field: keyof PersonalInfo) =>
    register(field, {
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        updatePersonalField(field, e.target.value),
    });

  const handleNext = async () => {
    if (currentStep === 0) {
      const ok = await trigger();
      if (!ok) return;
    }
    setCurrentStep((s) => Math.min(STEPS.length - 1, s + 1));
  };

  const handlePrev = () => {
    setCurrentStep((s) => Math.max(0, s - 1));
  };

  const handleLoadSample = () => {
    setResume(SAMPLE_RESUME);
    resetPersonalForm(SAMPLE_RESUME.personal);
    setDraftStatusMsg('Loaded sample candidate data (Maya Krishnan).');
    setTimeout(() => setDraftStatusMsg(null), 3500);
  };

  const handleConfirmReset = () => {
    setResume(EMPTY_RESUME);
    resetPersonalForm(EMPTY_RESUME.personal);
    setConfirmResetOpen(false);
    setCurrentStep(0);
    setDraftStatusMsg('Form cleared.');
    setTimeout(() => setDraftStatusMsg(null), 3000);
  };

  const handleAddSkill = () => {
    const parts = skillInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length === 0) return;
    setResume((prev) => {
      const existing = new Set(prev.skills.map((s) => s.toLowerCase()));
      const additions = parts.filter((p) => !existing.has(p.toLowerCase()));
      return { ...prev, skills: [...prev.skills, ...additions] };
    });
    setSkillInput('');
  };

  const analysis = analyzeResume(resume);
  const progressPercent = Math.round(((currentStep + 1) / STEPS.length) * 100);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090B24] flex flex-col">
      {/* Builder Top Toolbar */}
      <header className="no-print sticky top-0 z-30 bg-white/95 dark:bg-[#0D1030]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 py-3">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onCloseBuilder}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </button>
            <div className="hidden md:block">
              <div className="text-sm font-display font-bold text-[#101440] dark:text-white">
                ResumeSpark AI Builder
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Step {currentStep + 1} of {STEPS.length} · {STEPS[currentStep]}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Template Selector */}
            <select
              aria-label="Select resume template"
              value={activeTemplate}
              onChange={(e) => setActiveTemplate(e.target.value as TemplateId)}
              className="px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
            >
              {RESUME_TEMPLATES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>

            {/* Accent Color Dots */}
            <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111538]">
              {ACCENT_SWATCHES.map((sw) => (
                <button
                  key={sw.hex}
                  type="button"
                  onClick={() => setAccentColor(sw.hex)}
                  aria-label={`Accent ${sw.name}`}
                  style={{ backgroundColor: sw.hex }}
                  className={`w-4 h-4 rounded-full ${
                    accentColor.toLowerCase() === sw.hex.toLowerCase()
                      ? 'ring-2 ring-offset-1 ring-[#5438E6]'
                      : ''
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setSaveDraftEnabled(!saveDraftEnabled)}
              title="Toggle optional LocalStorage draft saving"
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                saveDraftEnabled
                  ? 'bg-[#EDEBFF] dark:bg-[#5438E6]/25 border-[#5438E6]/40 text-[#5438E6] dark:text-[#A6F6DB]'
                  : 'bg-white dark:bg-[#111538] border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Save className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">
                {saveDraftEnabled ? 'Draft Auto-Save On' : 'Save Draft Off'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleLoadSample}
              className="px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111538] text-[#101440] dark:text-slate-200 hover:border-[#5438E6] transition-colors whitespace-nowrap"
            >
              Load Sample
            </button>

            <button
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111538] text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111538] text-[#101440] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={() => downloadResumePdf(resume, activeTemplate, accentColor)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#5438E6] hover:bg-[#4429D0] shadow-sm transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {/* Mobile Form/Preview Switcher */}
        <div className="lg:hidden mt-3 flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setMobileView('form')}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold ${
              mobileView === 'form'
                ? 'bg-white dark:bg-[#111538] text-[#101440] dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Edit Form
          </button>
          <button
            type="button"
            onClick={() => setMobileView('preview')}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold ${
              mobileView === 'preview'
                ? 'bg-white dark:bg-[#111538] text-[#101440] dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Preview & Tools
          </button>
        </div>
      </header>

      {draftStatusMsg && (
        <div className="no-print bg-[#101440] text-[#A6F6DB] text-xs font-medium text-center py-2 px-4">
          {draftStatusMsg}
        </div>
      )}

      {/* Split-Screen Workspace */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 sm:p-6">
        {/* Left Pane: 9-Step Form */}
        <section
          aria-label="Resume Editor Form"
          className={`no-print lg:col-span-6 flex flex-col bg-white dark:bg-[#111538] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden ${
            mobileView === 'form' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          {/* Progress Header & Stepper Pills */}
          <div className="p-5 border-b border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#101440] dark:text-white">
                Step {currentStep + 1} of {STEPS.length}: {STEPS[currentStep]}
              </span>
              <span className="font-mono-tabular font-semibold text-[#5438E6] dark:text-[#A6F6DB]">
                {progressPercent}%
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                style={{ width: `${progressPercent}%` }}
                className="h-full bg-[#5438E6] dark:bg-[#A6F6DB] transition-all duration-300"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {STEPS.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setCurrentStep(idx)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    idx === currentStep
                      ? 'bg-[#5438E6] text-white'
                      : idx < currentStep
                      ? 'bg-[#EDEBFF] dark:bg-[#5438E6]/25 text-[#5438E6] dark:text-[#A6F6DB]'
                      : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-[#101440] dark:hover:text-white'
                  }`}
                >
                  {idx + 1}. {label}
                </button>
              ))}
            </div>
          </div>

          {/* Step Body */}
          <div className="flex-1 p-5 sm:p-6 overflow-y-auto space-y-5">
            {/* Step 1: Personal Information */}
            {currentStep === 0 && (
              <div className="space-y-4">
                <div>
                  <h2 className="font-display font-bold text-lg text-[#101440] dark:text-white">
                    Personal Information
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Add your header contact details and relevant portfolio links.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                      Full Name *
                    </label>
                    <input
                      {...registerPersonalField('fullName')}
                      placeholder="e.g., Maya Krishnan"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5438E6]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-rose-600">{errors.fullName.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                      Professional Title *
                    </label>
                    <input
                      {...registerPersonalField('title')}
                      placeholder="e.g., Frontend Developer (Fresher)"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5438E6]"
                    />
                    {errors.title && (
                      <p className="mt-1 text-xs text-rose-600">{errors.title.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                      Email Address *
                    </label>
                    <input
                      {...registerPersonalField('email')}
                      type="email"
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5438E6]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                      Phone Number
                    </label>
                    <input
                      {...registerPersonalField('phone')}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5438E6]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                      Location
                    </label>
                    <input
                      {...registerPersonalField('location')}
                      placeholder="City, Country"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5438E6]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                      LinkedIn URL
                    </label>
                    <input
                      {...registerPersonalField('linkedin')}
                      placeholder="linkedin.com/in/yourname"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5438E6]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                      GitHub URL
                    </label>
                    <input
                      {...registerPersonalField('github')}
                      placeholder="github.com/yourname"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5438E6]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                      Portfolio URL
                    </label>
                    <input
                      {...registerPersonalField('portfolio')}
                      placeholder="yourportfolio.dev"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5438E6]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Professional Summary */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display font-bold text-lg text-[#101440] dark:text-white">
                      Professional Summary
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Summarize your background, technical focus, and what you aim to contribute in
                      2–4 crisp sentences.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRightTab('ai')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#EDEBFF] dark:bg-[#5438E6]/25 text-[#5438E6] dark:text-[#A6F6DB] shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open AI Writer</span>
                  </button>
                </div>

                <textarea
                  rows={6}
                  value={resume.summary}
                  onChange={(e) => setResume((p) => ({ ...p, summary: e.target.value }))}
                  placeholder="Write a concise overview of your degree, skills, and project focus..."
                  className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5438E6]"
                />
                <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                  {resume.summary.length} characters (recommended: 120–450)
                </div>
              </div>
            )}

            {/* Step 3: Education */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display font-bold text-lg text-[#101440] dark:text-white">
                      Education
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Add your degrees, diplomas, or relevant coursework.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setResume((p) => ({
                        ...p,
                        education: [
                          ...p.education,
                          {
                            id: `edu-${Date.now()}`,
                            degree: '',
                            college: '',
                            startYear: '',
                            endYear: '',
                            grade: '',
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#5438E6] text-white hover:bg-[#4429D0]"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add Education</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {resume.education.map((edu, index) => (
                    <div
                      key={edu.id}
                      className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#5438E6] dark:text-[#A6F6DB]">
                          Education #{index + 1}
                        </span>
                        {resume.education.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setResume((p) => ({
                                ...p,
                                education: p.education.filter((item) => item.id !== edu.id),
                              }))
                            }
                            aria-label="Remove education entry"
                            className="text-xs text-rose-600 hover:underline inline-flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          value={edu.degree}
                          onChange={(e) =>
                            setResume((p) => ({
                              ...p,
                              education: p.education.map((item) =>
                                item.id === edu.id ? { ...item, degree: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="Degree (e.g., B.Tech Computer Science)"
                          className="sm:col-span-2 px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
                        />
                        <input
                          value={edu.college}
                          onChange={(e) =>
                            setResume((p) => ({
                              ...p,
                              education: p.education.map((item) =>
                                item.id === edu.id ? { ...item, college: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="College / University Name"
                          className="sm:col-span-2 px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
                        />
                        <input
                          value={edu.startYear}
                          onChange={(e) =>
                            setResume((p) => ({
                              ...p,
                              education: p.education.map((item) =>
                                item.id === edu.id ? { ...item, startYear: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="Start Year (e.g., 2022)"
                          className="px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
                        />
                        <input
                          value={edu.endYear}
                          onChange={(e) =>
                            setResume((p) => ({
                              ...p,
                              education: p.education.map((item) =>
                                item.id === edu.id ? { ...item, endYear: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="End Year (e.g., 2026)"
                          className="px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
                        />
                        <input
                          value={edu.grade}
                          onChange={(e) =>
                            setResume((p) => ({
                              ...p,
                              education: p.education.map((item) =>
                                item.id === edu.id ? { ...item, grade: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="CGPA or Percentage (e.g., 8.7 CGPA)"
                          className="sm:col-span-2 px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Work Experience (with Fresher Skip option) */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display font-bold text-lg text-[#101440] dark:text-white">
                      Work Experience & Internships
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Add full-time roles or internships—or skip if you are applying as a fresher.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setResume((p) => ({
                        ...p,
                        isFresher: false,
                        experience: [
                          ...p.experience,
                          {
                            id: `exp-${Date.now()}`,
                            company: '',
                            jobTitle: '',
                            startDate: '',
                            endDate: '',
                            current: false,
                            responsibilities: '',
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#5438E6] text-white hover:bg-[#4429D0]"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add Experience</span>
                  </button>
                </div>

                <label className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#EDEBFF]/60 dark:bg-[#171B44] border border-[#5438E6]/25 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={resume.isFresher}
                    onChange={(e) =>
                      setResume((p) => ({ ...p, isFresher: e.target.checked }))
                    }
                    className="w-4 h-4 accent-[#5438E6] rounded"
                  />
                  <span className="text-xs font-medium text-[#101440] dark:text-slate-200">
                    I am a student / fresher with no formal work experience (focus scoring on
                    projects & education)
                  </span>
                </label>

                {resume.experience.length === 0 ? (
                  <div className="p-6 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center text-xs text-slate-500 dark:text-slate-400">
                    No experience added yet. You can proceed straight to Skills & Projects, or
                    click "Add Experience" to list an internship or job.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {resume.experience.map((exp, idx) => (
                      <div
                        key={exp.id}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#5438E6] dark:text-[#A6F6DB]">
                            Experience #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setResume((p) => ({
                                ...p,
                                experience: p.experience.filter((item) => item.id !== exp.id),
                              }))
                            }
                            className="text-xs text-rose-600 hover:underline inline-flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            value={exp.company}
                            onChange={(e) =>
                              setResume((p) => ({
                                ...p,
                                experience: p.experience.map((item) =>
                                  item.id === exp.id ? { ...item, company: e.target.value } : item
                                ),
                              }))
                            }
                            placeholder="Company Name"
                            className="px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
                          />
                          <input
                            value={exp.jobTitle}
                            onChange={(e) =>
                              setResume((p) => ({
                                ...p,
                                experience: p.experience.map((item) =>
                                  item.id === exp.id ? { ...item, jobTitle: e.target.value } : item
                                ),
                              }))
                            }
                            placeholder="Job Title / Intern Role"
                            className="px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
                          />
                          <input
                            value={exp.startDate}
                            onChange={(e) =>
                              setResume((p) => ({
                                ...p,
                                experience: p.experience.map((item) =>
                                  item.id === exp.id ? { ...item, startDate: e.target.value } : item
                                ),
                              }))
                            }
                            placeholder="Start Date (e.g., May 2025)"
                            className="px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
                          />
                          <input
                            value={exp.endDate}
                            disabled={exp.current}
                            onChange={(e) =>
                              setResume((p) => ({
                                ...p,
                                experience: p.experience.map((item) =>
                                  item.id === exp.id ? { ...item, endDate: e.target.value } : item
                                ),
                              }))
                            }
                            placeholder={exp.current ? 'Present' : 'End Date (e.g., Jul 2025)'}
                            className="px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white disabled:opacity-50"
                          />
                        </div>

                        <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                          <input
                            type="checkbox"
                            checked={exp.current}
                            onChange={(e) =>
                              setResume((p) => ({
                                ...p,
                                experience: p.experience.map((item) =>
                                  item.id === exp.id ? { ...item, current: e.target.checked } : item
                                ),
                              }))
                            }
                            className="accent-[#5438E6]"
                          />
                          <span>Currently working here</span>
                        </label>

                        <textarea
                          rows={4}
                          value={exp.responsibilities}
                          onChange={(e) =>
                            setResume((p) => ({
                              ...p,
                              experience: p.experience.map((item) =>
                                item.id === exp.id
                                  ? { ...item, responsibilities: e.target.value }
                                  : item
                              ),
                            }))
                          }
                          placeholder="- Built reusable UI components&#10;- Collaborated with engineering team on feature delivery"
                          className="w-full px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Step 5: Technical Skills */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display font-bold text-lg text-[#101440] dark:text-white">
                      Technical Skills
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Add languages, frameworks, and tools. Separate multiple skills with commas.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRightTab('ai')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#EDEBFF] dark:bg-[#5438E6]/25 text-[#5438E6] dark:text-[#A6F6DB] shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Suggest Skills</span>
                  </button>
                </div>

                <div className="flex gap-2">
                  <input
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddSkill();
                      }
                    }}
                    placeholder="e.g., React, TypeScript, SQL"
                    className="flex-1 px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5438E6]"
                  />
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#5438E6] hover:bg-[#4429D0] text-white"
                  >
                    Add
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {resume.skills.length === 0 ? (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      No skill tags added yet.
                    </p>
                  ) : (
                    resume.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-[#EDEBFF] dark:bg-[#5438E6]/25 text-[#101440] dark:text-white border border-[#5438E6]/20"
                      >
                        <span>{skill}</span>
                        <button
                          type="button"
                          aria-label={`Remove ${skill}`}
                          onClick={() =>
                            setResume((p) => ({
                              ...p,
                              skills: p.skills.filter((s) => s !== skill),
                            }))
                          }
                          className="text-slate-500 hover:text-rose-600"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </span>
                    ))
                  )}
                </div>

                {/* Popular quick-add skill buttons */}
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-2">
                    Quick Add Popular Skills:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'JavaScript',
                      'TypeScript',
                      'React.js',
                      'Python',
                      'Java',
                      'SQL',
                      'Tailwind CSS',
                      'Node.js',
                      'Git & GitHub',
                      'Figma',
                      'Communication',
                      'Problem Solving',
                    ].map((preset) => {
                      const hasSkill = resume.skills.some(
                        (s) => s.toLowerCase() === preset.toLowerCase()
                      );
                      return (
                        <button
                          key={preset}
                          type="button"
                          disabled={hasSkill}
                          onClick={() =>
                            setResume((p) => ({ ...p, skills: [...p.skills, preset] }))
                          }
                          className="px-2.5 py-1 rounded-lg text-[11px] font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-[#5438E6] disabled:opacity-40 transition-colors"
                        >
                          {hasSkill ? `✓ ${preset}` : `+ ${preset}`}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Step 6: Projects */}
            {currentStep === 5 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display font-bold text-lg text-[#101440] dark:text-white">
                      Projects
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Showcase academic, personal, or hackathon projects with concrete features.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setResume((p) => ({
                        ...p,
                        projects: [
                          ...p.projects,
                          {
                            id: `proj-${Date.now()}`,
                            name: '',
                            technologies: '',
                            description: '',
                            githubUrl: '',
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#5438E6] text-white hover:bg-[#4429D0]"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add Project</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {resume.projects.map((proj, idx) => (
                    <div
                      key={proj.id}
                      className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#5438E6] dark:text-[#A6F6DB]">
                          Project #{idx + 1}
                        </span>
                        {resume.projects.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setResume((p) => ({
                                ...p,
                                projects: p.projects.filter((item) => item.id !== proj.id),
                              }))
                            }
                            className="text-xs text-rose-600 hover:underline inline-flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>

                      <input
                        value={proj.name}
                        onChange={(e) =>
                          setResume((p) => ({
                            ...p,
                            projects: p.projects.map((item) =>
                              item.id === proj.id ? { ...item, name: e.target.value } : item
                            ),
                          }))
                        }
                        placeholder="Project Name"
                        className="w-full px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
                      />
                      <input
                        value={proj.technologies}
                        onChange={(e) =>
                          setResume((p) => ({
                            ...p,
                            projects: p.projects.map((item) =>
                              item.id === proj.id
                                ? { ...item, technologies: e.target.value }
                                : item
                            ),
                          }))
                        }
                        placeholder="Technologies Used (e.g., React, Node.js, PostgreSQL)"
                        className="w-full px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
                      />
                      <textarea
                        rows={3}
                        value={proj.description}
                        onChange={(e) =>
                          setResume((p) => ({
                            ...p,
                            projects: p.projects.map((item) =>
                              item.id === proj.id
                                ? { ...item, description: e.target.value }
                                : item
                            ),
                          }))
                        }
                        placeholder="Describe what you built and the core features implemented..."
                        className="w-full px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
                      />
                      <input
                        value={proj.githubUrl}
                        onChange={(e) =>
                          setResume((p) => ({
                            ...p,
                            projects: p.projects.map((item) =>
                              item.id === proj.id ? { ...item, githubUrl: e.target.value } : item
                            ),
                          }))
                        }
                        placeholder="GitHub Link (optional)"
                        className="w-full px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 7: Certifications */}
            {currentStep === 6 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display font-bold text-lg text-[#101440] dark:text-white">
                      Certifications
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Include verified courses, cloud badges, or industry credentials.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setResume((p) => ({
                        ...p,
                        certifications: [
                          ...p.certifications,
                          { id: `cert-${Date.now()}`, name: '', issuer: '', year: '' },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#5438E6] text-white hover:bg-[#4429D0]"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add Certification</span>
                  </button>
                </div>

                {resume.certifications.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400 p-5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center">
                    No certifications added yet. Click "Add Certification" or continue to Languages.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {resume.certifications.map((cert) => (
                      <div
                        key={cert.id}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center"
                      >
                        <input
                          value={cert.name}
                          onChange={(e) =>
                            setResume((p) => ({
                              ...p,
                              certifications: p.certifications.map((c) =>
                                c.id === cert.id ? { ...c, name: e.target.value } : c
                              ),
                            }))
                          }
                          placeholder="Certification Name"
                          className="sm:col-span-5 px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
                        />
                        <input
                          value={cert.issuer}
                          onChange={(e) =>
                            setResume((p) => ({
                              ...p,
                              certifications: p.certifications.map((c) =>
                                c.id === cert.id ? { ...c, issuer: e.target.value } : c
                              ),
                            }))
                          }
                          placeholder="Issuer (e.g., Coursera)"
                          className="sm:col-span-4 px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
                        />
                        <input
                          value={cert.year}
                          onChange={(e) =>
                            setResume((p) => ({
                              ...p,
                              certifications: p.certifications.map((c) =>
                                c.id === cert.id ? { ...c, year: e.target.value } : c
                              ),
                            }))
                          }
                          placeholder="Year"
                          className="sm:col-span-2 px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
                        />
                        <button
                          type="button"
                          aria-label="Remove certification"
                          onClick={() =>
                            setResume((p) => ({
                              ...p,
                              certifications: p.certifications.filter((c) => c.id !== cert.id),
                            }))
                          }
                          className="sm:col-span-1 text-rose-600 flex justify-center"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Step 8: Languages */}
            {currentStep === 7 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display font-bold text-lg text-[#101440] dark:text-white">
                      Languages
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      List spoken or written languages along with proficiency level.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setResume((p) => ({
                        ...p,
                        languages: [
                          ...p.languages,
                          { id: `lang-${Date.now()}`, name: '', proficiency: 'Fluent' },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#5438E6] text-white hover:bg-[#4429D0]"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add Language</span>
                  </button>
                </div>

                {resume.languages.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400 p-5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center">
                    No languages added yet. Click "Add Language" or proceed to Review & Download.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {resume.languages.map((lang) => (
                      <div
                        key={lang.id}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center"
                      >
                        <input
                          value={lang.name}
                          onChange={(e) =>
                            setResume((p) => ({
                              ...p,
                              languages: p.languages.map((l) =>
                                l.id === lang.id ? { ...l, name: e.target.value } : l
                              ),
                            }))
                          }
                          placeholder="Language (e.g., English)"
                          className="sm:col-span-6 px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
                        />
                        <select
                          aria-label="Language proficiency"
                          value={lang.proficiency}
                          onChange={(e) =>
                            setResume((p) => ({
                              ...p,
                              languages: p.languages.map((l) =>
                                l.id === lang.id ? { ...l, proficiency: e.target.value } : l
                              ),
                            }))
                          }
                          className="sm:col-span-5 px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
                        >
                          <option value="Native">Native</option>
                          <option value="Fluent">Fluent</option>
                          <option value="Professional">Professional</option>
                          <option value="Conversational">Conversational</option>
                          <option value="Basic">Basic</option>
                        </select>
                        <button
                          type="button"
                          aria-label="Remove language"
                          onClick={() =>
                            setResume((p) => ({
                              ...p,
                              languages: p.languages.filter((l) => l.id !== lang.id),
                            }))
                          }
                          className="sm:col-span-1 text-rose-600 flex justify-center"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Step 9: Review & Download */}
            {currentStep === 8 && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display font-bold text-lg text-[#101440] dark:text-white">
                    Review & Download
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Inspect your completeness score, switch templates if needed, and export your
                    resume as a clean PDF.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#EDEBFF]/80 dark:bg-[#171B44] border border-[#5438E6]/25 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-[#5438E6] dark:text-[#A6F6DB]">
                      Current Completeness
                    </div>
                    <div className="font-mono-tabular text-2xl font-extrabold text-[#101440] dark:text-white">
                      {analysis.score}%
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setRightTab('analysis');
                      setMobileView('preview');
                    }}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#101440] text-[#5438E6] dark:text-[#A6F6DB] border border-[#5438E6]/25"
                  >
                    View Full Analysis
                  </button>
                </div>

                {/* Section Checklist with 1-click jump */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2.5">
                  <div className="text-xs font-bold text-[#101440] dark:text-white">
                    Pre-Download Section Checklist
                  </div>
                  <div className="divide-y divide-slate-200/70 dark:divide-slate-800 text-xs">
                    {analysis.breakdown.map((item, idx) => {
                      const stepMap = [0, 1, 2, resume.isFresher ? 5 : 3, 4, 6];
                      const jumpIdx = stepMap[idx] ?? 0;
                      return (
                        <div key={item.category} className="py-2 flex items-center justify-between gap-2">
                          <div>
                            <span className="font-semibold text-[#101440] dark:text-slate-100">
                              {item.category}
                            </span>
                            <span className="ml-2 font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
                              ({item.earned}/{item.max})
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setCurrentStep(jumpIdx)}
                            className="text-[11px] font-semibold text-[#5438E6] dark:text-[#A6F6DB] hover:underline shrink-0"
                          >
                            {item.status === 'complete' ? 'Edit' : 'Complete →'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => downloadResumePdf(resume, activeTemplate, accentColor)}
                    className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-semibold text-white bg-[#5438E6] hover:bg-[#4429D0] shadow-sm transition-colors"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download Professional PDF</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <Printer className="w-4 h-4" aria-hidden="true" />
                    <span>Print Resume</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Step Footer Navigation */}
          <div className="p-4 sm:px-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            {currentStep < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#5438E6] hover:bg-[#4429D0] text-white"
              >
                <span>Next Step</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => downloadResumePdf(resume, activeTemplate, accentColor)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#101440] dark:bg-[#5438E6] text-white"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Export PDF</span>
              </button>
            )}
          </div>
        </section>

        {/* Right Pane: Real-Time Preview / AI Assistant / Resume Analysis */}
        <section
          aria-label="Live Resume Preview and Tools"
          className={`lg:col-span-6 flex flex-col gap-4 ${
            mobileView === 'preview' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          <div className="no-print flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setRightTab('preview')}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                rightTab === 'preview'
                  ? 'bg-[#5438E6] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#101440] dark:hover:text-white'
              }`}
            >
              Live Preview
            </button>
            <button
              type="button"
              onClick={() => setRightTab('ai')}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                rightTab === 'ai'
                  ? 'bg-[#5438E6] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#101440] dark:hover:text-white'
              }`}
            >
              AI Writing Assistant
            </button>
            <button
              type="button"
              onClick={() => setRightTab('analysis')}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                rightTab === 'analysis'
                  ? 'bg-[#5438E6] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#101440] dark:hover:text-white'
              }`}
            >
              Analysis ({analysis.score}%)
            </button>
          </div>

          <div className={rightTab === 'preview' ? 'print-only-resume block' : 'hidden'}>
            <ResumePreview
              data={resume}
              templateId={activeTemplate}
              accentColor={accentColor}
            />
          </div>

          {rightTab === 'ai' && (
            <div className="no-print">
              <AiAssistantPanel
                resume={resume}
                aiConfigured={aiConfigured}
                onApplySummary={(text) => setResume((p) => ({ ...p, summary: text }))}
                onApplyProject={(projId, text) =>
                  setResume((p) => ({
                    ...p,
                    projects: p.projects.map((pr) =>
                      pr.id === projId ? { ...pr, description: text } : pr
                    ),
                  }))
                }
                onApplyExperience={(expId, text) =>
                  setResume((p) => ({
                    ...p,
                    experience: p.experience.map((ex) =>
                      ex.id === expId ? { ...ex, responsibilities: text } : ex
                    ),
                  }))
                }
                onAddSkills={(newSkills) =>
                  setResume((p) => {
                    const existing = new Set(p.skills.map((s) => s.toLowerCase()));
                    const toAdd = newSkills.filter((s) => !existing.has(s.toLowerCase()));
                    return { ...p, skills: [...p.skills, ...toAdd] };
                  })
                }
              />
            </div>
          )}

          {rightTab === 'analysis' && (
            <div className="no-print">
              <ResumeAnalysisPanel resume={resume} />
            </div>
          )}
        </section>
      </div>

      {/* Reset Confirmation Dialog */}
      {confirmResetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm form reset"
          className="fixed inset-0 z-50 bg-[#101440]/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-[#111538] rounded-2xl border border-slate-200 dark:border-slate-700 max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="font-display font-bold text-lg text-[#101440] dark:text-white">
              Reset Resume Form?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              This will clear all entered personal details, education, experience, skills, and
              projects. You can always reload the sample candidate afterward.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white"
              >
                Yes, Reset Form
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
