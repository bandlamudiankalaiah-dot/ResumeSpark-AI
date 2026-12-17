import { TemplateConfig } from '../types/resume';

export const RESUME_TEMPLATES: TemplateConfig[] = [
  {
    id: 'modern-professional',
    name: 'Modern Professional',
    category: 'Balanced SaaS & Tech',
    description:
      'Clean two-zone header, crisp typographic hierarchy, and structured section rules suited for product, business, and engineering roles.',
    bestFor: 'Job seekers & early-career professionals',
    defaultAccent: '#5438E6',
  },
  {
    id: 'minimal-classic',
    name: 'Minimal Classic',
    category: 'Traditional & ATS-Friendly',
    description:
      'Single-column centered masthead with restrained horizontal dividers that keep focus strictly on credentials and clarity.',
    bestFor: 'Finance, consulting, and academic applications',
    defaultAccent: '#101440',
  },
  {
    id: 'software-developer',
    name: 'Software Developer',
    category: 'Engineering & Technical',
    description:
      'Technical-first hierarchy highlighting GitHub links, categorized skill tags, and technology stacks prominently under every project.',
    bestFor: 'Frontend, backend, and CS students',
    defaultAccent: '#0F766E',
  },
  {
    id: 'fresher-resume',
    name: 'Fresher Resume',
    category: 'Graduate & Entry-Level',
    description:
      'Places Education, Academic Projects, and Technical Skills ahead of work history so students stand out without prior full-time roles.',
    bestFor: 'College students & fresh graduates',
    defaultAccent: '#4338CA',
  },
  {
    id: 'corporate-executive',
    name: 'Corporate Executive',
    category: 'Leadership & Operations',
    description:
      'Authoritative top banner rule, disciplined spacing, and clear chronological experience blocks for management and senior tracks.',
    bestFor: 'Working professionals & career changers',
    defaultAccent: '#1E293B',
  },
  {
    id: 'creative-portfolio',
    name: 'Creative Portfolio',
    category: 'Design & Product',
    description:
      'Asymmetric left sidebar for contact links, skills, and languages paired with an airy main canvas for projects and summaries.',
    bestFor: 'UI/UX designers, marketers, and builders',
    defaultAccent: '#7C3AED',
  },
];

export const ACCENT_SWATCHES = [
  { name: 'Electric Purple', hex: '#5438E6' },
  { name: 'Midnight Navy', hex: '#101440' },
  { name: 'Deep Emerald', hex: '#0F766E' },
  { name: 'Royal Indigo', hex: '#4338CA' },
  { name: 'Slate Charcoal', hex: '#1E293B' },
  { name: 'Violet Studio', hex: '#7C3AED' },
];
