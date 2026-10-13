import { jsPDF } from 'jspdf';

// Helper Vector Chart Drawers for jsPDF Executive Reports

export interface ChartColors {
  primaryNavy: [number, number, number];
  accentGreen: [number, number, number];
  accentRed: [number, number, number];
  accentAmber: [number, number, number];
  darkSlate: [number, number, number];
  textMuted: [number, number, number];
  borderLight: [number, number, number];
}

export const PDF_COLORS: ChartColors = {
  primaryNavy: [0, 48, 135],
  accentGreen: [0, 166, 81],
  accentRed: [227, 6, 19],
  accentAmber: [245, 158, 11],
  darkSlate: [30, 41, 59],
  textMuted: [100, 116, 139],
  borderLight: [226, 232, 240]
};

/**
 * 1. Stacked Horizontal Sentiment Bar Chart
 */
export function drawSentimentStackedBar(
  doc: jsPDF,
  x: number,
  y: number,
  width: number,
  height: number,
  pos: number,
  neu: number,
  neg: number
): void {
  const total = pos + neu + neg || 100;
  const posWidth = (pos / total) * width;
  const neuWidth = (neu / total) * width;
  const negWidth = (neg / total) * width;

  // Background track
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(x, y, width, height, height / 2, height / 2, 'F');

  // Positive segment (Green)
  if (posWidth > 0) {
    doc.setFillColor(...PDF_COLORS.accentGreen);
    doc.roundedRect(x, y, posWidth + (neuWidth === 0 && negWidth === 0 ? 0 : 2), height, height / 2, height / 2, 'F');
  }

  // Neutral segment (Gray/Muted)
  if (neuWidth > 0) {
    doc.setFillColor(148, 163, 184);
    doc.rect(x + posWidth, y, neuWidth, height, 'F');
  }

  // Negative segment (Red)
  if (negWidth > 0) {
    doc.setFillColor(...PDF_COLORS.accentRed);
    doc.roundedRect(x + posWidth + neuWidth - 2, y, negWidth + 2, height, height / 2, height / 2, 'F');
  }

  // Segment labels inside or above
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);

  // Legend Chips below
  const legendY = y + height + 5;
  const itemSpacing = width / 3;

  // Positive Legend
  doc.setFillColor(...PDF_COLORS.accentGreen);
  doc.circle(x + 3, legendY - 1, 2, 'F');
  doc.setTextColor(...PDF_COLORS.darkSlate);
  doc.text(`Positif: ${pos}%`, x + 7, legendY);

  // Neutral Legend
  doc.setFillColor(148, 163, 184);
  doc.circle(x + itemSpacing + 3, legendY - 1, 2, 'F');
  doc.text(`Netral: ${neu}%`, x + itemSpacing + 7, legendY);

  // Negative Legend
  doc.setFillColor(...PDF_COLORS.accentRed);
  doc.circle(x + itemSpacing * 2 + 3, legendY - 1, 2, 'F');
  doc.text(`Negatif: ${neg}%`, x + itemSpacing * 2 + 7, legendY);
}

/**
 * 2. Circular Gauge Chart for Public Trust Index
 */
export function drawCircularTrustGauge(
  doc: jsPDF,
  cx: number,
  cy: number,
  radius: number,
  score: number
): void {
  // Outer background circle
  doc.setFillColor(241, 245, 249);
  doc.setDrawColor(...PDF_COLORS.borderLight);
  doc.setLineWidth(0.5);
  doc.circle(cx, cy, radius, 'FD');

  // Track arc or segments
  const isKritis = score <= 40;
  const isWaspada = score > 40 && score <= 70;
  const gaugeColor = isKritis ? PDF_COLORS.accentRed : isWaspada ? PDF_COLORS.accentAmber : PDF_COLORS.accentGreen;

  // Middle progress indicator ring
  doc.setDrawColor(...gaugeColor);
  doc.setLineWidth(3);
  doc.circle(cx, cy, radius - 3.5, 'S');

  // Inner circle
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.3);
  doc.circle(cx, cy, radius - 6.5, 'FD');

  // Center Score Text
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(...PDF_COLORS.darkSlate);
  doc.text(`${score}`, cx, cy + 2, { align: 'center' });

  doc.setFontSize(6.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...PDF_COLORS.textMuted);
  doc.text('/100', cx, cy + 6.5, { align: 'center' });

  // Zone Label below gauge
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(...gaugeColor);
  const zoneLabel = isKritis ? 'ZONA KRITIS' : isWaspada ? 'ZONA WASPADA' : 'ZONA AMAN';
  doc.text(zoneLabel, cx, cy + radius + 5, { align: 'center' });
}

