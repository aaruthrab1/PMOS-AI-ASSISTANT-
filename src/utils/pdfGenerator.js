import { formatDate } from '../utils/dateUtils.js';

/**
 * Generate the doctor report PDF using jsPDF + jsPDF-autotable
 */
export async function generateDoctorReport({ healthStory, quizResult, periodLogs, userName, reportData }) {
  // Dynamic import to avoid large bundle at startup
  const { default: jsPDF } = await import('jspdf');
  await import('jspdf-autotable');

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 18;
  const contentW = pageW - margin * 2;

  // ===== HEADER =====
  doc.setFillColor(212, 99, 127); // brand-rose
  doc.rect(0, 0, pageW, 28, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('Cyra', margin, 12);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Cyra Health Report', margin, 20);
  if (reportData?.meta?.reportId) {
    doc.setFontSize(8);
    doc.text(reportData.meta.reportId, pageW - margin, 12, { align: 'right' });
  }
  doc.setFontSize(10);
  doc.text(`Generated: ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}`, pageW - margin, 20, { align: 'right' });

  // ===== PATIENT INFO =====
  let y = 36;
  doc.setTextColor(10, 10, 10);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  if (userName) {
    doc.text(`Patient: ${userName}`, margin, y);
    y += 6;
  }
  if (quizResult) {
    doc.setFillColor(
      quizResult.riskLevel === 'high' ? 253 : quizResult.riskLevel === 'moderate' ? 255 : 232,
      quizResult.riskLevel === 'high' ? 237 : quizResult.riskLevel === 'moderate' ? 243 : 245,
      quizResult.riskLevel === 'high' ? 240 : quizResult.riskLevel === 'moderate' ? 224 : 239,
    );
    doc.roundedRect(margin, y, contentW, 16, 3, 3, 'F');
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(`PMOS Pattern Level: ${quizResult.riskLevel?.toUpperCase() || '—'}`, margin + 4, y + 6);
    doc.setFont('helvetica', 'normal');
    if (quizResult.flaggedSymptoms?.length) {
      doc.text(`Flagged patterns: ${quizResult.flaggedSymptoms.join(', ')}`, margin + 4, y + 12);
    }
    y += 22;
  }

  // ===== AI HEALTH STORY =====
  if (healthStory) {
    const sections = healthStory.split('\n\n');
    sections.forEach(section => {
      const lines = section.split('\n');
      const header = lines[0];
      const body = lines.slice(1).join('\n');

      if (header.startsWith('(') || header.match(/^\d\./)) {
        // Section header
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(212, 99, 127);
        const wrapped = doc.splitTextToSize(header, contentW);
        doc.text(wrapped, margin, y);
        y += wrapped.length * 5 + 2;

        // Body
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(75, 75, 106);
        doc.setFontSize(10);
        const bodyWrapped = doc.splitTextToSize(body, contentW);
        doc.text(bodyWrapped, margin, y);
        y += bodyWrapped.length * 4.5 + 6;
      } else {
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(75, 75, 106);
        doc.setFontSize(10);
        const wrapped = doc.splitTextToSize(section, contentW);
        doc.text(wrapped, margin, y);
        y += wrapped.length * 4.5 + 6;
      }

      if (y > 260) {
        doc.addPage();
        y = 20;
      }
    });
  }

  // ===== PERIOD LOG TABLE =====
  if (periodLogs && periodLogs.length > 0) {
    if (y > 220) { doc.addPage(); y = 20; }

    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(212, 99, 127);
    doc.text('Cycle Log (Last 3 Months)', margin, y);
    y += 6;

    const recent = [...periodLogs]
      .sort((a, b) => new Date(b.startDate) - new Date(a.startDate))
      .slice(0, 6);

    const rows = recent.map(p => {
      const len = p.startDate && p.endDate
        ? Math.ceil((new Date(p.endDate) - new Date(p.startDate)) / (1000 * 60 * 60 * 24)) + ' days'
        : '—';
      return [
        formatDate(p.startDate),
        formatDate(p.endDate),
        p.flow || '—',
        p.pain != null ? `${p.pain}/5` : '—',
      ];
    });

    doc.autoTable({
      startY: y,
      head: [['Start Date', 'End Date', 'Flow', 'Pain']],
      body: rows,
      margin: { left: margin, right: margin },
      styles: { fontSize: 9, cellPadding: 3 },
      headStyles: { fillColor: [212, 99, 127], textColor: 255 },
      alternateRowStyles: { fillColor: [255, 245, 248] },
      theme: 'grid',
    });
    y = doc.lastAutoTable.finalY + 10;
  }

  // ===== RECOMMENDED TESTS =====
  if (y > 240) { doc.addPage(); y = 20; }
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(212, 99, 127);
  doc.text('Recommended Tests to Ask Your Doctor About', margin, y);
  y += 6;
  const tests = [
    ['AMH', 'Egg reserve and ovarian health'],
    ['LH:FSH ratio', 'Hormone balance signal for PMOS'],
    ['Fasting insulin', 'How your body processes sugar'],
    ['TSH (Thyroid)', 'Rules out thyroid as cause of symptoms'],
    ['Pelvic ultrasound', 'Checks ovary structure'],
  ];
  doc.autoTable({
    startY: y,
    head: [['Test', 'What It Checks']],
    body: tests,
    margin: { left: margin, right: margin },
    styles: { fontSize: 9, cellPadding: 3 },
    headStyles: { fillColor: [212, 99, 127], textColor: 255 },
    alternateRowStyles: { fillColor: [248, 247, 255] },
    theme: 'grid',
  });
  y = doc.lastAutoTable.finalY + 10;

  // ===== FOOTER =====
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(180);
    doc.setFont('helvetica', 'normal');
    doc.text('Prepared using Cyra — for awareness only, not a diagnosis. Please review with a qualified healthcare professional.', margin, 287, { maxWidth: contentW });
    doc.text(`Page ${i} of ${pageCount}`, pageW - margin, 292, { align: 'right' });
  }

  doc.save(`Cyra_Health_Report_${new Date().toISOString().split('T')[0]}.pdf`);
}
