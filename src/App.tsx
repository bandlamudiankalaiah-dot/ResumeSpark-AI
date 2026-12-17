import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { EMPTY_RESUME } from './data/sampleResume';
import { ResumeData, TemplateId } from './types/resume';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { TemplatesSection } from './components/TemplatesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { SocialAssetsSection } from './components/SocialAssetsSection';
import { CtaAndFooter } from './components/CtaAndFooter';
import { ResumeBuilder } from './components/ResumeBuilder';

const DRAFT_STORAGE_KEY = 'resumespark-draft-v1';
const DRAFT_TOGGLE_KEY = 'resumespark-autosave';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  const [view, setView] = useState<'landing' | 'builder'>('landing');
  const [builderTab, setBuilderTab] = useState<'preview' | 'ai' | 'analysis'>('preview');
  const [activeTemplate, setActiveTemplate] = useState<TemplateId>('modern-professional');
  const [accentColor, setAccentColor] = useState<string>('#5438E6');
  const [aiConfigured, setAiConfigured] = useState<boolean>(false);

  const [saveDraftEnabled, setSaveDraftEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_TOGGLE_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  const [resume, setResume] = useState<ResumeData>(() => {
    try {
      const autoSave = localStorage.getItem(DRAFT_TOGGLE_KEY);
      if (autoSave === 'false') return EMPTY_RESUME;
      const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as ResumeData;
      }
    } catch {
      // ignore storage errors
    }
    return EMPTY_RESUME;
  });

  useEffect(() => {
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.aiConfigured === 'boolean') {
          setAiConfigured(data.aiConfigured);
        }
      })
      .catch(() => setAiConfigured(false));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_TOGGLE_KEY, String(saveDraftEnabled));
      if (saveDraftEnabled) {
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(resume));
      } else {
        localStorage.removeItem(DRAFT_STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [resume, saveDraftEnabled]);

  const toggleTheme = () => {
    setDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('resumespark-theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('resumespark-theme', 'light');
      }
      return next;
    });
  };

  const openBuilder = (tab: 'preview' | 'ai' | 'analysis' = 'preview') => {
    setBuilderTab(tab);
    setView('builder');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTemplate = (id: TemplateId, defaultAccent: string) => {
    setActiveTemplate(id);
    setAccentColor(defaultAccent);
    openBuilder('preview');
  };

  if (view === 'builder') {
    return (
      <MotionConfig reducedMotion="user">
        <ResumeBuilder
          resume={resume}
          setResume={setResume}
          activeTemplate={activeTemplate}
          setActiveTemplate={setActiveTemplate}
          accentColor={accentColor}
          setAccentColor={setAccentColor}
          saveDraftEnabled={saveDraftEnabled}
          setSaveDraftEnabled={setSaveDraftEnabled}
          aiConfigured={aiConfigured}
          initialRightTab={builderTab}
          onCloseBuilder={() => {
            setView('landing');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white dark:bg-[#090B24] text-[#101440] dark:text-slate-100">
        <Navbar
          darkMode={darkMode}
          onToggleTheme={toggleTheme}
          onOpenBuilder={() => openBuilder('preview')}
        />

        <main className="flex-1">
          <HeroSection
            onCreateResume={() => openBuilder('preview')}
            onExploreTemplates={() => {
              document.getElementById('templates')?.scrollIntoView({ behavior: 'smooth' });
            }}
            onInspectAnalysis={() => openBuilder('analysis')}
          />

          <FeaturesSection
            onOpenBuilderTab={(tab) => openBuilder(tab)}
            onScrollToTemplates={() => {
              document.getElementById('templates')?.scrollIntoView({ behavior: 'smooth' });
            }}
          />

          <TemplatesSection
            activeTemplate={activeTemplate}
            accentColor={accentColor}
            userResume={resume}
            onSelectTemplate={handleSelectTemplate}
            onAccentChange={setAccentColor}
          />

          <HowItWorksSection onStartBuilding={() => openBuilder('preview')} />

          <BeforeAfterSection onOpenAiAssistant={() => openBuilder('ai')} />

          <AboutSection />

          <FaqSection />

          <ContactSection />

          <SocialAssetsSection />
        </main>

        <CtaAndFooter onOpenBuilder={() => openBuilder('preview')} />
      </div>
    </MotionConfig>
  );
}
