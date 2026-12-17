import {
  ContactCheckItem,
  KeywordMatchResult,
  ResumeAnalysisResult,
  ResumeData,
  ScoreBreakdownItem,
} from '../types/resume';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const STOP_WORDS = new Set([
  'about', 'above', 'after', 'again', 'against', 'all', 'also', 'always', 'among', 'and',
  'any', 'are', 'around', 'as', 'at', 'be', 'because', 'been', 'before', 'being', 'below',
  'between', 'both', 'build', 'building', 'but', 'by', 'can', 'company', 'create', 'day',
  'degree', 'deliver', 'design', 'developing', 'development', 'each', 'ensure', 'environment',
  'experience', 'experienced', 'for', 'from', 'full', 'good', 'great', 'have', 'having',
  'help', 'helping', 'high', 'ideal', 'into', 'join', 'job', 'knowledge', 'looking', 'make',
  'may', 'more', 'most', 'must', 'need', 'new', 'not', 'now', 'only', 'opportunity', 'other',
  'our', 'out', 'over', 'own', 'part', 'people', 'position', 'preferred', 'qualifications',
  'required', 'requirements', 'responsibilities', 'role', 'same', 'seeking', 'should',
  'skills', 'some', 'strong', 'such', 'support', 'team', 'teams', 'than', 'that', 'the',
  'their', 'them', 'then', 'there', 'these', 'they', 'this', 'those', 'through', 'time',
  'under', 'understanding', 'using', 'very', 'want', 'was', 'way', 'well', 'were', 'what',
  'when', 'where', 'which', 'while', 'who', 'will', 'with', 'within', 'without', 'work',
  'working', 'would', 'year', 'years', 'you', 'your',
]);

