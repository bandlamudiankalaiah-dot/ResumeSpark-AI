import React, { useState } from 'react';
import { Check, Loader2, Sparkles, Wand2, X } from 'lucide-react';
import { ResumeData } from '../types/resume';
import { AiActionType, AiSuggestionResult, runDemoAiAssist } from '../utils/aiAssistantFallback';

interface AiAssistantPanelProps {
  resume: ResumeData;
  aiConfigured: boolean;
  onApplySummary: (text: string) => void;
  onApplyProject: (projectId: string, text: string) => void;
  onApplyExperience: (expId: string, text: string) => void;
  onAddSkills: (skills: string[]) => void;
}

export const AiAssistantPanel: React.FC<AiAssistantPanelProps> = ({
  resume,
  aiConfigured,
  onApplySummary,
  onApplyProject,
  onApplyExperience,
  onAddSkills,
}) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    resume.projects[0]?.id || ''
  );
  const [selectedExpId, setSelectedExpId] = useState<string>(resume.experience[0]?.id || '');
  const [grammarTarget, setGrammarTarget] = useState<'summary' | 'project' | 'experience'>(
    'summary'
  );

  const [loadingAction, setLoadingAction] = useState<AiActionType | null>(null);
  const [activeAction, setActiveAction] = useState<AiActionType | null>(null);
  const [originalText, setOriginalText] = useState<string>('');
  const [result, setResult] = useState<AiSuggestionResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [appliedBanner, setAppliedBanner] = useState<string | null>(null);

  const activeProject =
    resume.projects.find((p) => p.id === selectedProjectId) || resume.projects[0];
  const activeExp =
    resume.experience.find((e) => e.id === selectedExpId) || resume.experience[0];

  const triggerAssist = async (action: AiActionType) => {
    setErrorMsg(null);
    setAppliedBanner(null);
    setLoadingAction(action);
    setActiveAction(action);

    let targetText = '';
    let context = '';

    if (action === 'improve_summary') {
      targetText = resume.summary;
      context = resume.education.map((e) => e.degree).filter(Boolean).join(', ');
    } else if (action === 'improve_project') {
      targetText = activeProject?.description || '';
      context = activeProject?.technologies || '';
    } else if (action === 'rewrite_experience') {
      targetText = activeExp?.responsibilities || '';
      context = activeExp ? `${activeExp.jobTitle} at ${activeExp.company}` : '';
    } else if (action === 'suggest_skills') {
      targetText = resume.summary;
      context = resume.projects.map((p) => `${p.name} ${p.technologies}`).join('; ');
    } else if (action === 'check_grammar') {
      if (grammarTarget === 'summary') targetText = resume.summary;
      else if (grammarTarget === 'project') targetText = activeProject?.description || '';
      else targetText = activeExp?.responsibilities || '';
    }

    setOriginalText(targetText);

    try {
      const response = await fetch('/api/ai-assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          roleTitle: resume.personal.title,
          text: targetText,
          skills: resume.skills,
          context,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.mode === 'ai' && data.suggestion) {
          setResult({
            mode: 'ai',
            improvedText: data.suggestion.improvedText || '',
            suggestedItems: data.suggestion.suggestedItems || [],
            notes: data.suggestion.notes || [],
          });
          setLoadingAction(null);
          return;
        }
      }
    } catch {
      // Fallback cleanly to rule-based Demo Mode if server endpoint is unavailable
    }

    const demoResult = runDemoAiAssist(action, resume, targetText, context);
    setResult(demoResult);
    setLoadingAction(null);
  };

  const handleApplyText = () => {
    if (!result || !activeAction) return;
    if (activeAction === 'improve_summary') {
      onApplySummary(result.improvedText);
      setAppliedBanner('Updated Professional Summary.');
    } else if (activeAction === 'improve_project' && activeProject) {
      onApplyProject(activeProject.id, result.improvedText);
      setAppliedBanner(`Updated project "${activeProject.name || 'Project'}".`);
    } else if (activeAction === 'rewrite_experience' && activeExp) {
      onApplyExperience(activeExp.id, result.improvedText);
      setAppliedBanner(`Updated experience "${activeExp.jobTitle || 'Role'}".`);
    } else if (activeAction === 'check_grammar') {
      if (grammarTarget === 'summary') onApplySummary(result.improvedText);
      else if (grammarTarget === 'project' && activeProject)
        onApplyProject(activeProject.id, result.improvedText);
      else if (grammarTarget === 'experience' && activeExp)
        onApplyExperience(activeExp.id, result.improvedText);
      setAppliedBanner('Applied grammar and clarity edits.');
    }
  };

  return (
    <div className="space-y-5">
      {/* Mode transparency header */}
      <div className="p-4 rounded-xl bg-[#EDEBFF]/80 dark:bg-[#171B44] border border-[#5438E6]/25 dark:border-slate-700">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#101440] dark:text-white">
            <Sparkles className="w-4 h-4 text-[#5438E6] dark:text-[#A6F6DB]" aria-hidden="true" />
            <span>Writing Assistant</span>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-white dark:bg-[#101440] text-[#5438E6] dark:text-[#A6F6DB] border border-[#5438E6]/20">
            {aiConfigured ? 'Server AI Active' : 'Demo Mode · Rule-Based'}
          </span>
        </div>
        <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          {aiConfigured
            ? 'Connected to server-side writing assistance. Suggestions preserve your real facts and never fabricate companies or numbers.'
            : 'Running in Demo Mode using rule-based phrasing improvements and role skill matching. Review every suggestion before applying.'}
        </p>
      </div>

      {/* Target selectors when multiple entries exist */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {resume.projects.length > 0 && (
          <div>
            <label
              htmlFor="ai-project-select"
              className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1"
            >
              Target Project
            </label>
            <select
              id="ai-project-select"
              value={activeProject?.id || ''}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
            >
              {resume.projects.map((p, i) => (
                <option key={p.id} value={p.id}>
                  {p.name.trim() || `Project ${i + 1}`}
                </option>
              ))}
            </select>
          </div>
        )}

        {resume.experience.length > 0 && (
          <div>
            <label
              htmlFor="ai-exp-select"
              className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1"
            >
              Target Experience
            </label>
            <select
              id="ai-exp-select"
              value={activeExp?.id || ''}
              onChange={(e) => setSelectedExpId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
            >
              {resume.experience.map((exp, i) => (
                <option key={exp.id} value={exp.id}>
                  {exp.jobTitle.trim() || `Experience ${i + 1}`}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* 5 Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => triggerAssist('improve_summary')}
          disabled={loadingAction !== null}
          className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-[#5438E6] hover:bg-[#4429D0] text-white transition-colors disabled:opacity-60"
        >
          {loadingAction === 'improve_summary' ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Wand2 className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>Improve Professional Summary</span>
        </button>

        <button
          type="button"
          onClick={() => triggerAssist('improve_project')}
          disabled={loadingAction !== null || resume.projects.length === 0}
          className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111538] text-[#101440] dark:text-white hover:border-[#5438E6] transition-colors disabled:opacity-50"
        >
          {loadingAction === 'improve_project' ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 text-[#5438E6] dark:text-[#A6F6DB]" aria-hidden="true" />
          )}
          <span>Improve Project Description</span>
        </button>

        <button
          type="button"
          onClick={() => triggerAssist('suggest_skills')}
          disabled={loadingAction !== null}
          className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111538] text-[#101440] dark:text-white hover:border-[#5438E6] transition-colors disabled:opacity-50"
        >
          {loadingAction === 'suggest_skills' ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 text-[#5438E6] dark:text-[#A6F6DB]" aria-hidden="true" />
          )}
          <span>Suggest Relevant Skills</span>
        </button>

        <button
          type="button"
          onClick={() => triggerAssist('rewrite_experience')}
          disabled={loadingAction !== null || resume.experience.length === 0}
          className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111538] text-[#101440] dark:text-white hover:border-[#5438E6] transition-colors disabled:opacity-50"
        >
          {loadingAction === 'rewrite_experience' ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Wand2 className="w-3.5 h-3.5 text-[#5438E6] dark:text-[#A6F6DB]" aria-hidden="true" />
          )}
          <span>Rewrite Experience</span>
        </button>
      </div>

      {/* Grammar checker bar */}
      <div className="flex flex-wrap items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
          Grammar Check on:
        </span>
        <select
          aria-label="Select section for grammar check"
          value={grammarTarget}
          onChange={(e) => setGrammarTarget(e.target.value as 'summary' | 'project' | 'experience')}
          className="px-2.5 py-1.5 rounded-lg text-xs bg-white dark:bg-[#111538] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white"
        >
          <option value="summary">Professional Summary</option>
          {resume.projects.length > 0 && <option value="project">Selected Project</option>}
          {resume.experience.length > 0 && <option value="experience">Selected Experience</option>}
        </select>
        <button
          type="button"
          onClick={() => triggerAssist('check_grammar')}
          disabled={loadingAction !== null}
          className="ml-auto px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#101440] dark:bg-[#5438E6] text-white hover:opacity-90 transition-opacity"
        >
          Check Grammar
        </button>
      </div>

      {errorMsg && (
        <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300">
          {errorMsg}
        </div>
      )}

      {appliedBanner && (
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{appliedBanner}</span>
        </div>
      )}

      {/* Review Suggestion Card */}
      {result && (
        <div className="p-4 rounded-2xl bg-white dark:bg-[#111538] border border-[#5438E6]/35 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#101440] dark:text-white">
              Review Suggestion ({result.mode === 'ai' ? 'AI-Assisted' : 'Demo Mode'})
            </span>
            <button
              type="button"
              onClick={() => setResult(null)}
              aria-label="Dismiss suggestion"
              className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {result.notes.length > 0 && (
            <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
              {result.notes.map((n, idx) => (
                <li key={idx}>{n}</li>
              ))}
            </ul>
          )}

          {result.improvedText && (
            <div className="space-y-2.5">
              {originalText.trim() && (
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    Current Text
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line">
                    {originalText}
                  </p>
                </div>
              )}

              <div className="p-3 rounded-xl bg-[#EDEBFF]/60 dark:bg-[#171B44] border border-[#5438E6]/30">
                <div className="text-[11px] font-semibold text-[#5438E6] dark:text-[#A6F6DB] mb-1">
                  Suggested Revision
                </div>
                <p className="text-xs text-[#101440] dark:text-white whitespace-pre-line leading-relaxed">
                  {result.improvedText}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleApplyText}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#5438E6] hover:bg-[#4429D0] text-white transition-colors"
                >
                  Apply Suggestion
                </button>
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {result.suggestedItems.length > 0 && (
            <div className="space-y-2">
              <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                Click to add individual skills or add all:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {result.suggestedItems.map((skill) => {
                  const alreadyAdded = resume.skills.some(
                    (s) => s.toLowerCase() === skill.toLowerCase()
                  );
                  return (
                    <button
                      key={skill}
                      type="button"
                      disabled={alreadyAdded}
                      onClick={() => onAddSkills([skill])}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                        alreadyAdded
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-[#101440] dark:text-slate-200 hover:border-[#5438E6]'
                      }`}
                    >
                      {alreadyAdded ? `✓ ${skill}` : `+ ${skill}`}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => {
                  onAddSkills(result.suggestedItems);
                  setAppliedBanner('Added suggested skills to your resume.');
                }}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#5438E6] hover:bg-[#4429D0] text-white"
              >
                Add All Suggested Skills
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
