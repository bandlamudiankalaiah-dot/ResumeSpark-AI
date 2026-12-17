import { ResumeData } from '../types/resume';

export type AiActionType =
  | 'improve_summary'
  | 'improve_project'
  | 'suggest_skills'
  | 'rewrite_experience'
  | 'check_grammar';

export interface AiSuggestionResult {
  mode: 'ai' | 'demo';
  improvedText: string;
  suggestedItems: string[];
  notes: string[];
}

function cleanSpaces(input: string): string {
  return input.replace(/\s+/g, ' ').trim();
}

function capitalizeSentence(sentence: string): string {
  const trimmed = sentence.trim();
  if (!trimmed) return '';
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function ensurePeriod(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

const PASSIVE_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\bworked on\b/gi, 'Built and maintained'],
  [/\bresponsible for\b/gi, 'Managed'],
  [/\bhelped with\b/gi, 'Contributed to'],
  [/\bmade a\b/gi, 'Created a'],
  [/\bdid\b/gi, 'Executed'],
  [/\bi am a\b/gi, ''],
  [/\bi am\b/gi, ''],
  [/\bmy skills include\b/gi, 'Proficient in'],
];

const ROLE_SKILL_BANK: Array<{ match: RegExp; skills: string[] }> = [
  {
    match: /front[\s-]?end|react|ui|web/i,
    skills: [
      'React.js',
      'TypeScript',
      'HTML5 & CSS3',
      'Tailwind CSS',
      'Responsive Design',
      'REST APIs',
      'Accessibility (WCAG)',
      'Git & GitHub',
      'Vite',
    ],
  },
  {
    match: /back[\s-]?end|node|api|server|express|java|python/i,
    skills: [
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'RESTful APIs',
      'Authentication & JWT',
      'SQL',
      'Docker Basics',
      'Unit Testing',
      'Git',
    ],
  },
  {
    match: /full[\s-]?stack|software|developer|engineer|cs|computer/i,
    skills: [
      'TypeScript',
      'React.js',
      'Node.js',
      'SQL',
      'Data Structures & Algorithms',
      'Git & GitHub',
      'REST APIs',
      'Unit Testing',
      'Agile Collaboration',
    ],
  },
  {
    match: /data|analyst|analytics|ml|machine learning|python/i,
    skills: [
      'Python',
      'SQL',
      'Pandas',
      'NumPy',
      'Data Visualization',
      'Microsoft Excel',
      'Statistical Analysis',
      'Tableau / Power BI',
    ],
  },
  {
    match: /design|ux|ui\/ux|product|creative/i,
    skills: [
      'Figma',
      'Wireframing & Prototyping',
      'Design Systems',
      'User Research',
      'Information Architecture',
      'Accessibility Standards',
      'Responsive Layouts',
    ],
  },
  {
    match: /market|growth|business|management|sales/i,
    skills: [
      'Content Strategy',
      'SEO Fundamentals',
      'Google Analytics',
      'Campaign Planning',
      'Market Research',
      'Copywriting',
      'Presentation & Reporting',
    ],
  },
];