export function analyzeResume(data: ResumeData): ResumeAnalysisResult {
  const breakdown: ScoreBreakdownItem[] = [];
  const missingSections: string[] = [];
  const formattingRecommendations: string[] = [];
  const writingSuggestions: string[] = [];

  // 1. Contact Info (20 pts)
  const hasName = data.personal.fullName.trim().length >= 2;
  const hasTitle = data.personal.title.trim().length >= 2;
  const hasValidEmail = EMAIL_REGEX.test(data.personal.email.trim());
  const hasPhoneOrLocation =
    data.personal.phone.trim().length >= 6 || data.personal.location.trim().length >= 2;
  const hasProfileLink = Boolean(
    data.personal.linkedin.trim() ||
      data.personal.github.trim() ||
      data.personal.portfolio.trim()
  );

  const contactChecks: ContactCheckItem[] = [
    {
      label: 'Full Name',
      passed: hasName,
      detail: hasName ? data.personal.fullName.trim() : 'Add your full name at the top.',
    },
    {
      label: 'Professional Title',
      passed: hasTitle,
      detail: hasTitle ? data.personal.title.trim() : 'Specify your target role or field.',
    },
    {
      label: 'Valid Email Address',
      passed: hasValidEmail,
      detail: hasValidEmail ? data.personal.email.trim() : 'Provide a valid email address.',
    },
    {
      label: 'Phone or Location',
      passed: hasPhoneOrLocation,
      detail: hasPhoneOrLocation
        ? [data.personal.phone.trim(), data.personal.location.trim()].filter(Boolean).join(' · ')
        : 'Add a phone number or city/region.',
    },
    {
      label: 'Online Profile Link',
      passed: hasProfileLink,
      detail: hasProfileLink
        ? 'LinkedIn, GitHub, or portfolio included'
        : 'Include LinkedIn, GitHub, or a portfolio URL.',
    },
  ];

  const contactPts =
    (hasName ? 5 : 0) +
    (hasTitle ? 4 : 0) +
    (hasValidEmail ? 5 : 0) +
    (hasPhoneOrLocation ? 3 : 0) +
    (hasProfileLink ? 3 : 0);

  breakdown.push({
    category: 'Contact & Header',
    earned: contactPts,
    max: 20,
    explanation: `${contactChecks.filter((c) => c.passed).length} of 5 header checks passed (name, title, email, phone/location, profile link).`,
    status: contactPts === 20 ? 'complete' : contactPts >= 10 ? 'partial' : 'missing',
  });

  // 2. Professional Summary (15 pts)
  const summaryLen = data.summary.trim().length;
  let summaryPts = 0;
  let summaryNote = 'Add a 2–4 sentence professional summary.';
  if (summaryLen >= 90) {
    summaryPts = 15;
    summaryNote = `Well-sized summary (${summaryLen} characters) clearly introduces your focus.`;
  } else if (summaryLen >= 30) {
    summaryPts = 8;
    summaryNote = `Summary is brief (${summaryLen} characters); expand slightly with core skills or project focus.`;
    writingSuggestions.push('Expand your professional summary to 2–3 clear sentences.');
  } else {
    missingSections.push('Professional Summary');
    writingSuggestions.push('Write a concise professional summary highlighting your target role and strengths.');
  }

  if (summaryLen > 600) {
    formattingRecommendations.push(
      'Shorten your professional summary below 600 characters so recruiters can scan it in seconds.'
    );
  }

  breakdown.push({
    category: 'Professional Summary',
    earned: summaryPts,
    max: 15,
    explanation: summaryNote,
    status: summaryPts === 15 ? 'complete' : summaryPts > 0 ? 'partial' : 'missing',
  });

  // 3. Education (20 pts)
  const validEducation = data.education.filter(
    (e) => e.degree.trim().length > 0 && e.college.trim().length > 0
  );
  const eduHasDates = validEducation.some((e) => e.startYear.trim() || e.endYear.trim());
  let eduPts = 0;
  if (validEducation.length > 0) {
    eduPts = eduHasDates ? 20 : 15;
  } else {
    missingSections.push('Education');
  }
  breakdown.push({
    category: 'Education',
    earned: eduPts,
    max: 20,
    explanation:
      validEducation.length > 0
        ? `${validEducation.length} education ${validEducation.length === 1 ? 'entry' : 'entries'} listed${eduHasDates ? ' with graduation timeframe.' : '; add start/end years.'}`
        : 'Add at least one degree, diploma, or coursework entry with institution name.',
    status: eduPts === 20 ? 'complete' : eduPts > 0 ? 'partial' : 'missing',
  });

  // 4. Experience & Projects (20 pts)
  const validProjects = data.projects.filter(
    (p) => p.name.trim().length > 0 && p.description.trim().length >= 20
  );
  const validExp = data.experience.filter(
    (e) => e.company.trim().length > 0 && e.jobTitle.trim().length > 0
  );

  let expProjPts = 0;
  let expProjNote = '';

  if (data.isFresher && validExp.length === 0) {
    if (validProjects.length >= 2) {
      expProjPts = 20;
      expProjNote = `Fresher track active: ${validProjects.length} detailed projects satisfy this section without prior full-time work.`;
    } else if (validProjects.length === 1) {
      expProjPts = 12;
      expProjNote = '1 project entered. Adding a second project strengthens a fresher resume.';
      writingSuggestions.push('Add at least 2 academic or personal projects with clear outcomes.');
    } else {
      expProjPts = 0;
      expProjNote = 'Fresher track active: add at least 1–2 projects detailing what you built.';
      missingSections.push('Projects');
    }
  } else {
    const expScore = validExp.length > 0 ? 10 : 0;
    const projScore = validProjects.length >= 2 ? 10 : validProjects.length === 1 ? 6 : 0;
    expProjPts = expScore + projScore;
    if (validExp.length === 0) missingSections.push('Work Experience');
    if (validProjects.length === 0) missingSections.push('Projects');
    expProjNote = `${validExp.length} experience ${validExp.length === 1 ? 'entry' : 'entries'} and ${validProjects.length} detailed ${validProjects.length === 1 ? 'project' : 'projects'} included.`;
  }

  // Check weak phrasing in projects/experience
  const hasWeakStart = data.projects.some((p) =>
    /^(worked on|made|did|helped with)\b/i.test(p.description.trim())
  );
  if (hasWeakStart) {
    writingSuggestions.push(
      'Start project descriptions with specific action verbs (e.g., "Built", "Designed", "Implemented") instead of "Worked on".'
    );
  }

  breakdown.push({
    category: data.isFresher && validExp.length === 0 ? 'Projects (Fresher Track)' : 'Experience & Projects',
    earned: expProjPts,
    max: 20,
    explanation: expProjNote,
    status: expProjPts === 20 ? 'complete' : expProjPts >= 10 ? 'partial' : 'missing',
  });

  // 5. Technical Skills (15 pts)
  const skillCount = data.skills.filter((s) => s.trim().length > 0).length;
  let skillPts = 0;
  if (skillCount >= 6) {
    skillPts = 15;
  } else if (skillCount >= 3) {
    skillPts = 9;
    writingSuggestions.push('Add 6 or more relevant technical or domain skills for better clarity.');
  } else if (skillCount > 0) {
    skillPts = 4;
    writingSuggestions.push('List at least 5–8 specific tools, languages, or frameworks.');
  } else {
    missingSections.push('Technical Skills');
  }

  breakdown.push({
    category: 'Skills Coverage',
    earned: skillPts,
    max: 15,
    explanation: `${skillCount} skill tags listed (6+ recommended for full credit).`,
    status: skillPts === 15 ? 'complete' : skillPts > 0 ? 'partial' : 'missing',
  });

  // 6. Certifications & Languages (10 pts)
  const validCerts = data.certifications.filter((c) => c.name.trim().length > 0);
  const validLangs = data.languages.filter((l) => l.name.trim().length > 0);
  const extraPts = (validCerts.length > 0 ? 5 : 0) + (validLangs.length > 0 ? 5 : 0);
  if (validCerts.length === 0) missingSections.push('Certifications (optional)');
  if (validLangs.length === 0) missingSections.push('Languages (optional)');

  breakdown.push({
    category: 'Certifications & Languages',
    earned: extraPts,
    max: 10,
    explanation: `${validCerts.length} certifications and ${validLangs.length} languages provided.`,
    status: extraPts === 10 ? 'complete' : extraPts > 0 ? 'partial' : 'missing',
  });

  // Formatting recommendations
  if (validExp.some((e) => e.responsibilities.trim().length > 0 && !e.responsibilities.includes('\n'))) {
    formattingRecommendations.push(
      'Break multi-sentence experience responsibilities into concise bullet points on separate lines.'
    );
  }
  if (data.projects.some((p) => !p.technologies.trim() && p.name.trim())) {
    formattingRecommendations.push('List the technologies used under each project for faster technical scanning.');
  }
  if (formattingRecommendations.length === 0) {
    formattingRecommendations.push('Section structure and content density are clean for a 1-page resume layout.');
  }

  const totalScore = breakdown.reduce((acc, item) => acc + item.earned, 0);

  return {
    score: totalScore,
    breakdown,
    missingSections,
    contactChecks,
    skillsCoverage: {
      count: skillCount,
      recommendedMin: 6,
      status: skillCount >= 6 ? 'strong' : skillCount >= 3 ? 'moderate' : 'low',
    },
    formattingRecommendations,
    writingSuggestions,
  };
}

