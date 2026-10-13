import { CriticalIssueAlert } from '../components/CriticalAlertToast';

export const CRITICAL_ISSUES_POOL: Omit<CriticalIssueAlert, 'id' | 'detectedAt' | 'timestamp'>[] = [
  {
    title: 'Lonjakan Keluhan Publik: Gangguan Server Portal Layanan Publik Terintegrasi & Dugaan Kebocoran Akses Data',
    topic: 'Keamanan Siber & Layanan Digital',
    source: 'X / Twitter & Forum Diskusi',
    platform: 'X',
    snippet: 'Warganet melaporkan kegagalan akses sistem administrasi terpadu sejak 45 menit lalu. Narasi kecemasan privasi data meningkat 300% dalam 1 jam terakhir.',
    sentimentScore: 19,
    negativeRatio: 84,
    crisisLevel: 'Kritis',
    reach: '380K Tayangan',
    urgency: 'Peringatan Darurat',
    recommendedAction: 'Rilis pernyataan teknis dan klarifikasi integritas data dalam waktu 45 menit sebelum framing politis membesar.',
    url: 'https://x.com/search?q=gangguan+layanan+publik'
  },
  {
    title: 'Eskalasi Sentimen Negatif: Hoaks Mutu Makanan Program Gizi Sekolah Viral di Media Sosial X & TikTok',
    topic: 'Kesehatan & Program Prioritas',
    source: 'TikTok & Video Viral',
    platform: 'TikTok',
    snippet: 'Video klaim sepihak terkait mutu menu makanan sekolah viral ditonton lebih dari 750 ribu kali. Mayoritas komentar menuntut verifikasi dinas kesehatan.',
    sentimentScore: 24,
    negativeRatio: 79,
    crisisLevel: 'Kritis',
    reach: '820K Tayangan',
    urgency: 'Eskalasi Cepat',
    recommendedAction: 'Unggah bukti uji klinis dan inspeksi dapur resmi melalui akun humas terverifikasi bersama asosiasi ahli gizi.',
    url: 'https://tiktok.com'
  },
  {
    title: 'Sorotan Tajam Media Siber: Dugaan Kelangkaan Distribusi BBM Bersubsidi di Pelabuhan Logistik',
    topic: 'Energi & Transportasi Logistik',
    source: 'Kompas Cyber & Antara News',
    platform: 'Media Online',
    snippet: 'Asosiasi logistik mengeluhkan antrean panjang kendaraan pengangkut bahan pangan. Media menyoroti potensi gangguan pasokan kebutuhan pokok.',
    sentimentScore: 28,
    negativeRatio: 73,
    crisisLevel: 'Kritis',
    reach: '540K Pembaca',
    urgency: 'Segera',
    recommendedAction: 'Koordinasi lintas instansi BUMN dan dinas perhubungan untuk memastikan kuota tambahan serta kanal pelaporan langsung.',
    url: 'https://kompas.com/nasional/distribusi-logistik'
  },
  {
    title: 'Viral Pernyataan Pejabat Publik: Potongan Video Kebijakan Transportasi Menuai Kritik Luas',
    topic: 'Komunikasi Publik & Etika Humas',
    source: 'Instagram & Komunitas Warga',
    platform: 'Instagram',
    snippet: 'Kutipan yang dipotong tanpa konteks utuh menimbulkan persepsi kurang berempati kepada masyarakat menengah ke bawah. Rasio sentimen negatif melonjak drastis.',
    sentimentScore: 22,
    negativeRatio: 81,
    crisisLevel: 'Kritis',
    reach: '610K Jangkauan',
    urgency: 'Peringatan Darurat',
    recommendedAction: 'Rilis video klarifikasi konteks lengkap berdurasi ringkas dengan nada rendah hati dan penjelasan manfaat program sesungguhnya.',
    url: 'https://instagram.com'
  }
];

let currentIndex = 0;

export const generateNextCriticalAlert = (): CriticalIssueAlert => {
  const item = CRITICAL_ISSUES_POOL[currentIndex % CRITICAL_ISSUES_POOL.length];
  currentIndex++;
  
  return {
    ...item,
    id: `alert-crit-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
    timestamp: 'Baru saja',
    detectedAt: new Date()
  };
};
