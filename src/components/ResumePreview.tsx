import React from 'react';
import { ResumeData, TemplateId } from '../types/resume';

interface ResumePreviewProps {
  data: ResumeData;
  templateId: TemplateId;
  accentColor: string;
  compact?: boolean;
  className?: string;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({
  data,
  templateId,
  accentColor,
  compact = false,
  className = '',
}) => {
  const fullName = data.personal.fullName.trim() || 'Your Full Name';
  const title = data.personal.title.trim() || 'Target Job Title';
  const contactItems = [
    data.personal.email,
    data.personal.phone,
    data.personal.location,
    data.personal.linkedin,
    data.personal.github,
    data.personal.portfolio,
  ]
    .map((s) => s.trim())
    .filter(Boolean);

  const validEducation = data.education.filter((e) => e.degree.trim() || e.college.trim());
  const validExperience = data.experience.filter((e) => e.jobTitle.trim() || e.company.trim());
  const validProjects = data.projects.filter((p) => p.name.trim() || p.description.trim());
  const validSkills = data.skills.map((s) => s.trim()).filter(Boolean);
  const validCerts = data.certifications.filter((c) => c.name.trim());
  const validLangs = data.languages.filter((l) => l.name.trim());

  const sectionHeadingStyle: React.CSSProperties = {
    color: accentColor,
    borderColor: accentColor,
  };

  const renderSectionTitle = (label: string) => (
    <h3
      style={sectionHeadingStyle}
      className="text-[10.5px] font-bold uppercase tracking-wider border-b pb-1 mb-2"
    >
      {label}
    </h3>
  );

  const renderSummary = () =>
    data.summary.trim() ? (
      <section className="mb-4">
        {renderSectionTitle('Professional Summary')}
        <p className="text-[10.5px] leading-relaxed text-slate-700 whitespace-pre-line">
          {data.summary.trim()}
        </p>
      </section>
    ) : null;

  const renderEducation = () =>
    validEducation.length > 0 ? (
      <section className="mb-4">
        {renderSectionTitle('Education')}
        <div className="space-y-2.5">
          {validEducation.map((edu) => (
            <div key={edu.id}>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[11px] font-bold text-[#101440]">
                  {edu.degree || 'Degree'}
                </span>
                {(edu.startYear || edu.endYear) && (
                  <span className="text-[9.5px] font-mono-tabular text-slate-500 shrink-0">
                    {[edu.startYear, edu.endYear].filter(Boolean).join(' – ')}
                  </span>
                )}
              </div>
              <div className="flex items-baseline justify-between gap-2 text-[10px] text-slate-600">
                <span>{edu.college}</span>
                {edu.grade && <span className="font-medium shrink-0">{edu.grade}</span>}
              </div>
            </div>
          ))}
        </div>
      </section>
    ) : null;

  const renderExperience = () =>
    validExperience.length > 0 ? (
      <section className="mb-4">
        {renderSectionTitle('Work Experience')}
        <div className="space-y-3">
          {validExperience.map((exp) => (
            <div key={exp.id}>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[11px] font-bold text-[#101440]">
                  {exp.jobTitle || 'Role'}
                  {exp.company ? ` — ${exp.company}` : ''}
                </span>
                {(exp.startDate || exp.endDate || exp.current) && (
                  <span className="text-[9.5px] font-mono-tabular text-slate-500 shrink-0">
                    {[exp.startDate, exp.current ? 'Present' : exp.endDate]
                      .filter(Boolean)
                      .join(' – ')}
                  </span>
                )}
              </div>
              {exp.responsibilities.trim() && (
                <ul className="mt-1 space-y-0.5 text-[10px] leading-relaxed text-slate-700 list-disc pl-4">
                  {exp.responsibilities
                    .split('\n')
                    .map((l) => l.replace(/^[-•*]\s*/, '').trim())
                    .filter(Boolean)
                    .map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>
    ) : null;

  const renderProjects = () =>
    validProjects.length > 0 ? (
      <section className="mb-4">
        {renderSectionTitle('Projects')}
        <div className="space-y-2.5">
          {validProjects.map((proj) => (
            <div key={proj.id}>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[11px] font-bold text-[#101440]">
                  {proj.name || 'Project Title'}
                </span>
                {proj.githubUrl.trim() && (
                  <span
                    style={{ color: accentColor }}
                    className="text-[9.5px] font-medium truncate max-w-[160px]"
                  >
                    {proj.githubUrl.trim()}
                  </span>
                )}
              </div>
              {proj.technologies.trim() && (
                <p
                  style={{ color: accentColor }}
                  className={`text-[9.5px] font-semibold mt-0.5 ${
                    templateId === 'software-developer' ? 'font-mono' : ''
                  }`}
                >
                  {proj.technologies.trim()}
                </p>
              )}
              {proj.description.trim() && (
                <p className="text-[10px] leading-relaxed text-slate-700 mt-0.5">
                  {proj.description.trim()}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    ) : null;

  const renderSkills = (asTags = false) =>
    validSkills.length > 0 ? (
      <section className="mb-4">
        {renderSectionTitle('Technical Skills')}
        {asTags ? (
          <div className="flex flex-wrap gap-1.5">
            {validSkills.map((skill) => (
              <span
                key={skill}
                style={{ borderColor: `${accentColor}40`, color: '#101440' }}
                className="text-[9.5px] font-medium px-2 py-0.5 rounded bg-slate-50 border"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-[10.5px] leading-relaxed text-slate-700">
            {validSkills.join('  ·  ')}
          </p>
        )}
      </section>
    ) : null;

  const renderCertifications = () =>
    validCerts.length > 0 ? (
      <section className="mb-4">
        {renderSectionTitle('Certifications')}
        <ul className="space-y-1 text-[10px] text-slate-700">
          {validCerts.map((cert) => (
            <li key={cert.id} className="flex items-baseline justify-between gap-2">
              <span className="font-medium text-[#101440]">
                {cert.name}
                {cert.issuer ? ` — ${cert.issuer}` : ''}
              </span>
              {cert.year && <span className="text-[9.5px] text-slate-500 shrink-0">{cert.year}</span>}
            </li>
          ))}
        </ul>
      </section>
    ) : null;

  const renderLanguages = () =>
    validLangs.length > 0 ? (
      <section>
        {renderSectionTitle('Languages')}
        <p className="text-[10px] text-slate-700">
          {validLangs
            .map((l) => (l.proficiency ? `${l.name} (${l.proficiency})` : l.name))
            .join('  ·  ')}
        </p>
      </section>
    ) : null;

  // Template 6: Creative Portfolio (Two-column layout with tinted sidebar)
  if (templateId === 'creative-portfolio') {
    return (
      <div
        className={`bg-white text-[#101440] rounded-lg shadow-sm border border-slate-200 overflow-hidden ${
          compact ? 'text-[9px]' : ''
        } ${className}`}
      >
        <div className="grid grid-cols-12 min-h-[760px]">
          <aside
            style={{ backgroundColor: `${accentColor}12` }}
            className="col-span-4 p-6 border-r border-slate-200/80 flex flex-col gap-5"
          >
            <div>
              <div
                style={{ backgroundColor: accentColor }}
                className="w-10 h-1 rounded-full mb-3"
              />
              <h1 className="font-display font-extrabold text-xl leading-tight text-[#101440]">
                {fullName}
              </h1>
              <p style={{ color: accentColor }} className="text-xs font-semibold mt-1">
                {title}
              </p>
            </div>

            {contactItems.length > 0 && (
              <div>
                <h3
                  style={{ color: accentColor }}
                  className="text-[10px] font-bold uppercase tracking-wider mb-1.5"
                >
                  Contact
                </h3>
                <ul className="space-y-1 text-[9.5px] text-slate-700 break-all">
                  {contactItems.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>
            )}

            {validSkills.length > 0 && (
              <div>
                <h3
                  style={{ color: accentColor }}
                  className="text-[10px] font-bold uppercase tracking-wider mb-1.5"
                >
                  Skills
                </h3>
                <ul className="space-y-1 text-[10px] text-slate-800 font-medium">
                  {validSkills.map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              </div>
            )}

            {renderLanguages()}
            {renderCertifications()}
          </aside>

          <main className="col-span-8 p-6">
            {renderSummary()}
            {renderProjects()}
            {renderExperience()}
            {renderEducation()}
          </main>
        </div>
      </div>
    );
  }

  // Template 5: Corporate Executive (Full-bleed header banner)
  if (templateId === 'corporate-executive') {
    return (
      <div
        className={`bg-white text-[#101440] rounded-lg shadow-sm border border-slate-200 overflow-hidden min-h-[760px] ${className}`}
      >
        <header style={{ backgroundColor: accentColor }} className="px-7 py-6 text-white">
          <h1 className="font-display font-extrabold text-2xl tracking-tight">{fullName}</h1>
          <p className="text-xs font-medium text-white/90 mt-1">{title}</p>
          {contactItems.length > 0 && (
            <p className="text-[9.5px] text-white/80 mt-2.5 leading-relaxed">
              {contactItems.join('   |   ')}
            </p>
          )}
        </header>
        <div className="p-7">
          {renderSummary()}
          {renderExperience()}
          {renderEducation()}
          {renderProjects()}
          {renderSkills(false)}
          <div className="grid grid-cols-2 gap-6">
            <div>{renderCertifications()}</div>
            <div>{renderLanguages()}</div>
          </div>
        </div>
      </div>
    );
  }

  // Template 2: Minimal Classic (Centered masthead)
  if (templateId === 'minimal-classic') {
    return (
      <div
        className={`bg-white text-[#101440] rounded-lg shadow-sm border border-slate-200 p-7 min-h-[760px] ${className}`}
      >
        <header className="text-center pb-4 mb-5 border-b border-slate-300">
          <h1 className="font-display font-extrabold text-2xl tracking-tight text-[#101440]">
            {fullName}
          </h1>
          <p style={{ color: accentColor }} className="text-xs font-semibold mt-1">
            {title}
          </p>
          {contactItems.length > 0 && (
            <p className="text-[9.5px] text-slate-600 mt-2">{contactItems.join('  •  ')}</p>
          )}
        </header>
        {renderSummary()}
        {renderEducation()}
        {renderExperience()}
        {renderProjects()}
        {renderSkills(false)}
        {renderCertifications()}
        {renderLanguages()}
      </div>
    );
  }

  // Template 3: Software Developer & Template 4: Fresher Resume (Skills & Projects elevated)
  if (templateId === 'software-developer' || templateId === 'fresher-resume') {
    return (
      <div
        className={`bg-white text-[#101440] rounded-lg shadow-sm border border-slate-200 p-7 min-h-[760px] ${className}`}
      >
        <header
          style={{ borderColor: accentColor }}
          className="pb-4 mb-5 border-b-2 flex flex-col gap-1"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h1 className="font-display font-extrabold text-2xl tracking-tight text-[#101440]">
              {fullName}
            </h1>
            <span
              style={{ color: accentColor }}
              className="text-[10px] font-mono font-semibold uppercase tracking-wider shrink-0"
            >
              {templateId === 'fresher-resume' ? 'Graduate Profile' : 'Engineering Resume'}
            </span>
          </div>
          <p style={{ color: accentColor }} className="text-xs font-semibold">
            {title}
          </p>
          {contactItems.length > 0 && (
            <p className="text-[9.5px] text-slate-600 mt-1">{contactItems.join('  ·  ')}</p>
          )}
        </header>
        {renderSummary()}
        {templateId === 'fresher-resume' ? (
          <>
            {renderEducation()}
            {renderProjects()}
            {renderSkills(true)}
            {renderExperience()}
          </>
        ) : (
          <>
            {renderSkills(true)}
            {renderProjects()}
            {renderExperience()}
            {renderEducation()}
          </>
        )}
        {renderCertifications()}
        {renderLanguages()}
      </div>
    );
  }

  // Default Template 1: Modern Professional
  return (
    <div
      className={`bg-white text-[#101440] rounded-lg shadow-sm border border-slate-200 p-7 min-h-[760px] ${className}`}
    >
      <header className="flex items-stretch gap-3.5 pb-4 mb-5 border-b border-slate-200">
        <div style={{ backgroundColor: accentColor }} className="w-1.5 rounded-full shrink-0" />
        <div className="min-w-0">
          <h1 className="font-display font-extrabold text-2xl tracking-tight text-[#101440]">
            {fullName}
          </h1>
          <p style={{ color: accentColor }} className="text-xs font-semibold mt-0.5">
            {title}
          </p>
          {contactItems.length > 0 && (
            <p className="text-[9.5px] text-slate-600 mt-1.5">{contactItems.join('  ·  ')}</p>
          )}
        </div>
      </header>
      {renderSummary()}
      {renderExperience()}
      {renderEducation()}
      {renderProjects()}
      {renderSkills(false)}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>{renderCertifications()}</div>
        <div>{renderLanguages()}</div>
      </div>
    </div>
  );
};
