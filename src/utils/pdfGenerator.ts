import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generateRealityPDF = (data: any) => {
  if (!data) {
    console.error("No data provided to PDF generator");
    return;
  }
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;

  // --- BRANDING HEADER ---
  const addHeader = () => {
    doc.setFillColor(15, 15, 15); // Deep Dark
    doc.rect(0, 0, pageWidth, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('BEFOREYOU', margin, 20);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(150, 150, 150);
    doc.text('REALITY INTELLIGENCE REPORT', margin, 28);
    
    doc.setTextColor(100, 100, 100);
    doc.text(`DATE: ${new Date().toLocaleDateString()}`, pageWidth - margin - 40, 20);
  };

  // --- BRANDING FOOTER ---
  const addFooter = (pageNumber: number) => {
    doc.setFillColor(15, 15, 15);
    doc.rect(0, pageHeight - 15, pageWidth, 15, 'F');
    
    doc.setTextColor(100, 100, 100);
    doc.setFontSize(8);
    doc.text('CONFIDENTIAL REALITY AUDIT • POWERED BY CLAW-LOGIC ENGINE V4.2', margin, pageHeight - 7);
    doc.text(`PAGE ${pageNumber}`, pageWidth - margin - 15, pageHeight - 7);
  };

  // Start Content
  addHeader();
  
  let yPos = 55;

  // Title
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(`QUERY: "${data.decision?.toUpperCase()}"`, margin, yPos);
  yPos += 15;

  // Core Truth Banner
  doc.setFillColor(245, 245, 245);
  doc.rect(margin, yPos, pageWidth - (margin * 2), 30, 'F');
  doc.setDrawColor(200, 200, 200);
  doc.rect(margin, yPos, pageWidth - (margin * 2), 30, 'S');
  
  doc.setTextColor(50, 50, 50);
  doc.setFontSize(10);
  doc.text('ABSOLUTE CORE TRUTH:', margin + 5, yPos + 10);
  
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'italic');
  const truthLines = doc.splitTextToSize(data.interpretation?.core_truth || "No core truth mined.", pageWidth - (margin * 2) - 10);
  doc.text(truthLines, margin + 5, yPos + 20);
  yPos += 45;

  // Metrics Table
  autoTable(doc, {
    startY: yPos,
    head: [['Metric', 'Value', 'Assessment']],
    body: [
      ['Reality Gap', `${data.interpretation?.reality_gap_percent}%`, (data.interpretation?.reality_gap_percent || 0) < -30 ? 'CRITICAL DISTORTION' : 'NOMINAL'],
      ['Truth Density', `${data.interpretation?.truth_density}%`, (data.interpretation?.truth_density || 0) > 70 ? 'HIGH FIDELITY' : 'LOW SIGNAL'],
      ['Survival Score', `${data.simulations?.[0]?.survival_score || 0}%`, 'PRIMARY PATH']
    ],
    theme: 'grid',
    headStyles: { fillColor: [30, 30, 30] as any },
    margin: { left: margin, right: margin }
  });
  
  yPos = (doc as any).lastAutoTable.finalY + 20;

  // Hidden Truths Section
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('HIDDEN REALITY SIGNALS (UNSPOKEN TRUTHS)', margin, yPos);
  yPos += 10;
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  (data.interpretation?.hidden_truths || []).forEach((truth: string) => {
    const lines = doc.splitTextToSize(`• ${truth}`, pageWidth - (margin * 2));
    doc.text(lines, margin, yPos);
    yPos += (lines.length * 5) + 2;
  });
  
  yPos += 10;

  // Simulations Section
  if (yPos > pageHeight - 60) {
    doc.addPage();
    addHeader();
    yPos = 55;
  }

  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('SIMULATED OUTCOME SCENARIOS', margin, yPos);
  yPos += 10;

  (data.simulations || []).forEach((sim: any, index: number) => {
    if (yPos > pageHeight - 40) {
      doc.addPage();
      addHeader();
      yPos = 55;
    }
    
    doc.setFillColor(250, 250, 250);
    doc.rect(margin, yPos, pageWidth - (margin * 2), 40, 'F');
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(`${index + 1}. ${sim.path_name} [VERDICT: ${sim.verdict}]`, margin + 5, yPos + 10);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    const descLines = doc.splitTextToSize(sim.description, pageWidth - (margin * 2) - 10);
    doc.text(descLines, margin + 5, yPos + 20);
    
    doc.setFont('helvetica', 'bold');
    doc.text(`REALITY CHECK: ${sim.reality_check}`, margin + 5, yPos + 35);
    
    yPos += 50;
  });

  // Add Page numbers manually to all pages
  const pageCount = (doc as any).internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    addFooter(i);
  }

  // Save the PDF
  doc.save(`BeforeYou_Reality_Report_${data.decision?.replace(/\s+/g, '_')}.pdf`);
};
