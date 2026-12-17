import { jsPDF } from 'jspdf';
import { ResumeData, TemplateId } from '../types/resume';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return [84, 56, 230];
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return [Number.isNaN(r) ? 84 : r, Number.isNaN(g) ? 56 : g, Number.isNaN(b) ? 230 : b];
}

export function downloadResumePdf(
  data: ResumeData,
  templateId: TemplateId,
  accentHex: string
): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 42;
  const contentWidth = pageWidth - margin * 2;
  const [ar, ag, ab] = hexToRgb(accentHex);

  let y = 46;

  const checkPageBreak = (needed = 24) => {
    if (y + needed > pageHeight - 40) {
      doc.addPage();
      y = 44;
    }
  };

  const drawSectionHeading = (title: string) => {
    checkPageBreak(36);
    y += 8;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(ar, ag, ab);
    doc.text(title.toUpperCase(), margin, y);
    y += 5;
    doc.setDrawColor(ar, ag, ab);
    doc.setLineWidth(0.75);
    doc.line(margin, y, pageWidth - margin, y);
    y += 14;
  };

  const drawWrappedText = (text: string, fontSize = 9.5, isBold = false, color: [number, number, number] = [30, 41, 59], maxW = contentWidth, xPos = margin) => {
    doc.setFont('helvetica', isBold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text, maxW);
    for (const line of lines) {
      checkPageBreak(15);
      doc.text(line, xPos, y);
      y += fontSize * 1.42;
    }
  };

  // Header Styling varies cleanly by template
  const fullName = data.personal.fullName.trim() || 'Your Name';
  const title = data.personal.title.trim() || 'Professional Title';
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

  // Template 6: Creative Portfolio two-column PDF layout
  if (templateId === 'creative-portfolio') {
    const sidebarWidth = 178;
    const mainX = sidebarWidth + 24;
    const mainWidth = pageWidth - mainX - margin + 10;

    // Draw light tinted sidebar background
    doc.setFillColor(
      Math.min(255, Math.round(ar * 0.08 + 255 * 0.92)),
      Math.min(255, Math.round(ag * 0.08 + 255 * 0.92)),
      Math.min(255, Math.round(ab * 0.08 + 255 * 0.92))
    );
    doc.rect(0, 0, sidebarWidth, pageHeight, 'F');

    let sy = 46;
    doc.setFillColor(ar, ag, ab);
    doc.rect(24, sy - 14, 34, 3.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(17);
    doc.setTextColor(16, 20, 64);
    const nameLines = doc.splitTextToSize(fullName, sidebarWidth - 42);
    doc.text(nameLines, 24, sy);
    sy += nameLines.length * 19;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(ar, ag, ab);
    const titleLines = doc.splitTextToSize(title, sidebarWidth - 42);
    doc.text(titleLines, 24, sy);
    sy += titleLines.length * 13 + 12;

    if (contactItems.length > 0) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(ar, ag, ab);
      doc.text('CONTACT', 24, sy);
      sy += 12;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(51, 65, 85);
      for (const item of contactItems) {
        const lines = doc.splitTextToSize(item, sidebarWidth - 42);
        doc.text(lines, 24, sy);
        sy += lines.length * 11 + 2;
      }
      sy += 10;
    }

    const validSkillsSide = data.skills.map((s) => s.trim()).filter(Boolean);
    if (validSkillsSide.length > 0) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(ar, ag, ab);
      doc.text('SKILLS', 24, sy);
      sy += 12;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(30, 41, 59);
      for (const sk of validSkillsSide) {
        const lines = doc.splitTextToSize(`• ${sk}`, sidebarWidth - 42);
        doc.text(lines, 24, sy);
        sy += lines.length * 11.5;
      }
      sy += 10;
    }

    const validLangsSide = data.languages.filter((l) => l.name.trim());
    if (validLangsSide.length > 0) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(ar, ag, ab);
      doc.text('LANGUAGES', 24, sy);
      sy += 12;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(30, 41, 59);
      for (const lang of validLangsSide) {
        doc.text(`${lang.name}${lang.proficiency ? ` (${lang.proficiency})` : ''}`, 24, sy);
        sy += 12;
      }
    }

    // Main Right Column
    let my = 46;
    const drawMainHeading = (label: string) => {
      if (my > pageHeight - 60) {
        doc.addPage();
        my = 44;
      }
      my += 4;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(ar, ag, ab);
      doc.text(label.toUpperCase(), mainX, my);
      my += 4;
      doc.setDrawColor(ar, ag, ab);
      doc.setLineWidth(0.6);
      doc.line(mainX, my, pageWidth - 28, my);
      my += 13;
    };

    const drawMainText = (txt: string, size = 9, bold = false, col: [number, number, number] = [51, 65, 85]) => {
      doc.setFont('helvetica', bold ? 'bold' : 'normal');
      doc.setFontSize(size);
      doc.setTextColor(col[0], col[1], col[2]);
      const lines = doc.splitTextToSize(txt, mainWidth);
      for (const line of lines) {
        if (my > pageHeight - 40) {
          doc.addPage();
          my = 44;
        }
        doc.text(line, mainX, my);
        my += size * 1.4;
      }
    };

    if (data.summary.trim()) {
      drawMainHeading('Professional Summary');
      drawMainText(data.summary.trim(), 9.2);
      my += 6;
    }

    const validProjsMain = data.projects.filter((p) => p.name.trim() || p.description.trim());
    if (validProjsMain.length > 0) {
      drawMainHeading('Projects');
      for (const proj of validProjsMain) {
        drawMainText(proj.name || 'Project', 9.5, true, [16, 20, 64]);
        if (proj.technologies.trim()) drawMainText(proj.technologies.trim(), 8.5, true, [ar, ag, ab]);
        if (proj.description.trim()) drawMainText(proj.description.trim(), 9);
        my += 5;
      }
    }

    const validExpMain = data.experience.filter((e) => e.jobTitle.trim() || e.company.trim());
    if (validExpMain.length > 0) {
      drawMainHeading('Work Experience');
      for (const exp of validExpMain) {
        drawMainText(
          `${exp.jobTitle || 'Role'}${exp.company ? ` — ${exp.company}` : ''} (${[exp.startDate, exp.current ? 'Present' : exp.endDate].filter(Boolean).join(' – ')})`,
          9.5,
          true,
          [16, 20, 64]
        );
        if (exp.responsibilities.trim()) {
          for (const b of exp.responsibilities.split('\n').map((l) => l.trim()).filter(Boolean)) {
            drawMainText(b.startsWith('-') ? `• ${b.slice(1).trim()}` : `• ${b}`, 9);
          }
        }
        my += 5;
      }
    }

    const validEduMain = data.education.filter((e) => e.degree.trim() || e.college.trim());
    if (validEduMain.length > 0) {
      drawMainHeading('Education');
      for (const edu of validEduMain) {
        drawMainText(edu.degree || 'Degree', 9.5, true, [16, 20, 64]);
        drawMainText(
          [edu.college, [edu.startYear, edu.endYear].filter(Boolean).join(' – '), edu.grade].filter(Boolean).join(' · '),
          8.8
        );
        my += 4;
      }
    }

    const validCertsMain = data.certifications.filter((c) => c.name.trim());
    if (validCertsMain.length > 0) {
      drawMainHeading('Certifications');
      for (const cert of validCertsMain) {
        drawMainText(`• ${[cert.name, cert.issuer, cert.year].filter(Boolean).join(' · ')}`, 8.8);
      }
    }

    const safeFileCreative = (data.personal.fullName.trim() || 'ResumeSpark-Resume')
      .replace(/[^a-z0-9\-_ ]/gi, '')
      .replace(/\s+/g, '_');
    doc.save(`${safeFileCreative}_Resume.pdf`);
    return;
  }

  if (templateId === 'corporate-executive') {
    doc.setFillColor(ar, ag, ab);
    doc.rect(0, 0, pageWidth, 88, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(255, 255, 255);
    doc.text(fullName, margin, 38);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(237, 235, 255);
    doc.text(title, margin, 56);
    doc.setFontSize(8.5);
    doc.text(doc.splitTextToSize(contactItems.join('  |  '), contentWidth), margin, 72);
    y = 110;
  } else if (templateId === 'minimal-classic') {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(21);
    doc.setTextColor(16, 20, 64);
    doc.text(fullName, pageWidth / 2, y, { align: 'center' });
    y += 16;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(ar, ag, ab);
    doc.text(title, pageWidth / 2, y, { align: 'center' });
    y += 14;
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    const contactStr = contactItems.join('  •  ');
    const cLines = doc.splitTextToSize(contactStr, contentWidth);
    doc.text(cLines, pageWidth / 2, y, { align: 'center' });
    y += cLines.length * 12 + 8;
  } else {
    doc.setFillColor(ar, ag, ab);
    doc.rect(margin, y - 16, 4, 42, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(16, 20, 64);
    doc.text(fullName, margin + 12, y);
    y += 16;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(ar, ag, ab);
    doc.text(title, margin + 12, y);
    y += 15;
    if (contactItems.length > 0) {
      drawWrappedText(contactItems.join('  ·  '), 8.5, false, [71, 85, 105]);
    }
    y += 4;
  }

  // Summary
  if (data.summary.trim()) {
    drawSectionHeading('Professional Summary');
    drawWrappedText(data.summary.trim(), 9.5, false, [30, 41, 59]);
  }

  const renderEducation = () => {
    const validEdu = data.education.filter((e) => e.degree.trim() || e.college.trim());
    if (validEdu.length === 0) return;
    drawSectionHeading('Education');
    for (const edu of validEdu) {
      checkPageBreak(34);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(16, 20, 64);
      doc.text(edu.degree || 'Degree', margin, y);
      const dates = [edu.startYear, edu.endYear].filter(Boolean).join(' – ');
      if (dates) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(100, 116, 139);
        doc.text(dates, pageWidth - margin, y, { align: 'right' });
      }
      y += 13;
      const sub = [edu.college, edu.grade ? `Score: ${edu.grade}` : ''].filter(Boolean).join('  ·  ');
      if (sub) {
        drawWrappedText(sub, 9, false, [71, 85, 105]);
      }
      y += 4;
    }
  };

  const renderExperience = () => {
    const validExp = data.experience.filter((e) => e.jobTitle.trim() || e.company.trim());
    if (validExp.length === 0) return;
    drawSectionHeading('Experience');
    for (const exp of validExp) {
      checkPageBreak(42);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(16, 20, 64);
      doc.text(`${exp.jobTitle || 'Role'}${exp.company ? ` — ${exp.company}` : ''}`, margin, y);
      const dates = [exp.startDate, exp.current ? 'Present' : exp.endDate].filter(Boolean).join(' – ');
      if (dates) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(100, 116, 139);
        doc.text(dates, pageWidth - margin, y, { align: 'right' });
      }
      y += 13;
      if (exp.responsibilities.trim()) {
        const bullets = exp.responsibilities.split('\n').map((l) => l.trim()).filter(Boolean);
        for (const bullet of bullets) {
          drawWrappedText(bullet.startsWith('-') ? `• ${bullet.slice(1).trim()}` : `• ${bullet}`, 9.2, false, [51, 65, 85]);
        }
      }
      y += 4;
    }
  };

  const renderProjects = () => {
    const validProjects = data.projects.filter((p) => p.name.trim() || p.description.trim());
    if (validProjects.length === 0) return;
    drawSectionHeading('Projects');
    for (const proj of validProjects) {
      checkPageBreak(40);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(16, 20, 64);
      doc.text(proj.name || 'Project', margin, y);
      if (proj.githubUrl.trim()) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(ar, ag, ab);
        doc.text(proj.githubUrl.trim(), pageWidth - margin, y, { align: 'right' });
      }
      y += 13;
      if (proj.technologies.trim()) {
        drawWrappedText(`Stack: ${proj.technologies.trim()}`, 8.8, true, [ar, ag, ab]);
      }
      if (proj.description.trim()) {
        drawWrappedText(proj.description.trim(), 9.2, false, [51, 65, 85]);
      }
      y += 4;
    }
  };

  const renderSkills = () => {
    const validSkills = data.skills.map((s) => s.trim()).filter(Boolean);
    if (validSkills.length === 0) return;
    drawSectionHeading('Technical Skills');
    drawWrappedText(validSkills.join('  ·  '), 9.5, false, [30, 41, 59]);
  };

  // Order sections intelligently for Freshers vs Experienced
  if (templateId === 'fresher-resume' || templateId === 'software-developer') {
    renderSkills();
    renderProjects();
    renderEducation();
    renderExperience();
  } else {
    renderExperience();
    renderEducation();
    renderProjects();
    renderSkills();
  }

  // Certifications
  const validCerts = data.certifications.filter((c) => c.name.trim());
  if (validCerts.length > 0) {
    drawSectionHeading('Certifications');
    for (const cert of validCerts) {
      const line = [cert.name, cert.issuer, cert.year].filter(Boolean).join(' · ');
      drawWrappedText(`• ${line}`, 9.2, false, [51, 65, 85]);
    }
  }

  // Languages
  const validLangs = data.languages.filter((l) => l.name.trim());
  if (validLangs.length > 0) {
    drawSectionHeading('Languages');
    const langLine = validLangs
      .map((l) => (l.proficiency ? `${l.name} (${l.proficiency})` : l.name))
      .join('  ·  ');
    drawWrappedText(langLine, 9.2, false, [51, 65, 85]);
  }

  const safeFile = (data.personal.fullName.trim() || 'ResumeSpark-Resume')
    .replace(/[^a-z0-9\-_ ]/gi, '')
    .replace(/\s+/g, '_');

  doc.save(`${safeFile}_Resume.pdf`);
}