export function runDemoAiAssist(
  action: AiActionType,
  resume: ResumeData,
  targetText: string,
  context: string
): AiSuggestionResult {
  const roleTitle = resume.personal.title.trim() || 'Motivated Candidate';
  const topSkills = resume.skills.slice(0, 5);
  const edu = resume.education[0];

  if (action === 'improve_summary') {
    const raw = cleanSpaces(targetText);
    if (!raw) {
      const skillPhrase =
        topSkills.length > 0 ? ` with hands-on experience in ${topSkills.join(', ')}` : '';
      const eduPhrase = edu?.degree ? ` Currently holding or pursuing ${edu.degree}.` : '';
      const generated = `${roleTitle}${skillPhrase}.${eduPhrase} Focused on delivering clear, well-structured solutions and collaborating effectively across technical projects.`;
      return {
        mode: 'demo',
        improvedText: cleanSpaces(generated),
        suggestedItems: [],
        notes: [
          'Drafted a concise summary using only the title, skills, and education already entered.',
          'Demo Mode: Rule-based phrasing without fabricating companies or metrics.',
        ],
      };
    }

    let improved = raw;
    for (const [pattern, replacement] of PASSIVE_REPLACEMENTS) {
      improved = improved.replace(pattern, replacement);
    }
    improved = ensurePeriod(capitalizeSentence(cleanSpaces(improved)));
    if (topSkills.length > 0 && !topSkills.some((s) => improved.toLowerCase().includes(s.toLowerCase()))) {
      improved += ` Core technical strengths include ${topSkills.slice(0, 4).join(', ')}.`;
    }

    return {
      mode: 'demo',
      improvedText: improved,
      suggestedItems: [],
      notes: [
        'Removed first-person filler and passive openers while keeping all factual details intact.',
        'Demo Mode: Review wording before applying.',
      ],
    };
  }

  if (action === 'improve_project') {
    const raw = cleanSpaces(targetText);
    if (!raw) {
      return {
        mode: 'demo',
        improvedText:
          'Built a structured web application featuring clean user workflows, responsive layout support, and modular components.',
        suggestedItems: [],
        notes: [
          'Enter a brief note about your project first so the assistant can tailor the phrasing to your work.',
        ],
      };
    }

    let improved = raw;
    for (const [pattern, replacement] of PASSIVE_REPLACEMENTS) {
      improved = improved.replace(pattern, replacement);
    }
    improved = ensurePeriod(capitalizeSentence(cleanSpaces(improved)));
    if (context.trim() && !improved.toLowerCase().includes(context.split(',')[0].trim().toLowerCase())) {
      improved += ` Implemented using ${context.trim()}.`;
    }

    return {
      mode: 'demo',
      improvedText: improved,
      suggestedItems: [],
      notes: [
        'Replaced passive phrasing with direct action verbs and referenced your listed stack.',
        'Demo Mode: No unverified numerical results were added.',
      ],
    };
  }

  if (action === 'rewrite_experience') {
    const lines = targetText
      .split('\n')
      .map((l) => l.replace(/^[-•*]\s*/, '').trim())
      .filter(Boolean);

    if (lines.length === 0) {
      return {
        mode: 'demo',
        improvedText:
          '- Collaborated with team members to deliver core module tasks on schedule.\n- Documented workflows and verified quality across responsive viewports.',
        suggestedItems: [],
        notes: ['Add your actual responsibilities first, then run Rewrite Experience to refine them.'],
      };
    }

    const rewrittenLines = lines.map((line) => {
      let next = line;
      for (const [pattern, replacement] of PASSIVE_REPLACEMENTS) {
        next = next.replace(pattern, replacement);
      }
      return `- ${ensurePeriod(capitalizeSentence(cleanSpaces(next)))}`;
    });

    return {
      mode: 'demo',
      improvedText: rewrittenLines.join('\n'),
      suggestedItems: [],
      notes: [
        'Formatted responsibilities into action-oriented bullet points with consistent punctuation.',
        'Demo Mode: Preserved your original scope without inventing numbers.',
      ],
    };
  }

  if (action === 'suggest_skills') {
    const corpus = `${resume.personal.title} ${resume.summary} ${resume.projects
      .map((p) => `${p.name} ${p.technologies} ${p.description}`)
      .join(' ')} ${context}`;

    const existingLower = new Set(resume.skills.map((s) => s.toLowerCase()));
    const recommendations = new Set<string>();

    for (const bank of ROLE_SKILL_BANK) {
      if (bank.match.test(corpus)) {
        for (const skill of bank.skills) {
          if (!existingLower.has(skill.toLowerCase())) {
            recommendations.add(skill);
          }
        }
      }
    }

    if (recommendations.size === 0) {
      const defaults = ['Communication', 'Problem Solving', 'Git & GitHub', 'Technical Documentation', 'Team Collaboration', 'Time Management'];
      for (const item of defaults) {
        if (!existingLower.has(item.toLowerCase())) recommendations.add(item);
      }
    }

    return {
      mode: 'demo',
      improvedText: '',
      suggestedItems: Array.from(recommendations).slice(0, 8),
      notes: [
        'Suggested skills matched against your target title and project technologies.',
        'Click any suggestion below to add it to your skills list.',
      ],
    };
  }

  // check_grammar
  const notes: string[] = [];
  let checked = targetText.trim();
  if (!checked) {
    return {
      mode: 'demo',
      improvedText: '',
      suggestedItems: [],
      notes: ['Add text in your summary, experience, or projects to check grammar and phrasing.'],
    };
  }

  if (/\b(i|me|my|mine)\b/i.test(checked)) {
    notes.push('Avoid first-person pronouns ("I", "my") in resume bullet points and summaries.');
  }
  if (/\b(worked on|responsible for|helped with)\b/i.test(checked)) {
    notes.push('Replace passive phrases ("worked on", "responsible for") with stronger action verbs.');
  }
  if (/\s{2,}/.test(checked)) {
    notes.push('Removed extra consecutive spaces.');
  }
  if (/[a-z]\s*\n/.test(checked) || !/[.!?]$/.test(checked)) {
    notes.push('Ensure each sentence or bullet ends with consistent punctuation.');
  }

  checked = checked
    .split('\n')
    .map((line) => {
      const prefix = line.trim().startsWith('-') ? '- ' : '';
      const body = line.replace(/^[-•*]\s*/, '').trim();
      if (!body) return '';
      let fixed = cleanSpaces(body);
      for (const [pattern, replacement] of PASSIVE_REPLACEMENTS) {
        fixed = fixed.replace(pattern, replacement);
      }
      return `${prefix}${ensurePeriod(capitalizeSentence(cleanSpaces(fixed)))}`;
    })
    .filter(Boolean)
    .join('\n');

  if (notes.length === 0) {
    notes.push('No major grammar or punctuation issues detected; applied minor spacing normalization.');
  }

  return {
    mode: 'demo',
    improvedText: checked,
    suggestedItems: [],
    notes,
  };
}