export function compareWithJobDescription(
  data: ResumeData,
  jobDescription: string
): KeywordMatchResult {
  const cleanedJD = jobDescription.trim();
  if (!cleanedJD) {
    return {
      totalExtracted: 0,
      matchedKeywords: [],
      missingKeywords: [],
      matchPercentage: 0,
    };
  }

  // Extract meaningful tokens including tech tokens like C++, C#, Node.js, Next.js, TypeScript
  const rawTokens = cleanedJD
    .replace(/[(),;:"'!?[\]{}]/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^\.+|\.+$/g, '').trim())
    .filter((t) => t.length >= 2);

  const freq = new Map<string, { display: string; count: number }>();
  for (const token of rawTokens) {
    const lower = token.toLowerCase();
    if (STOP_WORDS.has(lower) || /^\d+$/.test(lower)) continue;
    const existing = freq.get(lower);
    if (existing) {
      existing.count += 1;
    } else {
      freq.set(lower, { display: token, count: 1 });
    }
  }

  const topKeywords = Array.from(freq.entries())
    .sort((a, b) => b[1].count - a[1].count || b[0].length - a[0].length)
    .slice(0, 24)
    .map(([, val]) => val.display);

  const resumeCorpus = [
    data.personal.title,
    data.summary,
    ...data.skills,
    ...data.education.map((e) => `${e.degree} ${e.college}`),
    ...data.experience.map((e) => `${e.jobTitle} ${e.company} ${e.responsibilities}`),
    ...data.projects.map((p) => `${p.name} ${p.technologies} ${p.description}`),
    ...data.certifications.map((c) => `${c.name} ${c.issuer}`),
  ]
    .join(' ')
    .toLowerCase();

  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  for (const kw of topKeywords) {
    const lowerKw = kw.toLowerCase();
    if (resumeCorpus.includes(lowerKw)) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  }

  const totalExtracted = topKeywords.length;
  const matchPercentage =
    totalExtracted > 0 ? Math.round((matchedKeywords.length / totalExtracted) * 100) : 0;

  return {
    totalExtracted,
    matchedKeywords,
    missingKeywords,
    matchPercentage,
  };
}
