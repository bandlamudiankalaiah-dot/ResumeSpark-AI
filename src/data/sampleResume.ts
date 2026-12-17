import { ResumeData } from '../types/resume';

export const EMPTY_RESUME: ResumeData = {
  personal: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    portfolio: '',
  },
  summary: '',
  education: [
    {
      id: 'edu-1',
      degree: '',
      college: '',
      startYear: '',
      endYear: '',
      grade: '',
    },
  ],
  experience: [],
  isFresher: true,
  skills: [],
  projects: [
    {
      id: 'proj-1',
      name: '',
      technologies: '',
      description: '',
      githubUrl: '',
    },
  ],
  certifications: [],
  languages: [],
};

// Clearly labelled fictional sample candidate for interactive demonstration
export const SAMPLE_RESUME: ResumeData = {
  personal: {
    fullName: 'Maya Krishnan',
    title: 'Frontend Software Engineer (Graduate)',
    email: 'maya.krishnan@example.com',
    phone: '+91 98765 43210',
    location: 'Bengaluru, India',
    linkedin: 'linkedin.com/in/maya-krishnan-demo',
    github: 'github.com/maya-krishnan-demo',
    portfolio: 'mayakrishnan.example.dev',
  },
  summary:
    'Computer Science graduate focused on building accessible, responsive web applications with React, TypeScript, and modern CSS. Completed academic and independent projects featuring REST API integration, component-driven architecture, and clean state management.',
  education: [
    {
      id: 'sample-edu-1',
      degree: 'B.Tech in Computer Science & Engineering',
      college: 'National Institute of Technology, Bengaluru (Sample University)',
      startYear: '2022',
      endYear: '2026',
      grade: '8.7 CGPA',
    },
  ],
  experience: [
    {
      id: 'sample-exp-1',
      company: 'BrightPath Digital Labs (Sample Intern)',
      jobTitle: 'Web Development Intern',
      startDate: 'May 2025',
      endDate: 'Jul 2025',
      current: false,
      responsibilities:
        '- Built reusable React form components and client-side validation schemas using TypeScript and Zod.\n- Collaborated with two senior engineers to refactor dashboard layouts for mobile and tablet breakpoints.\n- Documented UI component props and accessibility keyboard states for internal team handoff.',
    },
  ],
  isFresher: false,
  skills: [
    'React.js',
    'TypeScript',
    'JavaScript (ES2022)',
    'Tailwind CSS',
    'HTML5 & CSS3',
    'Node.js',
    'REST APIs',
    'Git & GitHub',
    'SQL',
  ],
  projects: [
    {
      id: 'sample-proj-1',
      name: 'Campus Inventory & Lab Tracker',
      technologies: 'React, TypeScript, Tailwind CSS, Express',
      description:
        'Built a responsive inventory management dashboard using React with live product search, category filtering, stock tracking, and low-stock alert indicators for university equipment rooms.',
      githubUrl: 'github.com/maya-krishnan-demo/campus-inventory',
    },
    {
      id: 'sample-proj-2',
      name: 'StudyPlan Accessibility Calendar',
      technologies: 'TypeScript, React Hook Form, LocalStorage',
      description:
        'Designed a keyboard-navigable semester planner helping students organize exam deadlines and coursework milestones with client-side persistence and clean print views.',
      githubUrl: 'github.com/maya-krishnan-demo/studyplan-calendar',
    },
  ],
  certifications: [
    {
      id: 'sample-cert-1',
      name: 'Meta Front-End Developer Certificate (Sample)',
      issuer: 'Coursera',
      year: '2025',
    },
    {
      id: 'sample-cert-2',
      name: 'Responsive Web Design Foundations (Sample)',
      issuer: 'freeCodeCamp',
      year: '2024',
    },
  ],
  languages: [
    { id: 'sample-lang-1', name: 'English', proficiency: 'Fluent' },
    { id: 'sample-lang-2', name: 'Tamil', proficiency: 'Native' },
    { id: 'sample-lang-3', name: 'Hindi', proficiency: 'Conversational' },
  ],
};