/**
 * 3. Five-Axis Radar / Polygon Chart for Emotion Analysis
 */
export function drawRadarEmotionChart(
  doc: jsPDF,
  cx: number,
  cy: number,
  radius: number,
  emotions: { label: string; value: number }[]
): void {
  const numAxes = emotions.length || 5;
  const angleStep = (Math.PI * 2) / numAxes;
  const startAngle = -Math.PI / 2; // top

  // 1. Concentric reference pentagons (25%, 50%, 75%, 100%)
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.3);

  [0.25, 0.5, 0.75, 1.0].forEach(level => {
    const points: [number, number][] = [];
    for (let i = 0; i < numAxes; i++) {
      const angle = startAngle + i * angleStep;
      const r = radius * level;
      points.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
    }

    for (let i = 0; i < points.length; i++) {
      const next = points[(i + 1) % points.length];
      doc.line(points[i][0], points[i][1], next[0], next[1]);
    }
  });

  // 2. Spokes from center to vertices
  doc.setDrawColor(203, 213, 225);
  for (let i = 0; i < numAxes; i++) {
    const angle = startAngle + i * angleStep;
    const px = cx + radius * Math.cos(angle);
    const py = cy + radius * Math.sin(angle);
    doc.line(cx, cy, px, py);
  }

  // 3. Data Polygon
  const dataPoints: [number, number][] = emotions.map((item, i) => {
    const angle = startAngle + i * angleStep;
    const ratio = Math.min(100, Math.max(10, item.value)) / 100;
    const r = radius * ratio;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  });

  // Draw filled polygon background
  doc.setFillColor(0, 48, 135);
  doc.setDrawColor(...PDF_COLORS.primaryNavy);
  doc.setLineWidth(1.2);

  for (let i = 0; i < dataPoints.length; i++) {
    const next = dataPoints[(i + 1) % dataPoints.length];
    doc.line(dataPoints[i][0], dataPoints[i][1], next[0], next[1]);
  }

  // Draw vertices dots & value labels
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.5);

  emotions.forEach((item, i) => {
    const angle = startAngle + i * angleStep;
    const pt = dataPoints[i];

    // Point dot
    doc.setFillColor(...PDF_COLORS.primaryNavy);
    doc.circle(pt[0], pt[1], 1.5, 'F');

    // Label outside the radar
    const labelR = radius + 6;
    const lx = cx + labelR * Math.cos(angle);
    const ly = cy + labelR * Math.sin(angle);

    let align: 'center' | 'left' | 'right' = 'center';
    if (Math.abs(Math.cos(angle)) > 0.3) {
      align = Math.cos(angle) > 0 ? 'left' : 'right';
    }

    doc.setTextColor(...PDF_COLORS.darkSlate);
    doc.text(`${item.label} (${item.value}%)`, lx, ly, { align });
  });
}

/**
 * 4. 5-Phase Escalation Pipeline Diagram
 */
export function drawTimelinePipeline(
  doc: jsPDF,
  x: number,
  y: number,
  width: number,
  activePhaseIndex: number = 2
): void {
  const phases = [
    { no: '1', title: 'Muncul', status: 'Selesai' },
    { no: '2', title: 'Perhatian', status: 'Selesai' },
    { no: '3', title: 'Viral', status: 'Fase Aktif' },
    { no: '4', title: 'Krisis', status: 'Antisipasi' },
    { no: '5', title: 'Pasca', status: 'Target' }
  ];

  const step = width / (phases.length - 1);

  // Background connecting line
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(1.5);
  doc.line(x, y + 5, x + width, y + 5);

  // Active colored line progress
  const activeX = x + activePhaseIndex * step;
  doc.setDrawColor(...PDF_COLORS.primaryNavy);
  doc.setLineWidth(1.8);
  doc.line(x, y + 5, activeX, y + 5);

  phases.forEach((p, idx) => {
    const px = x + idx * step;
    const isActive = idx === activePhaseIndex;
    const isCompleted = idx < activePhaseIndex;

    // Milestone circle
    if (isActive) {
      doc.setFillColor(...PDF_COLORS.accentRed);
      doc.setDrawColor(254, 202, 202);
      doc.setLineWidth(2);
      doc.circle(px, y + 5, 4.5, 'FD');
    } else if (isCompleted) {
      doc.setFillColor(...PDF_COLORS.accentGreen);
      doc.setDrawColor(187, 247, 208);
      doc.setLineWidth(1.5);
      doc.circle(px, y + 5, 3.8, 'FD');
    } else {
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(1.2);
      doc.circle(px, y + 5, 3.5, 'FD');
    }

    // Number inside
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.5);
    doc.setTextColor(isActive || isCompleted ? 255 : 100, isActive || isCompleted ? 255 : 116, isActive || isCompleted ? 255 : 139);
    doc.text(p.no, px, y + 6.5, { align: 'center' });

    // Phase Title
    doc.setFontSize(7);
    doc.setTextColor(...PDF_COLORS.darkSlate);
    doc.text(p.title, px, y + 14, { align: 'center' });

    // Badge below
    doc.setFontSize(5.5);
    doc.setTextColor(isActive ? PDF_COLORS.accentRed[0] : isCompleted ? PDF_COLORS.accentGreen[0] : PDF_COLORS.textMuted[0], isActive ? PDF_COLORS.accentRed[1] : isCompleted ? PDF_COLORS.accentGreen[1] : PDF_COLORS.textMuted[1], isActive ? PDF_COLORS.accentRed[2] : isCompleted ? PDF_COLORS.accentGreen[2] : PDF_COLORS.textMuted[2]);
    doc.text(p.status, px, y + 18, { align: 'center' });
  });
}

