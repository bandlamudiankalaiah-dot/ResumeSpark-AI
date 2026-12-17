export type TemplateId =
  | 'modern-professional'
  | 'minimal-classic'
  | 'software-developer'
  | 'fresher-resume'
  | 'corporate-executive'
  | 'creative-portfolio';

export interface PersonalInfo {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolio: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  college: string;
  startYear: string;
  endYear: string;
  grade: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  jobTitle: string;
  startDate: string;
  endDate: string;
  current: boolean;
  responsibilities: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  technologies: string;
  description: string;
  githubUrl: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  proficiency: string;
}

export interface ResumeData {
  personal: PersonalInfo;
  summary: string;
  education: EducationItem[];
  experience: ExperienceItem[];
  isFresher: boolean;
  skills: string[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  languages: LanguageItem[];
}

export interface TemplateConfig {
  id: TemplateId;
  name: string;
  category: string;
  description: string;
  bestFor: string;
  defaultAccent: string;
}

export interface ScoreBreakdownItem {
  category: string;
  earned: number;
  max: number;
  explanation: string;
  status: 'complete' | 'partial' | 'missing';
}

export interface ContactCheckItem {
  label: string;
  passed: boolean;
  detail: string;
}

export interface KeywordMatchResult {
  totalExtracted: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  matchPercentage: number;
}

export interface ResumeAnalysisResult {
  score: number;
  breakdown: ScoreBreakdownItem[];
  missingSections: string[];
  contactChecks: ContactCheckItem[];
  skillsCoverage: {
    count: number;
    recommendedMin: number;
    status: 'strong' | 'moderate' | 'low';
  };
  formattingRecommendations: string[];
  writingSuggestions: string[];
}
