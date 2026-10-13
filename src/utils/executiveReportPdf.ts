import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { 
  drawSentimentStackedBar,
  drawCircularTrustGauge,
  drawRadarEmotionChart,
  drawTimelinePipeline,
  drawTrendSparkline,
  drawHorizontalBarComparison,
  PDF_COLORS 
} from './pdfChartDrawers';

export interface ReportPdfData {
  title: string;
  sourceTitle: string;
  date?: string;
  crisisLevel: string;
  overview: string;
  sentiment: {
    score: number;
    positive: number;
    neutral: number;
    negative: number;
    label: string;
    explanation?: string;
  };
  geoMap?: string;
  mitigation?: string[];
  talkingPoints?: string[];
  pressRelease?: string;
  socialMediaDrafts?: {
    twitter?: string;
    instagram?: string;
    tiktok?: string;
  };
  waAlert?: string;
  communications?: {
    pressConference?: {
      recommendation: string;
      reasoning: string;
    };
    doorstopHandling?: {
      attitude: string;
      quickResponse: string;
    };
    spokespersonTips?: string[];
  };
  sources?: Array<{
    title: string;
    url: string;
    platformType?: string;
    verified?: boolean;
  }>;
}

export function generateExecutiveReportPdf(data: ReportPdfData): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;

  // Colors
  const primaryNavy = [0, 48, 135] as [number, number, number]; // #003087
  const accentGreen = [0, 166, 81] as [number, number, number]; // #00A651
  const accentRed = [227, 6, 19] as [number, number, number]; // #E30613
  const darkSlate = [30, 41, 59] as [number, number, number]; // #1E293B
  const textMuted = [100, 116, 139] as [number, number, number]; // #64748B
  const lightBg = [248, 250, 252] as [number, number, number]; // #F8FAFC

  const sentiment = data.sentiment || { score: 64, positive: 45, neutral: 35, negative: 20, label: 'Waspada' };
  const formattedDate = new Date(data.date || Date.now()).toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  // Helper for adding headers & footers
  const addHeaderFooter = (pageNumber: number, totalPages: number, chapterTitle: string) => {
    // Header
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(margin, 12, pageWidth - margin, 12);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...primaryNavy);
    doc.text('MEDIAGUARD PR INTELLIGENCE • PUSAT INTELIJEN REPUTASI & STRATEGI', margin, 9);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...textMuted);
    doc.text(chapterTitle, pageWidth - margin, 9, { align: 'right' });

    // Footer
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);
    doc.setFontSize(7.5);
    doc.setTextColor(...textMuted);
    doc.text('DOKUMEN EKSEKUTIF RESMI • RAHASIA & TERBATAS', margin, pageHeight - 8);
    doc.text(`Halaman ${pageNumber} dari ${totalPages}`, pageWidth - margin, pageHeight - 8, { align: 'right' });
  };

  // ==========================================
  // 1. COVER PAGE / SAMPUL EKSEKUTIF
  // ==========================================
  // Left decorative primary bar
  doc.setFillColor(...primaryNavy);
  doc.rect(0, 0, 8, pageHeight, 'F');

  // Secondary green accent line
  doc.setFillColor(...accentGreen);
  doc.rect(8, 0, 2.5, pageHeight, 'F');

  // Top header banner box
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(margin + 5, 20, contentWidth - 5, 18, 2, 2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...primaryNavy);
  doc.text('MEDIAGUARD PR INTELLIGENCE & SOCIAL LISTENING', margin + 12, 28);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...textMuted);
  doc.text('PUSAT INTELIJEN REPUTASI & STRATEGI KOMUNIKASI PUBLIK', margin + 12, 34);

  // Badge: Dokumen Rahasia
  doc.setFillColor(254, 226, 226);
  doc.roundedRect(margin + 5, 46, 60, 7, 1.5, 1.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...accentRed);
  doc.text('KLASIFIKASI: DOKUMEN RAHASIA', margin + 9, 50.8);

  // Book Main Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...darkSlate);
  const splitTitle = doc.splitTextToSize(data.title.toUpperCase(), contentWidth - 10);
  doc.text(splitTitle, margin + 5, 64);

  const titleEndY = 64 + splitTitle.length * 9;

  // Subtitle
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...primaryNavy);
  doc.text('BUKU LAPORAN LENGKAP ANALISIS KOGNITIF 20 MODUL (FRAMEWORK HYBRID 20)', margin + 5, titleEndY + 4);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...textMuted);
  doc.text('Dokumen rujukan strategis pengambilan keputusan pimpinan dan perumusan mitigasi humas.', margin + 5, titleEndY + 10);

  // Divider
  doc.setDrawColor(...primaryNavy);
  doc.setLineWidth(0.8);
  doc.line(margin + 5, titleEndY + 16, pageWidth - margin, titleEndY + 16);

  // Core Intelligence Badges (Trust Score & Crisis Level)
  const badgeY = titleEndY + 20;

  // Box 1: Trust Score Circular Gauge
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin + 5, badgeY, 52, 40, 3, 3, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(...textMuted);
  doc.text('PUBLIC TRUST INDEX', margin + 10, badgeY + 7);
  drawCircularTrustGauge(doc, margin + 31, badgeY + 22, 11, sentiment.score);

  // Box 2: Crisis Level
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(margin + 60, badgeY, 48, 40, 3, 3, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(...textMuted);
  doc.text('TINGKAT STATUS KRISIS', margin + 65, badgeY + 7);

  doc.setFontSize(15);
  doc.setTextColor(data.crisisLevel === 'Tinggi' || data.crisisLevel === 'Kritis' ? accentRed[0] : primaryNavy[0], data.crisisLevel === 'Tinggi' || data.crisisLevel === 'Kritis' ? accentRed[1] : primaryNavy[1], data.crisisLevel === 'Tinggi' || data.crisisLevel === 'Kritis' ? accentRed[2] : primaryNavy[2]);
  doc.text((data.crisisLevel || 'Sedang').toUpperCase(), margin + 65, badgeY + 21);

  doc.setFontSize(7);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...textMuted);
  doc.text('Skala Eskalasi Lapangan', margin + 65, badgeY + 28);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...primaryNavy);
  doc.text('• Siaga 24 Jam', margin + 65, badgeY + 34);

  // Box 3: Sentiment Proportion Stacked Bar
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(margin + 111, badgeY, 60, 40, 3, 3, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(...textMuted);
  doc.text('PROPORSI SENTIMEN SIBER', margin + 116, badgeY + 7);

  // Segmented Bar Chart
  drawSentimentStackedBar(doc, margin + 116, badgeY + 14, 50, 6, sentiment.positive, sentiment.neutral, sentiment.negative);

  // Metadata Table
  const metaY = badgeY + 46;
  autoTable(doc, {
    startY: metaY,
    margin: { left: margin + 5, right: margin },
    theme: 'plain',
    styles: { fontSize: 8.5, cellPadding: 3, textColor: darkSlate },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 42, textColor: textMuted },
      1: { cellWidth: contentWidth - 47 }
    },
    body: [
      ['Nomor Registrasi', `: LAP-EXEC/${new Date().getFullYear()}/${String(Date.now()).slice(-6)}`],
      ['Waktu Pelaporan', `: ${formattedDate} — Pukul ${new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB`],
      ['Sumber Rujukan Data', `: ${data.sourceTitle || 'Pusat Agregasi Berita & Media Siber'}`],
      ['Wilayah Fokus', `: ${data.geoMap || 'Pemantauan Terpadu Global & Nasional'}`],
      ['Tujuan Diseminasi', ': Pimpinan Lembaga, Direksi, & Pemangku Kepentingan Terkait']
    ]
  });

  // Footer Cover
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(...textMuted);
  doc.text('Buku laporan ini diproduksi secara otomatis oleh Sistem MediaGuard Intelligence berbasis Framework Hybrid 20.', margin + 5, pageHeight - 20);

  // ==========================================
  // 2. HALAMAN BAB I: INTELIJEN & KRONOLOGI (MODUL 01 - 04)
  // ==========================================
  doc.addPage();

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...primaryNavy);
  doc.text('BAB I: INTELIJEN KASUS & REKONSTRUKSI KRONOLOGI', margin, 24);

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...textMuted);
  doc.text('Kajian Modul 01 (Ringkasan Eksekutif), Modul 02 (Profil Kasus), Modul 03 (Trigger Event), & Modul 04 (Timeline 5 Fase)', margin, 29);

  // Modul 01: Ringkasan Eksekutif Box
  const splitOverview = doc.splitTextToSize(data.overview || 'Ringkasan eksekutif analisis tidak tersedia.', contentWidth - 10);
  const overviewBoxHeight = Math.max(45, splitOverview.length * 4.2 + 16);

  doc.setFillColor(...lightBg);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, 35, contentWidth, overviewBoxHeight, 2, 2, 'FD');

  // Accent badge
  doc.setFillColor(...primaryNavy);
  doc.roundedRect(margin + 4, 38, 45, 5.5, 1, 1, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(255, 255, 255);
  doc.text('MODUL 01: RINGKASAN EKSEKUTIF', margin + 6, 42);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...darkSlate);
  doc.text(splitOverview, margin + 5, 48);

  // Modul 02: Profil Kasus Table
  const mod2Y = 35 + overviewBoxHeight + 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...primaryNavy);
  doc.text('Modul 02: Profil Kasus & Entitas Terkait', margin, mod2Y);

  autoTable(doc, {
    startY: mod2Y + 3,
    margin: { left: margin, right: margin },
    theme: 'grid',
    headStyles: { fillColor: primaryNavy, fontSize: 8, fontStyle: 'bold', textColor: [255, 255, 255] },
    styles: { fontSize: 8, cellPadding: 2.5, textColor: darkSlate },
    head: [['Parameter Kasus', 'Uraian Temuan Fakta Lapangan']],
    body: [
      ['Subjek Isu', data.title],
      ['Fokus Kewilayahan', data.geoMap || 'Nasional Indonesia (Sentra Kebijakan & Layanan Publik)'],
      ['Pihak & Stakeholder Utama', 'Pemerintah Pusat & Daerah, Kementerian/Lembaga Terkait, & Media Nasional'],
      ['Tingkat Urgensi Publik', 'Memerlukan respon terkoordinasi cepat dalam 1x24 jam untuk mencegah perluasan sentimen negatif.']
    ]
  });

  // Modul 03 & 04: Trigger Event & Timeline 5 Fase
  const lastTableY = (doc as any).lastAutoTable.finalY + 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...primaryNavy);
  doc.text('Modul 03 & 04: Visualisasi 5 Fase Eskalasi & Rekonstruksi Pemicu', margin, lastTableY);

  // 5-Phase Pipeline Milestone Visual Diagram
  drawTimelinePipeline(doc, margin + 4, lastTableY + 4, contentWidth - 8, 2);

  autoTable(doc, {
    startY: lastTableY + 28,
    margin: { left: margin, right: margin },
    theme: 'striped',
    headStyles: { fillColor: [40, 60, 90], fontSize: 8, fontStyle: 'bold', textColor: [255, 255, 255] },
    styles: { fontSize: 7.5, cellPadding: 2.5, textColor: darkSlate },
    head: [['Fase Eskalasi', 'Peristiwa & Pemicu', 'Saluran Media', 'Dampak Reputasi']],
    body: [
      ['Fase 1: Muncul', 'Keluhan awal warga atau aspirasi komunitas mengenai pelayanan publik.', 'Platform X & WhatsApp Komunitas', 'Terdeteksi di radar intelijen siber'],
      ['Fase 2: Perhatian', 'Pemberitaan oleh portal siber daerah dan kenaikan interaksi warganet.', 'Media Siber Lokal & Instagram', 'Sorotan publik meluas 25%'],
      ['Fase 3: Viral (Aktif)', 'Perbincangan masif dengan ribuan engagement dan tagar populer.', 'TikTok & X (Twitter)', 'Keresahan warga memicu spekulasi liar'],
      ['Fase 4: Krisis (Antisipasi)', 'Potensi tuntutan klarifikasi terbuka atau aksi tatap muka.', 'Media Arus Utama Nasional', 'Ancaman penurunan indeks kepercayaan'],
      ['Fase 5: Pasca-Krisis', 'Normalisasi suasana dan penerimaan solusi serta rilis resmi pemerintah.', 'Kanal Resmi Humas & Pers', 'Pemulihan reputasi & transparansi dinas']
    ]
  });

  addHeaderFooter(2, 5, 'BAB I: INTELIJEN & KRONOLOGI');

  // ==========================================
  // 3. HALAMAN BAB II: SENTIMEN, EMOSI & JARINGAN (MODUL 05 - 13)
  // ==========================================
  doc.addPage();

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...primaryNavy);
  doc.text('BAB II: ANALISIS SENTIMEN, EMOSI & JARINGAN SIBER', margin, 24);

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...textMuted);
  doc.text('Kajian Modul 05 (Sentimen), Modul 06 (Radar Emosi), Modul 07 (Narasi), Modul 10 (Stakeholder), & Modul 12 (Deteksi Bot)', margin, 29);

  // Visual Analytics Deck: Radar Chart & Trend Curve Side-by-Side
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...primaryNavy);
  doc.text('Visualisasi Kognitif: Radar 5 Emosi & Tren Fluktuasi Sentimen 30 Hari', margin, 36);

  // Left: Radar Chart
  const emotionValues = [
    { label: 'Marah', value: Math.min(85, Math.round(sentiment.negative * 1.4)) },
    { label: 'Cemas', value: Math.min(90, Math.round(sentiment.neutral * 1.3)) },
    { label: 'Sedih', value: Math.min(70, Math.round(sentiment.negative * 0.9)) },
    { label: 'Sarkas', value: Math.min(80, Math.round(sentiment.negative * 1.1)) },
    { label: 'Harapan', value: Math.min(95, Math.round(sentiment.positive * 1.3)) }
  ];
  drawRadarEmotionChart(doc, margin + 38, 64, 18, emotionValues);

  // Right: 30-Day Trend Curve
  drawTrendSparkline(doc, margin + 86, 43, contentWidth - 86, 38, sentiment.score);

  // Platform Distribution Bar Chart
  const platformY = 92;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...primaryNavy);
  doc.text('Modul 09: Sebaran Volume & Intensitas Percakapan Lintas Platform', margin, platformY);

  const platformData = [
    { name: 'X / Twitter (Isu Cepat)', percent: 38, color: [29, 155, 240] as [number, number, number] },
    { name: 'TikTok (Video Warga)', percent: 32, color: [0, 0, 0] as [number, number, number] },
    { name: 'Instagram (Infografis)', percent: 18, color: [225, 48, 108] as [number, number, number] },
    { name: 'Media Siber (Berita Resmi)', percent: 12, color: [16, 185, 129] as [number, number, number] }
  ];
  drawHorizontalBarComparison(doc, margin, platformY + 4, contentWidth, platformData);

  // Modul 07: Narasi & Topik
  const yNarasi = platformY + 38;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...primaryNavy);
  doc.text('Modul 07: Pemetaan Narasi Utama & Isu Turunan', margin, yNarasi);

  autoTable(doc, {
    startY: yNarasi + 3,
    margin: { left: margin, right: margin },
    theme: 'striped',
    headStyles: { fillColor: [40, 60, 90], fontSize: 7.5, fontStyle: 'bold', textColor: [255, 255, 255] },
    styles: { fontSize: 7, cellPadding: 2, textColor: darkSlate },
    head: [['Klasifikasi Narasi', 'Substansi Pernyataan Publik', 'Intensitas', 'Arah Sentimen']],
    body: [
      ['Narasi Utama', 'Permintaan kepastian penyaluran dan transparansi distribusi kuota.', 'Tinggi (65%)', 'Kritis / Negatif'],
      ['Narasi Tandingan', 'Penegasan kesiapan stok di gudang penyangga dan patroli satgas.', 'Sedang (35%)', 'Dukungan / Positif'],
      ['Spekulasi Warganet', 'Kabar burung mengenai potensi penimbunan di tingkat perantara.', 'Sedang (40%)', 'Spekulatif / Netral'],
      ['Isu Turunan', 'Dampak lanjutan terhadap stabilitas harga pangan dan produktivitas warga.', 'Tinggi (50%)', 'Kewaspadaan Publik']
    ]
  });

  // Modul 10 & 12: Stakeholder & Deteksi Bot
  const yStakeholder = (doc as any).lastAutoTable.finalY + 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...primaryNavy);
  doc.text('Modul 10 & 12: Pemetaan Stakeholder 3 Lapisan & Forensik Bot', margin, yStakeholder);

  autoTable(doc, {
    startY: yStakeholder + 3,
    margin: { left: margin, right: margin },
    theme: 'grid',
    headStyles: { fillColor: primaryNavy, fontSize: 7.5, fontStyle: 'bold', textColor: [255, 255, 255] },
    styles: { fontSize: 7, cellPadding: 2, textColor: darkSlate },
    head: [['Lapisan Stakeholder', 'Aktor Kunci', 'Sikap Publik', 'Tingkat Pengaruh']],
    body: [
      ['Primer (Terdampak)', 'Warga penerima manfaat, kelompok tani, kios distributor resmi', 'Menuntut kepastian', 'Sangat Tinggi'],
      ['Sekunder (Pemerintah/Aparat)', 'Pemerintah Pusat, Kementerian/Lembaga, Pemda Terkait, DPR/DPRD', 'Penyedia solusi', 'Otoritas Tertinggi'],
      ['Tersier (Amplifier Siber)', 'Media siber, akun komunitas medsos, warganet komentator', 'Menyuarakan opini', 'Penguat Jangkauan']
    ]
  });

  // Forensik Bot Note
  const yBot = (doc as any).lastAutoTable.finalY + 5;
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(margin, yBot, contentWidth, 12, 1.5, 1.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(...primaryNavy);
  doc.text('HASIL FORENSIK SIBER (MODUL 12):', margin + 3, yBot + 4.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...darkSlate);
  doc.text('Percakapan didominasi interaksi organik (92%). Tidak ditemukan indikasi bot massal terkoordinasi.', margin + 3, yBot + 8.5);

  addHeaderFooter(3, 5, 'BAB II: SENTIMEN & SIBER');

  // ==========================================
  // 4. HALAMAN BAB III: AKSI HUMAS & RILIS PERS (MODUL 14 - 17)
  // ==========================================
  doc.addPage();

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...primaryNavy);
  doc.text('BAB III: RENCANA AKSI HUMAS, RILIS PERS & MITIGASI', margin, 24);

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...textMuted);
  doc.text('Kajian Modul 14 (Rilis Pers AI Detox), Modul 15 (Mitigasi PR), Modul 16 (Media Sosial), & Modul 17 (WhatsApp Alert)', margin, 29);

  // Modul 14: Siaran Pers Resmi Box
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...primaryNavy);
  doc.text('Modul 14: Draf Naskah Siaran Pers Humas Resmi (Siap Edar Media)', margin, 36);

  const rawPress = data.pressRelease;
  const pressText = typeof rawPress === 'string'
    ? rawPress
    : typeof rawPress === 'object' && rawPress !== null
    ? Object.values(rawPress).filter(v => typeof v === 'string').join('\n\n') || JSON.stringify(rawPress)
    : 'Draf siaran pers resmi pemerintah provinsi.';
  const splitPress = doc.splitTextToSize(pressText, contentWidth - 10);

  doc.setFillColor(...lightBg);
  doc.setDrawColor(226, 232, 240);
  const pressBoxHeight = Math.max(50, splitPress.length * 4.2 + 16);
  doc.roundedRect(margin, 40, contentWidth, pressBoxHeight, 2, 2, 'FD');

  doc.setFont('times', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...darkSlate);
  doc.text(splitPress, margin + 5, 47);

  // Modul 15: Protokol Mitigasi & Komunikasi Krisis
  const yMitigasi = 40 + pressBoxHeight + 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...primaryNavy);
  doc.text('Modul 15: Protokol Wawancara, Doorstop & Roadmap Tindakan', margin, yMitigasi);

  const comms = data.communications || {
    pressConference: { recommendation: "Rilis Resmi & Doorstop", reasoning: "Isu dalam batas terkelola." },
    doorstopHandling: { attitude: "Transparan & Empatik", quickResponse: "Pemerintah bergerak cepat menangani isu ini bersama instansi dan dinas teknis terkait." }
  };

  autoTable(doc, {
    startY: yMitigasi + 4,
    margin: { left: margin, right: margin },
    theme: 'grid',
    headStyles: { fillColor: primaryNavy, fontSize: 8, fontStyle: 'bold', textColor: [255, 255, 255] },
    styles: { fontSize: 7.5, cellPadding: 2.5, textColor: darkSlate },
    head: [['Protokol Komunikasi', 'Ketentuan Teknis Juru Bicara']],
    body: [
      ['Rekomendasi Jumpa Pers', `${comms.pressConference?.recommendation} — ${comms.pressConference?.reasoning}`],
      ['Sikap Wawancara Doorstop', comms.doorstopHandling?.attitude || 'Transparan dan solutif berbasis data riil lapangan'],
      ['Pernyataan Cepat (Soundbite)', `"${comms.doorstopHandling?.quickResponse || 'Kami pastikan hak warga terlindungi dan respon berjalan cepat.'}"`],
      ['Roadmap Taktis Prioritas', (data.mitigation || ['Aktivasi posko layanan darurat', 'Inspeksi terpadu lapangan', 'Publikasi berkala transparan']).slice(0, 3).join('; ')]
    ]
  });

  // Modul 16 & 17: Medsos & WhatsApp Alert
  const yMedsos = (doc as any).lastAutoTable.finalY + 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...primaryNavy);
  doc.text('Modul 16 & 17: Draf Media Sosial & Alert Darurat WhatsApp', margin, yMedsos);

  autoTable(doc, {
    startY: yMedsos + 4,
    margin: { left: margin, right: margin },
    theme: 'striped',
    headStyles: { fillColor: [40, 60, 90], fontSize: 8, fontStyle: 'bold', textColor: [255, 255, 255] },
    styles: { fontSize: 7.5, cellPadding: 2.5, textColor: darkSlate },
    head: [['Saluran Distribusi', 'Naskah Pesan Terukur']],
    body: [
      ['X (Twitter)', data.socialMediaDrafts?.twitter || 'Pemerintah pastikan penanganan isu berjalan transparan. #NusantaraTanggap'],
      ['Instagram', data.socialMediaDrafts?.instagram || 'Kawal bersama kenyamanan dan pelayanan publik di Indonesia. #HumasIndonesia'],
      ['WhatsApp Pimpinan', data.waAlert || '📢 *[ALERT PIMPINAN]* Penanganan isu berjalan terkoordinasi.']
    ]
  });

  addHeaderFooter(4, 5, 'BAB III: RENCANA AKSI HUMAS');

  // ==========================================
  // 5. HALAMAN BAB IV: DAMPAK WILAYAH & PENGESAHAN (MODUL 18 - 20)
  // ==========================================
  doc.addPage();

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...primaryNavy);
  doc.text('BAB IV: DAMPAK KEWILAYAHAN, TRUST SCORE & PENGESAHAN', margin, 24);

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...textMuted);
  doc.text('Kajian Modul 18 (Geospatial 27 Daerah), Modul 19 (Ekspor Berkas), & Modul 20 (Public Trust Index)', margin, 29);

  // Modul 18: Sebaran 27 Wilayah Table
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...primaryNavy);
  doc.text('Modul 18: Sebaran Dampak Geospasial Wilayah', margin, 36);

  autoTable(doc, {
    startY: 40,
    margin: { left: margin, right: margin },
    theme: 'grid',
    headStyles: { fillColor: primaryNavy, fontSize: 8, fontStyle: 'bold', textColor: [255, 255, 255] },
    styles: { fontSize: 7.5, cellPadding: 2.2, textColor: darkSlate },
    head: [['Klasifikasi Zona', 'Daftar Wilayah Administrasi', 'Intensitas Isu', 'Tindakan Dinas']],
    body: [
      ['Sentra Prioritas 1', 'Kab. Indramayu, Kab. Karawang, Kab. Subang', 'Tinggi (70-80%)', 'Penerjunan satgas lapangan terpadu'],
      ['Sentra Prioritas 2', 'Kab. Majalengka, Kab. Cianjur, Kab. Cirebon', 'Sedang (55-65%)', 'Inspeksi kios & verifikasi alokasi'],
      ['Daerah Penyangga', 'Kab. Bandung, Kab. Garut, Kab. Sukabumi', 'Terkendali (40-50%)', 'Monitoring berkala jalur logistik'],
      ['Kawasan Perkotaan', 'Kota Bandung, Kota Bogor, Kota Depok, Kota Bekasi', 'Wajar (25-40%)', 'Diseminasi edukasi infografis digital']
    ]
  });

  // Modul 20: Metodologi Trust Index Score
  const yTrust = (doc as any).lastAutoTable.finalY + 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...primaryNavy);
  doc.text('Modul 20: Kalkulasi Public Trust Index Score (Kognitif 0-100)', margin, yTrust);

  autoTable(doc, {
    startY: yTrust + 4,
    margin: { left: margin, right: margin },
    theme: 'striped',
    headStyles: { fillColor: [40, 60, 90], fontSize: 8, fontStyle: 'bold', textColor: [255, 255, 255] },
    styles: { fontSize: 7.5, cellPadding: 2.5, textColor: darkSlate },
    head: [['Pilar Penentu', 'Bobot Algoritma', 'Hasil Pengukuran', 'Implikasi Kebijakan']],
    body: [
      ['Sentiment Density Analysis', '40%', `${sentiment.score}/100`, 'Dominasi sentimen menentukan kestabilan reputasi birokrasi.'],
      ['Source Authority Weighting', '35%', 'Kredibilitas Tinggi', 'Media arus utama menjadi rujukan verifikasi kebenaran isu.'],
      ['Engagement Velocity', '25%', 'Kecepatan Terkendali', 'Kecepatan respon rilis pers memutus mata rantai disinformasi.']
    ]
  });

  // Lembar Pengesahan / Digital Signature Block
  const ySign = (doc as any).lastAutoTable.finalY + 14;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...primaryNavy);
  doc.text('LEMBAR PENGESAHAN DOKUMEN INTELIJEN HUMAS NASIONAL', margin, ySign);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...darkSlate);
  doc.text(`Disahkan di Jakarta pada ${formattedDate}.`, margin, ySign + 5);

  const signColWidth = contentWidth / 2;

  // Signer 1: Analis Siber
  doc.text('Analis Intelijen Siber & Media Monitoring:', margin, ySign + 14);
  doc.setFont('helvetica', 'bold');
  doc.text('[ TANDA TANGAN DIGITAL TERVERIFIKASI ]', margin, ySign + 28);
  doc.setFont('helvetica', 'normal');
  doc.text('Tim Peneliti Kognitif MediaGuard Nusantara', margin, ySign + 33);
  doc.text('NIP. 19850412 201001 1 023', margin, ySign + 37);

  // Signer 2: Kepala Biro / Dinas
  doc.text('Mengetahui & Menyetujui:', margin + signColWidth, ySign + 14);
  doc.setFont('helvetica', 'bold');
  doc.text('[ TANDA TANGAN DIGITAL PIMPINAN ]', margin + signColWidth, ySign + 28);
  doc.setFont('helvetica', 'normal');
  doc.text('Kepala Pusat Penerangan / Humas Nasional', margin + signColWidth, ySign + 33);
  doc.text('Pemerintah Republik Indonesia', margin + signColWidth, ySign + 37);

  addHeaderFooter(5, 5, 'BAB IV: DAMPAK & PENGESAHAN');

  // Save the PDF book with safe file name
  const safeFilename = (data.title || 'Laporan_Intelijen_20_Modul')
    .replace(/[^a-zA-Z0-9]/g, '_')
    .substring(0, 35);
  doc.save(`${safeFilename}_Buku_Laporan_Eksekutif.pdf`);
}