/**
 * 5. Historical Trend Area Sparkline Chart (30 Days Simulation)
 */
export function drawTrendSparkline(
  doc: jsPDF,
  x: number,
  y: number,
  width: number,
  height: number,
  baseScore: number = 65
): void {
  // Chart Container
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(...PDF_COLORS.borderLight);
  doc.setLineWidth(0.4);
  doc.roundedRect(x, y, width, height, 2, 2, 'FD');

  // Horizontal Grid Lines
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.2);
  [0.25, 0.5, 0.75].forEach(ratio => {
    const gy = y + height * ratio;
    doc.line(x + 2, gy, x + width - 2, gy);
  });

  // Generate 12 sample trend points over time
  const pointsCount = 12;
  const xStep = (width - 12) / (pointsCount - 1);
  const dataPoints: [number, number][] = [];

  for (let i = 0; i < pointsCount; i++) {
    const wave = Math.sin(i * 0.8) * 12 + Math.cos(i * 0.4) * 6;
    const val = Math.min(95, Math.max(15, baseScore + wave));
    const px = x + 6 + i * xStep;
    const py = y + height - (val / 100) * (height - 8) - 4;
    dataPoints.push([px, py]);
  }

  // Draw Line
  doc.setDrawColor(...PDF_COLORS.primaryNavy);
  doc.setLineWidth(1.2);
  for (let i = 0; i < dataPoints.length - 1; i++) {
    doc.line(dataPoints[i][0], dataPoints[i][1], dataPoints[i + 1][0], dataPoints[i + 1][1]);
  }

  // Draw Point Dots
  dataPoints.forEach(([px, py], i) => {
    if (i === 0 || i === dataPoints.length - 1 || i % 3 === 0) {
      doc.setFillColor(...PDF_COLORS.primaryNavy);
      doc.circle(px, py, 1.2, 'F');
    }
  });

  // X Axis Labels
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6);
  doc.setTextColor(...PDF_COLORS.textMuted);
  doc.text('H-30', x + 6, y + height + 3.5);
  doc.text('H-15', x + width / 2, y + height + 3.5, { align: 'center' });
  doc.text('Hari Ini (Puncak)', x + width - 6, y + height + 3.5, { align: 'right' });
}

/**
 * 6. Horizontal Bar Comparison for Media Platforms
 */
export function drawHorizontalBarComparison(
  doc: jsPDF,
  x: number,
  y: number,
  width: number,
  platforms: { name: string; percent: number; color: [number, number, number] }[]
): void {
  const rowHeight = 7.5;
  const labelWidth = 32;
  const barMaxWidth = width - labelWidth - 14;

  platforms.forEach((p, idx) => {
    const rowY = y + idx * rowHeight;

    // Platform name
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(...PDF_COLORS.darkSlate);
    doc.text(p.name, x, rowY + 4.5);

    // Bar background
    doc.setFillColor(241, 245, 249);
    doc.roundedRect(x + labelWidth, rowY + 1, barMaxWidth, 4, 1, 1, 'F');

    // Filled progress bar
    const filledWidth = Math.max(2, (p.percent / 100) * barMaxWidth);
    doc.setFillColor(...p.color);
    doc.roundedRect(x + labelWidth, rowY + 1, filledWidth, 4, 1, 1, 'F');

    // Percentage value
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...PDF_COLORS.textMuted);
    doc.text(`${p.percent}%`, x + labelWidth + barMaxWidth + 3, rowY + 4.2);
  });
}
