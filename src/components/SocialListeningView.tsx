import React, { useState, useMemo, useRef } from 'react';
import { 
  Globe, MessageCircle, Heart, Share2, TrendingUp, AlertTriangle, 
  CheckCircle, Search, Filter, RefreshCw, Copy, Sparkles, 
  MessageSquare, Shield, Activity, ExternalLink, ThumbsUp, Eye,
  BarChart2, Radio, Bell, Download, Calendar, Layers, Newspaper,
  Quote, ArrowUpRight, ArrowDownRight, Check, ChevronRight, PieChart as PieChartIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip as RechartsTooltip, PieChart, Pie, Cell 
} from 'recharts';
import { safeHtml2Canvas } from '../utils/safeHtml2Canvas';

export interface SocialMention {
  id: string;
  platform: 'X' | 'TikTok' | 'Instagram' | 'Facebook' | 'YouTube' | 'Media Daring';
  authorName: string;
  authorHandle: string;
  authorRole?: string;
  avatarText?: string;
  avatarBg?: string;
  verified?: boolean;
  content: string;
  timestamp?: string;
  sentiment: 'Positif' | 'Netral' | 'Kritis';
  sentimentScore?: number; // 0 - 100
  likes?: number;
  shares?: number;
  comments?: number;
  reach?: string;
  region?: string;
  hashtag?: string;
  url?: string;
  grounded?: boolean;
  sourceType?: 'Media Sosial' | 'Media Daring';
}

export interface NewsMediaItem {
  id: string;
  mediaName: string;
  title: string;
  date: string;
  url: string;
  sentiment: 'Positif' | 'Netral' | 'Kritis';
  badgeColor?: string;
}

export interface TopicItem {
  name: string;
  percentage: number;
  description: string;
  color: string;
}

export interface CaseStudyPreset {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  summaryText: string;
  quote: {
    text: string;
    note: string;
  };
  keyStats: {
    label1: string;
    value1: string;
    sub1: string;
    label2: string;
    value2: string;
    sub2: string;
    note: string;
  };
  sentiment: {
    positive: number;
    neutral: number;
    negative: number;
    positiveNarratives: string[];
    neutralNarratives: string[];
    negativeNarratives: string[];
  };
  topics: TopicItem[];
  volumeTrend: Array<{
    date: string;
    volume: number;
    isPeak?: boolean;
    peakNote?: string;
  }>;
  newsArticles: NewsMediaItem[];
  hashtags: string[];
  reputationRisks: Array<{
    title: string;
    desc: string;
    iconType: 'shield' | 'users' | 'file' | 'video';
  }>;
  insights: Array<{
    no: number;
    title: string;
    desc: string;
  }>;
  recommendations: Array<{
    title: string;
    desc: string;
  }>;
  mentions: SocialMention[];
}

// Preset 1: Standar Dianka Gambar 1 (International IQ Test 2026)
const PRESET_IQ_TEST: CaseStudyPreset = {
  id: 'iq-test-2026',
  title: 'INDONESIA DI PERINGKAT 126 DARI 137 NEGARA',
  subtitle: 'DALAM INTERNATIONAL IQ TEST 2026',
  period: '10 – 30 Agustus 2026',
  summaryText: 'Data terbaru dari International IQ Test tahun 2026 menempatkan Indonesia di peringkat ke-126 dari 137 negara, dengan skor rata-rata 89,96. Hasil analisis social listening & media monitoring menunjukkan atensi publik yang masif dengan pergeseran percakapan dari sekadar angka peringkat menuju refleksi mendalam mutu pendidikan nasional.',
  quote: {
    text: 'Peringkat ini bukan akhir, tetapi pengingat bahwa kualitas pendidikan dan pengembangan SDM adalah investasi jangka panjang bagi Indonesia.',
    note: 'Mari jadikan data ini sebagai pemicu perubahan, bukan sekadar angka di atas kertas.'
  },
  keyStats: {
    label1: 'Peringkat Indonesia',
    value1: '126/137',
    sub1: 'negara peserta',
    label2: 'Skor Rata-rata IQ',
    value2: '89,96',
    sub2: '▼ 3,22 dibanding tahun sebelumnya',
    note: 'Diselenggarakan online melibatkan 299.304 peserta dari Indonesia (refleksi performa peserta tes daring, bukan representasi mutlak seluruh populasi).'
  },
  sentiment: {
    negative: 60,
    neutral: 25,
    positive: 15,
    negativeNarratives: [
      'Kekecewaan terhadap hasil ranking global yang masih di papan bawah.',
      'Kekhawatiran terhadap kualitas pendidikan dan kesiapan SDM masa depan.',
      'Anggapan bahwa sistem kurikulum dan pemerataan fasilitas masih tertinggal.'
    ],
    neutralNarratives: [
      'Mempertanyakan metodologi tes online dan tingkat representativitas data.',
      'Diskusi mengenai validitas sampel peserta yang bersifat sukarela.',
      'Perbandingan metodologis dengan riset serupa di negara tetangga Asia.'
    ],
    positiveNarratives: [
      'Dorongan dan momentum untuk meningkatkan kualitas dan mutu pendidikan.',
      'Optimisme memanfaatkan bonus demografi dengan reformasi pelatihan vokasi.',
      'Dukungan terhadap program peningkatan gizi anak dan literasi sains nasional.'
    ]
  },
  topics: [
    { name: 'Kualitas Pendidikan', percentage: 32, description: 'Sorotan utama dalam percakapan publik & kurikulum', color: '#003087' },
    { name: 'Kualitas SDM', percentage: 24, description: 'Dikaitkan dengan daya saing ekonomi & masa depan bangsa', color: '#4338CA' },
    { name: 'Metodologi & Validitas Tes', percentage: 18, description: 'Banyak yang mempertanyakan cara perhitungan online', color: '#6366F1' },
    { name: 'Perbandingan Negara Lain', percentage: 15, description: 'Komparasi posisi Indonesia di kawasan Asia Tenggara', color: '#0284C7' },
    { name: 'Solusi & Harapan', percentage: 11, description: 'Ajakan kolaborasi untuk perbaikan sistem pembelajaran', color: '#00A651' }
  ],
  volumeTrend: [
    { date: '10 Agu', volume: 4200 },
    { date: '15 Agu', volume: 6800 },
    { date: '20 Agu', volume: 14500 },
    { date: '25 Agu', volume: 22000 },
    { date: '28 Agu', volume: 31000 },
    { date: '30 Agu', volume: 48500, isPeak: true, peakNote: 'Puncak Percakapan: 30 Agustus 2026 (Setelah banyak portal media nasional memberitakan hasil peringkat secara viral)' }
  ],
  newsArticles: [
    { id: 'n-1', mediaName: 'RRI', title: 'Indonesia di peringkat 126 IQ dunia 2026, ini datanya', date: '12 Agustus 2026', url: 'https://rri.co.id', sentiment: 'Netral', badgeColor: 'bg-blue-600' },
    { id: 'n-2', mediaName: 'Pikiran Rakyat', title: 'Skor IQ Indonesia turun, ini catatan penting pakar pendidikan', date: '23 September 2026', url: 'https://pikiran-rakyat.com', sentiment: 'Kritis', badgeColor: 'bg-slate-700' },
    { id: 'n-3', mediaName: 'detikHealth', title: 'Pakar: Hasil tes IQ bukan cerminan seluruh penduduk', date: '18 September 2026', url: 'https://detik.com', sentiment: 'Positif', badgeColor: 'bg-cyan-600' }
  ],
  hashtags: ['#IQIndonesia', '#InternationalIQTest2026', '#Pendidikan', '#SDM', '#GenerasiEmas'],
  reputationRisks: [
    { title: 'Persepsi Mutu Pembelajaran', desc: 'Dapat menurunkan rasa percaya diri publik terhadap kurikulum sekolah negeri bila tidak diklarifikasi berbasis data komprehensif.', iconType: 'shield' },
    { title: 'Penyederhanaan Isu di Media Sosial', desc: 'Risiko framing sensasional "generasi kurang cerdas" yang mendegradasi citra anak muda Indonesia di mata dunia.', iconType: 'users' },
    { title: 'Kebutuhan Literasi Metodologis', desc: 'Masyarakat perlu diedukasi bahwa tes online mandiri memiliki bias pengambilan sampel dibanding sensus populasi.', iconType: 'file' },
    { title: 'Jejak Digital & Polarisasi', desc: 'Komentar bernada pesimistis dapat terus berulang di medsos jika instansi pendidikan tidak menampilkan agenda pembenahan nyata.', iconType: 'video' }
  ],
  insights: [
    { no: 1, title: 'Angka lebih viral daripada konteks', desc: 'Sebagian besar percakapan warganet fokus pada peringkat 126, bukan pada metodologi pengujian atau detail keterbatasan data.' },
    { no: 2, title: 'Isu bergeser ke kualitas pendidikan', desc: 'Dari sekadar perbincangan angka, publik segera mengaitkannya dengan isu serius tentang mutu pembelajaran, guru, dan fasilitas sekolah.' },
    { no: 3, title: 'Dibutuhkan komunikasi yang lebih jelas', desc: 'Penjelasan sederhana dan transparan tentang metodologi tes sangat dibutuhkan oleh dinas terkait untuk meredam misinterpretasi.' },
    { no: 4, title: 'Potensi mendorong aksi positif', desc: 'Isu ini terbukti bisa menjadi momentum konstruktif untuk memperkuat program pendidikan karakter dan peningkatan gizi SDM.' }
  ],
  recommendations: [
    { title: 'Edukasi Konteks & Metodologi', desc: 'Sajikan infografis perbandingan metodologi tes formal vs tes online terbuka agar publik memahami validitas data secara proporsional.' },
    { title: 'Komunikasi Berbasis Fakta Kemajuan', desc: 'Tampilkan capaian riil olimpiade sains, literasi numerasi, dan transformasi digital pendidikan yang telah berhasil.' },
    { title: 'Kanal Kemitraan Komunitas & Guru', desc: 'Libatkan komunitas pendidik dan guru penggerak sebagai juru bicara autentik di media sosial.' },
    { title: 'Evaluasi Terbuka Bersama Stakeholder', desc: 'Jadikan momentum kritik publik untuk mempercepat reformasi sarana pendidikan di wilayah 3T.' },
    { title: 'Pemantauan Lintas Platform Terpadu', desc: 'Pantau percakapan warganet di X, TikTok, dan Instagram untuk mengantisipasi meme disinformasi yang merugikan moral siswa.' }
  ],
  mentions: [
    {
      id: 'iq-m-1',
      platform: 'X',
      authorName: 'Dr. Anita Purnomo',
      authorHandle: '@anita_edu',
      authorRole: 'Peneliti Pendidikan',
      avatarText: 'AP',
      avatarBg: 'bg-indigo-600',
      verified: true,
      content: 'Melihat rilis International IQ Test 2026: kita perlu kritis membedakan voluntary internet sample dengan survey representatif acak. Namun poin kuncinya tetap: pembenahan mutu guru dan gizi anak di daerah tertinggal harus dikebut! #Pendidikan #SDM',
      timestamp: '15 menit lalu',
      sentiment: 'Netral',
      sentimentScore: 55,
      likes: 3420,
      shares: 890,
      comments: 215,
      reach: '95K',
      region: 'Nasional',
      hashtag: '#Pendidikan',
      url: 'https://x.com/search?q=IQ+Indonesia+2026'
    },
    {
      id: 'iq-m-2',
      platform: 'TikTok',
      authorName: 'Suara Pelajar Nusantara',
      authorHandle: '@pelajar_hebat',
      authorRole: 'Kreator Edukasi',
      avatarText: 'SP',
      avatarBg: 'bg-black',
      verified: false,
      content: 'Ramai kabar ranking IQ Indonesia ke-126. Jangan patah semangat teman-teman! Buktikan lewat karya nyata, literasi, dan inovasi teknologi. Prestasi anak bangsa di kancah internasional membuktikan kita bisa bersaing! 🇮🇩✨ #GenerasiEmas #IndonesiaBisa',
      timestamp: '40 menit lalu',
      sentiment: 'Positif',
      sentimentScore: 86,
      likes: 8940,
      shares: 1420,
      comments: 630,
      reach: '220K',
      region: 'Jawa & Bali',
      hashtag: '#GenerasiEmas',
      url: 'https://tiktok.com'
    },
    {
      id: 'iq-m-3',
      platform: 'Instagram',
      authorName: 'Portal Opini Warga',
      authorHandle: '@opiniwarga.id',
      authorRole: 'Agregator Isu Publik',
      avatarText: 'OW',
      avatarBg: 'bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600',
      verified: true,
      content: 'Data peringkat 126 dari 137 negara jadi tamparan keras. Pemerintah perlu transparansi anggaran pendidikan dan perbaikan fasilitas sekolah pelosok. Jangan sampai anggaran besar habis untuk seremonial! #KawalPendidikan',
      timestamp: '1 jam lalu',
      sentiment: 'Kritis',
      sentimentScore: 28,
      likes: 5120,
      shares: 1100,
      comments: 480,
      reach: '140K',
      region: 'Sumatera & Kalimantan',
      hashtag: '#KawalPendidikan',
      url: 'https://instagram.com'
    }
  ]
};

// Preset 2: Standar Dianka Gambar 2 (Kasus Asrama Telkom University)
const PRESET_TELKOM_ASRAMA: CaseStudyPreset = {
  id: 'telkom-asrama-2026',
  title: 'SOCIAL LISTENING: PERUNDUNGAN DI ASRAMA TELKOM UNIVERSITY',
  subtitle: 'SNAPSHOT SUMBER TERBUKA • 9–12 OKTOBER 2026',
  period: '9 – 12 Oktober 2026',
  summaryText: 'Pemantauan siber dan social listening terhadap insiden perundungan di asrama putra Telkom University. Data bersumber dari pemantauan pemberitaan media daring dan percakapan publik di media sosial selama periode 9-12 Oktober 2026.',
  quote: {
    text: 'Tindakan tegas dan perlindungan hak korban adalah prioritas mutlak institusi pendidikan untuk memulihkan kepercayaan publik.',
    note: 'Transparansi proses disiplin kampus menjadi kunci mencegah eskalasi krisis reputasi berkepanjangan.'
  },
  keyStats: {
    label1: 'Fokus Investigasi',
    value1: 'Asrama Kampus',
    sub1: 'Insiden kekerasan fisik',
    label2: 'Status Tindakan',
    value2: 'Drop Out',
    sub2: '2 Pelaku dikenai sanksi tegas',
    note: 'Hasil pemeriksaan awal menyebutkan insiden melibatkan 3 pelaku dan 1 korban dengan tindakan semprotan api dan korek api di asrama.'
  },
  sentiment: {
    negative: 68,
    neutral: 20,
    positive: 12,
    negativeNarratives: [
      'Kecaman keras publik atas tindakan berbahaya dan penggunaan api di kamar asrama.',
      'Kekhawatiran orang tua mahasiswa terhadap sistem keamanan dan pengawasan asrama.',
      'Sorotan kritik terhadap budaya senioritas dan normalisasi kekerasan antarmahasiswa.'
    ],
    neutralNarratives: [
      'Menanti pernyataan resmi rektorat dan kepolisian mengenai proses penyelidikan.',
      'Diskusi mengenai SOP pengawasan asrama perguruan tinggi di Indonesia.',
      'Pertanyaan mengenai kronologi kejadian dan langkah mediasi kampus.'
    ],
    positiveNarratives: [
      'Apresiasi atas langkah cepat kampus menjatuhkan sanksi pemberhentian/drop out.',
      'Dukungan moral warganet untuk pemulihan psikologis dan perlindungan korban.',
      'Dukungan terhadap penguatan Satgas Pencegahan Kekerasan (PPKPT) kampus.'
    ]
  },
  topics: [
    { name: 'Keamanan Asrama & Pengawasan', percentage: 38, description: 'Tuntutan penguatan SOP dan patroli asrama malam hari', color: '#E30613' },
    { name: 'Sanksi Disiplin & Hukum', percentage: 26, description: 'Desakan tindakan tegas terhadap pelaku tanpa pandang bulu', color: '#003087' },
    { name: 'Budaya Senioritas Kampus', percentage: 18, description: 'Sorotan terhadap relasi kuasa tidak sehat antarmahasiswa', color: '#F59E0B' },
    { name: 'Pemulihan & Privasi Korban', percentage: 12, description: 'Pendampingan trauma healing dan perlindungan identitas', color: '#00A651' },
    { name: 'Citra Institusi Pendidikan', percentage: 6, description: 'Dampak terhadap persepsi calon mahasiswa baru', color: '#8B5CF6' }
  ],
  volumeTrend: [
    { date: '9 Okt', volume: 3800 },
    { date: '10 Okt', volume: 18200 },
    { date: '11 Okt', volume: 54000, isPeak: true, peakNote: 'Puncak Percakapan: 11 Oktober 2026 (Viral rekaman video insiden di X dan TikTok dengan kecaman luas warganet)' },
    { date: '12 Okt', volume: 32000 }
  ],
  newsArticles: [
    { id: 'tu-1', mediaName: 'Telkom University Official', title: 'Pernyataan Resmi: Insiden di Asrama Putra dan Tindakan Tegas Kampus', date: '11 Oktober 2026', url: 'https://telkomuniversity.ac.id', sentiment: 'Positif', badgeColor: 'bg-red-700' },
    { id: 'tu-2', mediaName: 'ANTARA News', title: 'Kampus ambil langkah penanganan dan pendampingan korban perundungan', date: '11 Oktober 2026', url: 'https://antaranews.com', sentiment: 'Netral', badgeColor: 'bg-blue-800' },
    { id: 'tu-3', mediaName: 'detikEdu', title: 'Dua mahasiswa Telkom University dikenai sanksi pemberhentian (DO)', date: '12 Oktober 2026', url: 'https://detik.com', sentiment: 'Positif', badgeColor: 'bg-cyan-700' },
    { id: 'tu-4', mediaName: 'detikJabar', title: 'Kronologi insiden asrama dan pemeriksaan Satgas PPKPT kampus', date: '11 Oktober 2026', url: 'https://detik.com', sentiment: 'Netral', badgeColor: 'bg-amber-600' }
  ],
  hashtags: ['#TelkomUniversity', '#StopPerundungan', '#KawalKorban', '#AsramaAman', '#HumasKampus'],
  reputationRisks: [
    { title: 'Kepercayaan atas Keamanan Asrama', desc: 'Dapat memengaruhi persepsi orang tua dan calon mahasiswa terhadap keamanan lingkungan asrama kampus.', iconType: 'shield' },
    { title: 'Persepsi Budaya Senioritas', desc: 'Berpotensi memperkuat kritik terhadap budaya senioritas dan normalisasi kekerasan di lingkungan mahasiswa.', iconType: 'users' },
    { title: 'Transparansi Proses Penanganan', desc: 'Informasi yang lambat atau tidak konsisten dapat memicu spekulasi liar dan menurunkan kepercayaan publik.', iconType: 'file' },
    { title: 'Jejak Digital Video Viral', desc: 'Video insiden yang beredar luas di media sosial dapat terus menjadi sorotan dan memengaruhi reputasi kampus dalam jangka panjang.', iconType: 'video' }
  ],
  insights: [
    { no: 1, title: 'Respon cepat meredam eskalasi liar', desc: 'Penerbitan sanksi tegas drop out dalam tempo 1x24 jam berhasil mengalihkan kemarahan netizen menjadi apresiasi atas ketegasan kampus.' },
    { no: 2, title: 'Fokus publik bergeser ke pendampingan korban', desc: 'Warganet menuntut jaminan pemulihan trauma dan jaminan tidak ada intimidasi balasan bagi pelapor.' },
    { no: 3, title: 'Evaluasi pengawasan lingkungan fisik', desc: 'Insiden menunjukkan perlunya sistem sensor asap, inspeksi rutin pengawas kamar, dan pembatasan benda mudah terbakar.' },
    { no: 4, title: 'Pentingnya kanal aduan anonim terpercaya', desc: 'Mahasiswa membutuhkan saluran pelaporan yang aman tanpa rasa takut akan diskriminasi senior.' }
  ],
  recommendations: [
    { title: 'Lindungi Privasi & Identitas Korban', desc: 'Hindari penyebaran identitas dan konten video yang dapat membuka kembali trauma serta melanggar etika perlindungan korban.' },
    { title: 'Komunikasi Berbasis Fakta yang Konsisten', desc: 'Sampaikan informasi resmi, jelas, dan berkala melalui satu pintu humas universitas untuk memitigasi rumor liar.' },
    { title: 'Perkuat Kanal Pengaduan Aman & Anonim', desc: 'Pastikan mahasiswa dapat melapor tanpa rasa takut dan mendapatkan perlindungan penuh dari Satgas PPKPT.' },
    { title: 'Evaluasi Komprehensif Pengawasan Asrama', desc: 'Perkuat pengawasan, perbarui SOP jam malam, dan jalankan edukasi terkait perilaku serta keselamatan asrama.' },
    { title: 'Pemantauan Percakapan Lintas Platform', desc: 'Pantau isu di berbagai kanal media sosial dan media daring untuk mengantisipasi misinformasi serta provokasi akun luar.' }
  ],
  mentions: [
    {
      id: 'tu-m-1',
      platform: 'X',
      authorName: 'Aliansi Mahasiswa Peduli',
      authorHandle: '@mahasiswa_kawal',
      authorRole: 'Komunitas Kampus',
      avatarText: 'AM',
      avatarBg: 'bg-red-600',
      verified: true,
      content: 'Kami mengapresiasi ketegasan pihak kampus yang langsung menjatuhkan sanksi DO kepada pelaku perundungan di asrama. Sekarang pastikan korban mendapatkan perlindungan hukum dan psikologis tuntas! #StopPerundungan',
      timestamp: '25 menit lalu',
      sentiment: 'Positif',
      sentimentScore: 78,
      likes: 6200,
      shares: 1850,
      comments: 320,
      reach: '180K',
      region: 'Jawa Barat (Bandung)',
      hashtag: '#StopPerundungan',
      url: 'https://x.com'
    },
    {
      id: 'tu-m-2',
      platform: 'TikTok',
      authorName: 'Suara Asrama',
      authorHandle: '@suara_asrama',
      authorRole: 'Mahasiswa Asrama',
      avatarText: 'SA',
      avatarBg: 'bg-black',
      verified: false,
      content: 'Harus ada evaluasi total sistem keamanan asrama. CCTV lorong wajib aktif dan pengawas harus keliling berkala, jangan cuma duduk di pos. Semua mahasiswa berhak tinggal dengan aman dan tenang! 📢 #AsramaAman',
      timestamp: '1 jam lalu',
      sentiment: 'Kritis',
      sentimentScore: 32,
      likes: 4500,
      shares: 890,
      comments: 410,
      reach: '120K',
      region: 'Nasional',
      hashtag: '#AsramaAman',
      url: 'https://tiktok.com'
    }
  ]
};

interface SocialListeningViewProps {
  onAnalyze: (text: string, title: string) => void;
  onNavigateTab: (tab: string) => void;
  onLiveSearchSocial?: (query: string) => Promise<SocialMention[]>;
  currentAnalysis?: any;
}

export const SocialListeningView: React.FC<SocialListeningViewProps> = ({
  onAnalyze,
  onNavigateTab,
  onLiveSearchSocial,
  currentAnalysis
}) => {
  const reportRef = useRef<HTMLDivElement>(null);

  // Active Case Study State
  const [selectedCaseId, setSelectedCaseId] = useState<string>('iq-test-2026');
  
  // Filter states
  const [selectedTimeframe, setSelectedTimeframe] = useState<'24h' | '7d' | '30d' | 'custom'>('30d');
  const [trendViewMode, setTrendViewMode] = useState<'volume' | 'sentiment'>('volume');
  const [selectedSourceType, setSelectedSourceType] = useState<'Semua' | 'Media Daring' | 'Media Sosial'>('Semua');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('Semua');
  const [selectedSentiment, setSelectedSentiment] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Interaction states
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [isExportingImage, setIsExportingImage] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedResponseId, setCopiedResponseId] = useState<string | null>(null);
  const [liveGroundedMentions, setLiveGroundedMentions] = useState<SocialMention[]>([]);
  const [scanStatus, setScanStatus] = useState<string | null>(null);

  const handleExecuteLiveScan = async (q?: string) => {
    const targetQ = (q || searchQuery || activeCase.title).trim();
    if (!targetQ || !onLiveSearchSocial) return;

    setIsScanning(true);
    setScanStatus(`Menelusuri percakapan web via Google Search Grounding untuk "${targetQ}"...`);

    try {
      const results = await onLiveSearchSocial(targetQ);
      if (results && results.length > 0) {
        setLiveGroundedMentions(prev => [...results, ...prev.filter(p => !results.some(r => r.id === p.id))]);
        setScanStatus(`Berhasil memuat ${results.length} mention web aktual terverifikasi.`);
        scrollToFeed();
      } else {
        setScanStatus('Tidak ada postingan baru ditemukan dari indeks publik.');
      }
    } catch (e: any) {
      console.error('Scan error:', e);
      setScanStatus('Kendala penelusuran Google Search Grounding.');
    } finally {
      setIsScanning(false);
      setTimeout(() => setScanStatus(null), 4000);
    }
  };

  // Derive active dataset based on selectedCaseId or currentAnalysis
  const activeCase: CaseStudyPreset = useMemo(() => {
    if (selectedCaseId === 'telkom-asrama-2026') {
      return PRESET_TELKOM_ASRAMA;
    }
    if (selectedCaseId === 'iq-test-2026') {
      return PRESET_IQ_TEST;
    }

    // Default or Current Analysis Adaptive Mode
    if (currentAnalysis && currentAnalysis.title) {
      const pos = Number(currentAnalysis.sentiment?.positive) || 45;
      const neu = Number(currentAnalysis.sentiment?.neutral) || 35;
      const neg = Number(currentAnalysis.sentiment?.negative) || 20;

      return {
        id: 'active-analysis',
        title: currentAnalysis.title.toUpperCase(),
        subtitle: `PEMETAAN ISU AKTIF • ${currentAnalysis.sourceTitle || 'PUSAT AGREGASI INTELIJEN'}`,
        period: '30 Hari Terakhir (Real-Time)',
        summaryText: currentAnalysis.overview || 'Analisis sentimen dan pemantauan media siber terpadu.',
        quote: {
          text: currentAnalysis.talkingPoints?.[0] || 'Koordinasi taktis terpadu diperlukan guna memastikan pelayanan publik berjalan optimal.',
          note: 'Dinamika opini memerlukan respon cepat berbasis data transparan.'
        },
        keyStats: {
          label1: 'Indeks Kepercayaan',
          value1: `${currentAnalysis.sentiment?.score || 65}/100`,
          sub1: currentAnalysis.sentiment?.label || 'Waspada',
          label2: 'Level Risiko Krisis',
          value2: currentAnalysis.crisisLevel || 'Sedang',
          sub2: currentAnalysis.geoMap || 'Nasional Indonesia',
          note: 'Hasil pemantauan siber dan agregasi media mendeteksi dinamika percakapan lintas platform digital.'
        },
        sentiment: {
          positive: pos,
          neutral: neu,
          negative: neg,
          positiveNarratives: [
            'Apresiasi terhadap kejelasan data dan respon cepat unit teknis.',
            'Dukungan publik terhadap langkah penertiban dan transparansi.',
            'Optimisme solusi berkelanjutan dari instansi terkait.'
          ],
          neutralNarratives: [
            'Pertanyaan masyarakat mengenai jadwal pelaksanaan dan regulasi.',
            'Permintaan informasi tambahan dari pengamat dan media lokal.',
            'Perbandingan perlakuan isu di berbagai wilayah.'
          ],
          negativeNarratives: [
            'Kritik terhadap keterlambatan penanganan awal di lapangan.',
            'Kekhawatiran terhadap dampak negatif bagi masyarakat terdampak.',
            'Sorotan tajam terhadap pengawasan birokrasi dan akuntabilitas.'
          ]
        },
        topics: [
          { name: 'Kualitas Pelayanan & Kebijakan', percentage: 35, description: 'Sorotan utama pembahasan publik', color: '#003087' },
          { name: 'Transparansi & Akuntabilitas', percentage: 25, description: 'Tuntutan kejelasan proses dan alokasi', color: '#4338CA' },
          { name: 'Respons Unit Lapangan', percentage: 20, description: 'Kecepatan tindak lanjut pengaduan warga', color: '#6366F1' },
          { name: 'Edukasi & Sosialisasi', percentage: 12, description: 'Kebutuhan informasi resmi dari juru bicara', color: '#0284C7' },
          { name: 'Aspirasi Komunitas', percentage: 8, description: 'Masukan konstruktif dari warganet daerah', color: '#00A651' }
        ],
        volumeTrend: [
          { date: 'H-25', volume: 8500 },
          { date: 'H-20', volume: 14200 },
          { date: 'H-15', volume: 24000 },
          { date: 'H-10', volume: 38000 },
          { date: 'H-5', volume: 56000, isPeak: true, peakNote: 'Puncak Percakapan: Peningkatan eksposur liputan berita online nasional' },
          { date: 'Hari Ini', volume: 41000 }
        ],
        newsArticles: [
          { id: 'curr-1', mediaName: 'Portal Berita Nasional', title: currentAnalysis.title, date: 'Hari Ini', url: '#', sentiment: pos > neg ? 'Positif' : 'Kritis', badgeColor: 'bg-blue-700' },
          { id: 'curr-2', mediaName: 'Antara News', title: `Laporan Perkembangan Isu: ${currentAnalysis.sourceTitle || 'Pemantauan Terpadu'}`, date: 'Kemarin', url: '#', sentiment: 'Netral', badgeColor: 'bg-indigo-700' }
        ],
        hashtags: ['#MediaGuard', '#KawalIsu', '#PelayananPublik', '#Transparansi'],
        reputationRisks: [
          { title: 'Tuntutan Keterbukaan Data', desc: 'Masyarakat menantikan data konkret agar terhindar dari spekulasi liar.', iconType: 'shield' },
          { title: 'Konsistensi Pernyataan Resmi', desc: 'Diperlukan one voice policy agar tidak terjadi kebingungan publik.', iconType: 'file' },
          { title: 'Kecepatan Respon Humas', desc: 'Waktu tanggap di bawah 2 jam sangat krusial saat isu memasuki fase viral.', iconType: 'users' },
          { title: 'Jejak Digital Postingan Viral', desc: 'Arsip narasi di media sosial dapat bertahan lama dan memengaruhi citra lembaga.', iconType: 'video' }
        ],
        insights: [
          { no: 1, title: 'Atensi publik terpusat pada fakta konkret', desc: 'Warganet lebih merespons bukti kerja nyata daripada rilis pernyataan normatif.' },
          { no: 2, title: 'Pentingnya peran kanal aduan resmi', desc: 'Aspirasi dapat diarahkan ke saluran aduan terverifikasi untuk meredam kegaduhan medsos.' },
          { no: 3, title: 'Kolaborasi lintas dinas mempercepat solusi', desc: 'Sinergi antarinstansi menghasilkan persepsi positif kesigapan penanganan.' },
          { no: 4, title: 'Peluang membangun reputasi responsif', desc: 'Isu ini menjadi momentum membuktikan akuntabilitas dan empati pimpinan.' }
        ],
        recommendations: [
          { title: 'Publikasi Fakta Berkala', desc: 'Rilis update penanganan secara terjadwal untuk menutup ruang spekulasi.' },
          { title: 'Doorstop Santun & Lugas', desc: 'Siapkan narasumber dengan poin kunci berbasis data empiris.' },
          { title: 'Optimalkan Kanal Media Sosial', desc: 'Gunakan konten infografis ringkas untuk menyampaikan substansi solusi.' },
          { title: 'Evaluasi SOP Pelayanan', desc: 'Perbaiki titik lemah birokrasi yang memicu keluhan awal masyarakat.' },
          { title: 'Pantau Sentimen 24/7', desc: 'Gunakan radar social listening untuk mendeteksi gelombang percakapan susulan.' }
        ],
        mentions: PRESET_IQ_TEST.mentions
      };
    }

    return PRESET_IQ_TEST;
  }, [selectedCaseId, currentAnalysis]);

  // Dynamic Timeframe Data for Volume and Sentiment Trends (Reaktif terhadap filter timeframe)
  const timeframeTrendData = useMemo(() => {
    const negRatio = (activeCase.sentiment.negative || 50) / 100;
    const neuRatio = (activeCase.sentiment.neutral || 30) / 100;
    const posRatio = (activeCase.sentiment.positive || 20) / 100;

    if (selectedTimeframe === '24h') {
      const peakVal = activeCase.volumeTrend.reduce((max, v) => Math.max(max, v.volume), 20000);
      const baseHourly = Math.round(peakVal / 8);
      return [
        { date: '00:00', volume: Math.round(baseHourly * 0.35), positif: Math.round(baseHourly * 0.35 * posRatio), netral: Math.round(baseHourly * 0.35 * neuRatio), kritis: Math.round(baseHourly * 0.35 * negRatio) },
        { date: '04:00', volume: Math.round(baseHourly * 0.2), positif: Math.round(baseHourly * 0.2 * posRatio), netral: Math.round(baseHourly * 0.2 * neuRatio), kritis: Math.round(baseHourly * 0.2 * negRatio) },
        { date: '08:00', volume: Math.round(baseHourly * 0.8), positif: Math.round(baseHourly * 0.8 * posRatio), netral: Math.round(baseHourly * 0.8 * neuRatio), kritis: Math.round(baseHourly * 0.8 * negRatio) },
        { date: '12:00', volume: Math.round(baseHourly * 1.4), positif: Math.round(baseHourly * 1.4 * posRatio), netral: Math.round(baseHourly * 1.4 * neuRatio), kritis: Math.round(baseHourly * 1.4 * negRatio) },
        { date: '16:00', volume: Math.round(baseHourly * 2.1), isPeak: true, peakNote: 'Puncak 24 Jam: Lonjakan diskusi dan retweet warganet pada jam sibuk media sosial', positif: Math.round(baseHourly * 2.1 * posRatio), netral: Math.round(baseHourly * 2.1 * neuRatio), kritis: Math.round(baseHourly * 2.1 * negRatio) },
        { date: '20:00', volume: Math.round(baseHourly * 1.7), positif: Math.round(baseHourly * 1.7 * posRatio), netral: Math.round(baseHourly * 1.7 * neuRatio), kritis: Math.round(baseHourly * 1.7 * negRatio) },
        { date: 'Sekarang', volume: Math.round(baseHourly * 1.2), positif: Math.round(baseHourly * 1.2 * posRatio), netral: Math.round(baseHourly * 1.2 * neuRatio), kritis: Math.round(baseHourly * 1.2 * negRatio) },
      ];
    }

    if (selectedTimeframe === '7d') {
      const peakVal = activeCase.volumeTrend.reduce((max, v) => Math.max(max, v.volume), 20000);
      const days = ['H-6', 'H-5', 'H-4', 'H-3', 'H-2', 'Kemarin', 'Hari Ini'];
      const multipliers = [0.3, 0.45, 0.7, 1.15, 1.9, 1.45, 1.05];
      return days.map((day, idx) => {
        const vol = Math.round(peakVal * multipliers[idx] * 0.5);
        const isPeak = idx === 4;
        return {
          date: day,
          volume: vol,
          isPeak,
          peakNote: isPeak ? 'Puncak 7 Hari: Pemberitaan utama portal media siber memicu perdebatan viral' : undefined,
          positif: Math.round(vol * posRatio),
          netral: Math.round(vol * neuRatio),
          kritis: Math.round(vol * negRatio),
        };
      });
    }

    // Default 30d / custom
    return activeCase.volumeTrend.map(item => ({
      ...item,
      positif: Math.round(item.volume * posRatio),
      netral: Math.round(item.volume * neuRatio),
      kritis: Math.round(item.volume * negRatio),
    }));
  }, [activeCase, selectedTimeframe]);

  // Combine and filter mentions (merging live grounded mentions if available)
  const allMentions = useMemo(() => {
    return [
      ...liveGroundedMentions,
      ...activeCase.mentions.filter(m => !liveGroundedMentions.some(g => g.id === m.id))
    ];
  }, [liveGroundedMentions, activeCase]);

  const filteredMentions = useMemo(() => {
    return allMentions.filter((item) => {
      const matchPlatform = selectedPlatform === 'Semua' || item.platform === selectedPlatform;
      const matchSentiment = selectedSentiment === 'Semua' || item.sentiment === selectedSentiment;
      const matchSource = selectedSourceType === 'Semua' || 
        (selectedSourceType === 'Media Daring' && item.platform === 'Media Daring') ||
        (selectedSourceType === 'Media Sosial' && item.platform !== 'Media Daring');

      const q = searchQuery.toLowerCase().trim();
      const matchQuery = !q || 
        (item.content && item.content.toLowerCase().includes(q)) ||
        (item.authorName && item.authorName.toLowerCase().includes(q)) ||
        (item.authorHandle && item.authorHandle.toLowerCase().includes(q)) ||
        (item.hashtag && item.hashtag.toLowerCase().includes(q));

      return matchPlatform && matchSentiment && matchSource && matchQuery;
    });
  }, [allMentions, selectedPlatform, selectedSentiment, selectedSourceType, searchQuery]);

  // Smooth scroll to feed
  const scrollToFeed = () => {
    const el = document.getElementById('mentions-feed-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Drill-down Handlers
  const handleDrillDownSentiment = (sentimentLabel: 'Positif' | 'Netral' | 'Kritis') => {
    if (selectedSentiment === sentimentLabel) {
      setSelectedSentiment('Semua');
    } else {
      setSelectedSentiment(sentimentLabel);
    }
    scrollToFeed();
  };

  const handleDrillDownTopic = (topicName: string) => {
    if (searchQuery === topicName) {
      setSearchQuery('');
    } else {
      setSearchQuery(topicName);
    }
    scrollToFeed();
  };

  const handleDrillDownHashtag = (hashtag: string) => {
    if (searchQuery === hashtag) {
      setSearchQuery('');
    } else {
      setSearchQuery(hashtag);
    }
    scrollToFeed();
  };

  const handleResetAllFilters = () => {
    setSelectedTimeframe('30d');
    setSelectedPlatform('Semua');
    setSelectedSentiment('Semua');
    setSelectedSourceType('Semua');
    setSearchQuery('');
  };

  const hasActiveFilters = selectedTimeframe !== '30d' || selectedPlatform !== 'Semua' || selectedSentiment !== 'Semua' || selectedSourceType !== 'Semua' || searchQuery.trim() !== '';

  // Integrasi Single Source of Truth ke Ruang Kendali 20 Modul
  const handleDeepAnalyzeInControlRoom = () => {
    const payload = `${activeCase.title}\n\n${activeCase.summaryText}\n\nFakta Kunci & Temuan Lapangan:\n- ${activeCase.keyStats.label1}: ${activeCase.keyStats.value1} (${activeCase.keyStats.sub1})\n- ${activeCase.keyStats.label2}: ${activeCase.keyStats.value2} (${activeCase.keyStats.sub2})\n- Catatan: ${activeCase.keyStats.note}\n\nTopik Pembicaraan Utama:\n${activeCase.topics.map(t => `- ${t.name} (${t.percentage}%): ${t.description}`).join('\n')}\n\nNarasi Kritis Warganet:\n${activeCase.sentiment.negativeNarratives.map(n => `- ${n}`).join('\n')}\n\nRekomendasi Awal Humas:\n${activeCase.recommendations.map(r => `- ${r.title}: ${r.desc}`).join('\n')}`;

    onAnalyze(payload, activeCase.title);
    onNavigateTab('live');
  };

  // Handle Export View to Image (Dianka Style)
  const handleExportInfographic = async () => {
    if (!reportRef.current) return;
    setIsExportingImage(true);
    try {
      const canvas = await safeHtml2Canvas(reportRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff'
      });
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `Social_Listening_${activeCase.id}_${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (e) {
      console.error('Export Infographic Error:', e);
      alert('Gagal mengekspor infografis. Anda dapat menggunakan tombol Cetak atau Unduh PDF.');
    } finally {
      setIsExportingImage(false);
    }
  };

  const handleCopyDraftResponse = (item: SocialMention) => {
    const handle = (item.authorHandle || '@warganet').replace('@', '');
    const draft = `Halo Kak @${handle}, terima kasih atas atensi dan masukannya terkait ${item.hashtag || activeCase.title}. Tanggapan Anda telah kami catat untuk bahan perbaikan kebijakan dan pelayanan publik terpadu. Mari terus kawal bersama kemajuan Indonesia! Salam hormat.`;
    navigator.clipboard.writeText(draft);
    setCopiedResponseId(item.id);
    setTimeout(() => setCopiedResponseId(null), 2500);
  };

  // Pie chart data for Peta Sentimen
  const pieSentimentData = useMemo(() => [
    { name: 'Negatif', value: activeCase.sentiment.negative, color: '#E30613' },
    { name: 'Netral', value: activeCase.sentiment.neutral, color: '#F59E0B' },
    { name: 'Positif', value: activeCase.sentiment.positive, color: '#00A651' }
  ], [activeCase]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="max-w-7xl mx-auto space-y-8 pb-16"
    >
      {/* 1. TOP CASE SELECTOR & COMMAND BAR */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-7 border border-gray-200/80 dark:border-gray-700/80 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3 flex-wrap gap-y-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#003087] to-indigo-600 text-white flex items-center justify-center font-black shadow-md shadow-primary/20 shrink-0">
            <Radio size={20} className="animate-pulse text-emerald-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-primary dark:text-blue-400">
                MediaGuard Social Listening Engine
              </span>
              <span className="bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-full text-[9px] font-bold">
                ● Live Intelligence Active
              </span>
            </div>
            <h2 className="text-xl font-black font-display text-gray-900 dark:text-white">
              Pusat Analisis Sentimen & Social Listening
            </h2>
          </div>
        </div>

        {/* Case Switcher Tabs */}
        <div className="flex items-center space-x-2 flex-wrap gap-y-2">
          <span className="text-xs font-bold text-gray-400 mr-1 hidden sm:inline">Pilih Kasus:</span>
          <button
            onClick={() => setSelectedCaseId('iq-test-2026')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              selectedCaseId === 'iq-test-2026'
                ? 'bg-primary text-white shadow-md'
                : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300'
            }`}
          >
            <span>🇮🇩 International IQ Test</span>
          </button>

          <button
            onClick={() => setSelectedCaseId('telkom-asrama-2026')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              selectedCaseId === 'telkom-asrama-2026'
                ? 'bg-primary text-white shadow-md'
                : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300'
            }`}
          >
            <span>🏫 Asrama Telkom Univ</span>
          </button>

          {currentAnalysis && (
            <button
              onClick={() => setSelectedCaseId('active-analysis')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedCaseId === 'active-analysis'
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300'
              }`}
            >
              <Sparkles size={13} className="text-amber-400" />
              <span>Isu Aktif Live</span>
            </button>
          )}

          <button
            onClick={handleDeepAnalyzeInControlRoom}
            className="bg-[#003087] hover:bg-blue-900 text-white font-bold px-3.5 py-2 rounded-xl text-xs shadow-md transition-all flex items-center gap-1.5 shrink-0"
            title="Kaji isu ini secara mendalam di 20 Modul Intelijen & Strategi PR"
          >
            <Layers size={14} className="text-emerald-300" />
            <span>Kaji di Ruang Kendali 20 Modul</span>
          </button>

          <button
            onClick={handleExportInfographic}
            disabled={isExportingImage}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-md transition-all flex items-center gap-1.5 shrink-0"
            title="Unduh format infografis poster editorial"
          >
            <Download size={14} />
            <span>{isExportingImage ? 'Mengekspor...' : 'Unduh Infografis (.PNG)'}</span>
          </button>
        </div>
      </div>

      {/* 2. REPORT CANVAS (DIANKA EDITORIAL STYLE CONTAINER) */}
      <div 
        ref={reportRef}
        id="dianka-social-listening-report"
        className="bg-white dark:bg-gray-900 rounded-[2.5rem] p-6 lg:p-10 border border-gray-200/90 dark:border-gray-800 shadow-xl space-y-8"
      >
        {/* BRANDING HEADER (DIANKA / MEDIAGUARD EDITORIAL STYLE) */}
        <div className="border-b-2 border-gray-100 dark:border-gray-800 pb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="font-black text-xl tracking-tighter font-display text-[#003087] dark:text-blue-400">
                DIANKA <span className="text-gray-400 font-normal">| PT. DIGITAL ANALITIK KOMUNIKA</span>
              </span>
            </div>
            <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
              DATA • INSIGHT • IMPACT — SOCIAL LISTENING & MEDIA MONITORING
            </p>
          </div>

          <div className="flex items-center space-x-3 bg-gray-50 dark:bg-gray-800/80 px-4 py-2 rounded-2xl border border-gray-200/60 dark:border-gray-700">
            <Calendar size={14} className="text-primary" />
            <span className="text-xs font-bold text-gray-700 dark:text-gray-300 font-mono">
              Periode: {activeCase.period}
            </span>
          </div>
        </div>

        {/* HERO TITLE & EXECUTIVE SUMMARY */}
        <div className="space-y-3">
          <div className="inline-block bg-blue-100 dark:bg-blue-950/60 text-[#003087] dark:text-blue-300 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider">
            {activeCase.subtitle}
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 dark:text-white font-display tracking-tight leading-tight">
            {activeCase.title}
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-medium max-w-4xl">
            {activeCase.summaryText}
          </p>
        </div>

        {/* 3. DUA PILAR ATAS: DATA UTAMA & STATISTIK KRONOLOGIS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Box Kiri: Data Utama */}
          <div className="lg:col-span-6 bg-slate-50 dark:bg-gray-800/60 rounded-3xl p-6 border border-gray-200/80 dark:border-gray-700/80 space-y-4">
            <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-primary dark:text-blue-400 pb-2 border-b border-gray-200 dark:border-gray-700">
              <BarChart2 size={16} />
              <span>Data Utama & Temuan Lapangan</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-200/60 dark:border-gray-700 shadow-2xs">
                <span className="text-xs font-bold text-gray-500 dark:text-gray-400">{activeCase.keyStats.label1}</span>
                <div className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white font-display mt-1">
                  {activeCase.keyStats.value1}
                </div>
                <span className="text-[11px] text-gray-400 font-medium">{activeCase.keyStats.sub1}</span>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-200/60 dark:border-gray-700 shadow-2xs">
                <span className="text-xs font-bold text-gray-500 dark:text-gray-400">{activeCase.keyStats.label2}</span>
                <div className="text-2xl sm:text-3xl font-black text-emerald-600 font-display mt-1">
                  {activeCase.keyStats.value2}
                </div>
                <span className="text-[11px] font-bold text-rose-500">{activeCase.keyStats.sub2}</span>
              </div>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-medium bg-white/60 dark:bg-gray-800/40 p-3 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
              {activeCase.keyStats.note}
            </p>
          </div>

          {/* Box Kanan: Quote Humas & Insight Cepat */}
          <div className="lg:col-span-6 bg-gradient-to-br from-[#003087] to-indigo-900 rounded-3xl p-6 lg:p-7 text-white shadow-lg flex flex-col justify-between relative overflow-hidden">
            <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full blur-2xl -mr-20 -mt-20 pointer-events-none" />
            <div className="space-y-3 relative z-10">
              <div className="flex items-center space-x-2 text-blue-200 font-mono text-xs font-bold uppercase tracking-wider">
                <Quote size={18} className="text-amber-300" />
                <span>Pernyataan Kunci & Pesan Strategis</span>
              </div>
              <p className="text-base sm:text-lg font-black font-display leading-snug text-white">
                "{activeCase.quote.text}"
              </p>
            </div>
            <div className="pt-4 border-t border-white/20 mt-4 relative z-10">
              <p className="text-xs text-blue-100 font-medium italic">
                {activeCase.quote.note}
              </p>
            </div>
          </div>
        </div>

        {/* 4. PETA SENTIMEN PUBLIK (DONUT CHART & DETAIL NARASI TIGA WARNA) */}
        <div className="bg-white dark:bg-gray-800/90 rounded-3xl p-6 lg:p-8 border border-gray-200/80 dark:border-gray-700/80 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-700 gap-2">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 flex items-center justify-center font-black">
                <PieChartIcon size={18} />
              </div>
              <div>
                <h3 className="font-black text-lg text-gray-900 dark:text-white font-display">
                  Peta Sentimen Publik (Analisis Donut 3 Sumbu)
                </h3>
                <span className="text-xs text-gray-400">Distribusi proporsi opini publik dan rincian penyebab sentimen</span>
              </div>
            </div>
            <div className="flex items-center space-x-3 text-xs font-bold font-mono">
              <span className="text-[#E30613]">● Negatif {activeCase.sentiment.negative}%</span>
              <span className="text-[#F59E0B]">● Netral {activeCase.sentiment.neutral}%</span>
              <span className="text-[#00A651]">● Positif {activeCase.sentiment.positive}%</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Donut Chart Visual */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-4 bg-gray-50/60 dark:bg-gray-900/40 rounded-2xl border border-gray-200/60 dark:border-gray-700">
              <div className="w-48 h-48 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieSentimentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {pieSentimentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center callout */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
                  <span className="text-[10px] font-black uppercase text-gray-400">Dominan</span>
                  <span className="text-2xl font-black font-display text-gray-900 dark:text-white leading-none">
                    {activeCase.sentiment.negative}%
                  </span>
                  <span className="text-[10px] font-bold text-rose-600 uppercase mt-0.5">Kritis / Negatif</span>
                </div>
              </div>
              <span className="text-[11px] text-gray-400 mt-2 font-mono">Total Sampel: 100% Normalized</span>
            </div>

            {/* 3 Kolom Narasi Penyebab Sentimen (Drill-Down Interaktif) */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Negatif Box */}
              <div 
                onClick={() => handleDrillDownSentiment('Kritis')}
                title="Klik untuk drill-down dan memfilter postingan sentimen kritis"
                className={`p-4 rounded-2xl bg-rose-50/70 dark:bg-rose-950/20 border transition-all cursor-pointer hover:shadow-md hover:scale-[1.01] space-y-2 ${
                  selectedSentiment === 'Kritis' 
                    ? 'border-rose-500 ring-2 ring-rose-500/40 shadow-sm' 
                    : 'border-rose-200/80 dark:border-rose-900/40 hover:border-rose-400'
                }`}
              >
                <div className="flex items-center justify-between pb-1 border-b border-rose-200/60 dark:border-rose-900/60">
                  <div className="flex items-center gap-1.5">
                    <span className="font-extrabold text-xs text-rose-700 dark:text-rose-400">Negatif ({activeCase.sentiment.negative}%)</span>
                    {selectedSentiment === 'Kritis' && (
                      <span className="text-[9px] font-bold bg-rose-600 text-white px-1.5 py-0.2 rounded-md">Aktif</span>
                    )}
                  </div>
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                </div>
                <ul className="space-y-1.5 text-[11px] text-gray-700 dark:text-gray-300 leading-relaxed">
                  {activeCase.sentiment.negativeNarratives.map((txt, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-rose-500 font-bold shrink-0">•</span>
                      <span>{txt}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-1 text-[10px] text-rose-600 dark:text-rose-400 font-bold flex items-center justify-end gap-1">
                  <span>Filter Feed</span>
                  <ChevronRight size={12} />
                </div>
              </div>

              {/* Netral Box */}
              <div 
                onClick={() => handleDrillDownSentiment('Netral')}
                title="Klik untuk drill-down dan memfilter postingan sentimen netral"
                className={`p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border transition-all cursor-pointer hover:shadow-md hover:scale-[1.01] space-y-2 ${
                  selectedSentiment === 'Netral' 
                    ? 'border-amber-500 ring-2 ring-amber-500/40 shadow-sm' 
                    : 'border-amber-200/80 dark:border-amber-900/40 hover:border-amber-400'
                }`}
              >
                <div className="flex items-center justify-between pb-1 border-b border-amber-200/60 dark:border-amber-900/60">
                  <div className="flex items-center gap-1.5">
                    <span className="font-extrabold text-xs text-amber-700 dark:text-amber-400">Netral ({activeCase.sentiment.neutral}%)</span>
                    {selectedSentiment === 'Netral' && (
                      <span className="text-[9px] font-bold bg-amber-600 text-white px-1.5 py-0.2 rounded-md">Aktif</span>
                    )}
                  </div>
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                </div>
                <ul className="space-y-1.5 text-[11px] text-gray-700 dark:text-gray-300 leading-relaxed">
                  {activeCase.sentiment.neutralNarratives.map((txt, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-amber-500 font-bold shrink-0">•</span>
                      <span>{txt}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-1 text-[10px] text-amber-600 dark:text-amber-400 font-bold flex items-center justify-end gap-1">
                  <span>Filter Feed</span>
                  <ChevronRight size={12} />
                </div>
              </div>

              {/* Positif Box */}
              <div 
                onClick={() => handleDrillDownSentiment('Positif')}
                title="Klik untuk drill-down dan memfilter postingan sentimen positif"
                className={`p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border transition-all cursor-pointer hover:shadow-md hover:scale-[1.01] space-y-2 ${
                  selectedSentiment === 'Positif' 
                    ? 'border-emerald-500 ring-2 ring-emerald-500/40 shadow-sm' 
                    : 'border-emerald-200/80 dark:border-emerald-900/40 hover:border-emerald-400'
                }`}
              >
                <div className="flex items-center justify-between pb-1 border-b border-emerald-200/60 dark:border-emerald-900/60">
                  <div className="flex items-center gap-1.5">
                    <span className="font-extrabold text-xs text-emerald-700 dark:text-emerald-400">Positif ({activeCase.sentiment.positive}%)</span>
                    {selectedSentiment === 'Positif' && (
                      <span className="text-[9px] font-bold bg-emerald-600 text-white px-1.5 py-0.2 rounded-md">Aktif</span>
                    )}
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                </div>
                <ul className="space-y-1.5 text-[11px] text-gray-700 dark:text-gray-300 leading-relaxed">
                  {activeCase.sentiment.positiveNarratives.map((txt, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-emerald-500 font-bold shrink-0">•</span>
                      <span>{txt}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-end gap-1">
                  <span>Filter Feed</span>
                  <ChevronRight size={12} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 5. DUA MODUL TENGAH: TOPIK PEMBICARAAN & TREN VOLUME PERCAKAPAN DENGAN PENANDA LONJAKAN */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Topik Pembicaraan (5 Cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-200/80 dark:border-gray-700/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-gray-700">
              <div className="flex items-center space-x-2">
                <Layers size={16} className="text-primary" />
                <h4 className="font-black text-sm text-gray-900 dark:text-white uppercase tracking-tight">
                  Topik Pembicaraan Publik
                </h4>
              </div>
              <span className="text-[10px] text-gray-400 font-bold">Klik untuk Filter</span>
            </div>

            <div className="space-y-2">
              {activeCase.topics.map((top, idx) => {
                const isSelected = searchQuery.toLowerCase() === top.name.toLowerCase();
                return (
                  <div 
                    key={idx} 
                    onClick={() => handleDrillDownTopic(top.name)}
                    title={`Klik untuk drill-down percakapan topik "${top.name}"`}
                    className={`space-y-1 p-2.5 rounded-2xl transition-all cursor-pointer ${
                      isSelected 
                        ? 'bg-blue-50 dark:bg-blue-900/40 border border-blue-400 dark:border-blue-600 shadow-2xs' 
                        : 'hover:bg-gray-50 dark:hover:bg-gray-700/50 border border-transparent'
                    }`}
                  >
                    <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="font-extrabold text-gray-900 dark:text-white truncate">{top.name}</span>
                        {isSelected && (
                          <span className="text-[9px] bg-blue-600 text-white font-bold px-1.5 py-0.2 rounded-md">Aktif</span>
                        )}
                      </div>
                      <span className="font-mono font-black text-primary dark:text-blue-400 shrink-0">{top.percentage}%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${top.percentage}%`, backgroundColor: top.color }}
                      />
                    </div>
                    <p className="text-[10px] text-gray-500 dark:text-gray-400 truncate">
                      {top.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tren Percakapan & Lonjakan Puncak (7 Cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-200/80 dark:border-gray-700/80 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 border-b border-gray-100 dark:border-gray-700 gap-2">
              <div className="flex items-center space-x-2">
                <TrendingUp size={16} className="text-primary" />
                <h4 className="font-black text-sm text-gray-900 dark:text-white uppercase tracking-tight">
                  {trendViewMode === 'volume' ? 'Tren Percakapan & Lonjakan' : 'Pergeseran Tren Sentimen'}
                </h4>
              </div>

              {/* Mode Switch & Timeframe Filter */}
              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700/70 p-0.5 rounded-xl text-[11px] font-bold">
                  <button
                    onClick={() => setTrendViewMode('volume')}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      trendViewMode === 'volume'
                        ? 'bg-white dark:bg-gray-800 text-primary dark:text-blue-300 shadow-2xs font-extrabold'
                        : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    Volume
                  </button>
                  <button
                    onClick={() => setTrendViewMode('sentiment')}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      trendViewMode === 'sentiment'
                        ? 'bg-white dark:bg-gray-800 text-primary dark:text-blue-300 shadow-2xs font-extrabold'
                        : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    Tren Sentimen
                  </button>
                </div>

                <div className="flex items-center gap-1 text-[10px] font-bold">
                  {(['24h', '7d', '30d'] as const).map(tf => (
                    <button
                      key={tf}
                      onClick={() => setSelectedTimeframe(tf)}
                      className={`px-2 py-1 rounded-lg transition-all ${
                        selectedTimeframe === tf 
                          ? 'bg-primary text-white font-black' 
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200'
                      }`}
                    >
                      {tf === '24h' ? '24 Jam' : tf === '7d' ? '7 Hari' : '30 Hari'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Area Chart */}
            <div className="h-[210px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                {trendViewMode === 'volume' ? (
                  <AreaChart data={timeframeTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#003087" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#003087" stopOpacity={0.05}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#64748b' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#64748b' }} />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '11px' }}
                      formatter={(val: any) => [`${Number(val).toLocaleString('id-ID')} Percakapan`, 'Volume']}
                    />
                    <Area type="monotone" dataKey="volume" stroke="#003087" strokeWidth={3} fillOpacity={1} fill="url(#volGrad)" />
                  </AreaChart>
                ) : (
                  <AreaChart data={timeframeTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="negGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#E30613" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#E30613" stopOpacity={0.05}/>
                      </linearGradient>
                      <linearGradient id="neuGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.05}/>
                      </linearGradient>
                      <linearGradient id="posGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00A651" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#00A651" stopOpacity={0.05}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#64748b' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#64748b' }} />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '11px' }}
                      formatter={(val: any, name: any) => [
                        `${Number(val).toLocaleString('id-ID')} Percakapan`, 
                        name === 'kritis' ? 'Sentimen Kritis' : name === 'netral' ? 'Sentimen Netral' : 'Sentimen Positif'
                      ]}
                    />
                    <Area type="monotone" dataKey="kritis" stroke="#E30613" strokeWidth={2.5} fillOpacity={1} fill="url(#negGrad)" />
                    <Area type="monotone" dataKey="netral" stroke="#F59E0B" strokeWidth={2} fillOpacity={1} fill="url(#neuGrad)" />
                    <Area type="monotone" dataKey="positif" stroke="#00A651" strokeWidth={2.5} fillOpacity={1} fill="url(#posGrad)" />
                  </AreaChart>
                )}
              </ResponsiveContainer>
            </div>

            {/* Peak Spike Annotation Box (Standar Dianka) */}
            {timeframeTrendData.find(v => v.isPeak) && (
              <div className="p-3.5 bg-blue-50 dark:bg-blue-950/40 border-l-4 border-primary rounded-xl text-xs space-y-1">
                <div className="font-black text-primary dark:text-blue-300 flex items-center gap-1.5">
                  <Activity size={14} className="text-rose-500 animate-pulse" />
                  <span>Titik Puncak Percakapan</span>
                </div>
                <p className="text-[11px] text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                  {timeframeTrendData.find(v => v.isPeak)?.peakNote}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 6. MEDIA MONITORING & SOCIAL LISTENING TERPADU (Dua Pilar Kanal) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Kolom Media Daring (Online News Outlets) */}
          <div className="lg:col-span-6 bg-slate-50 dark:bg-gray-800/60 rounded-3xl p-6 border border-gray-200/80 dark:border-gray-700/80 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-2">
                <Newspaper size={16} className="text-primary" />
                <h4 className="font-black text-sm text-gray-900 dark:text-white uppercase tracking-tight">
                  Media Daring (Portal Berita Terverifikasi)
                </h4>
              </div>
              <span className="text-[10px] text-gray-400 font-bold">{activeCase.newsArticles.length} Rujukan</span>
            </div>

            <div className="space-y-2.5">
              {activeCase.newsArticles.map((art) => (
                <div 
                  key={art.id} 
                  className="p-3.5 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200/60 dark:border-gray-700 flex items-start justify-between gap-3 hover:border-primary transition-all"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black text-white ${art.badgeColor || 'bg-blue-700'}`}>
                        {art.mediaName}
                      </span>
                      <span className="text-[10px] text-gray-400 font-mono">{art.date}</span>
                    </div>
                    <p className="text-xs font-bold text-gray-900 dark:text-white leading-snug">
                      {art.title}
                    </p>
                  </div>
                  <a 
                    href={art.url} 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-1.5 text-gray-400 hover:text-primary transition-colors shrink-0"
                    title="Buka Berita"
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Kolom Media Sosial & Tagar Populer */}
          <div className="lg:col-span-6 bg-slate-50 dark:bg-gray-800/60 rounded-3xl p-6 border border-gray-200/80 dark:border-gray-700/80 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-2">
                <MessageCircle size={16} className="text-primary" />
                <h4 className="font-black text-sm text-gray-900 dark:text-white uppercase tracking-tight">
                  Media Sosial & Tagar Percakapan
                </h4>
              </div>
              <span className="text-[10px] text-gray-400 font-bold">X • TikTok • IG</span>
            </div>

            {/* Platform Badges */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-black text-white text-[10px] font-black px-2.5 py-1 rounded-xl">𝕏 X (Twitter)</span>
              <span className="bg-black text-[#00f2ea] border border-[#ff0050] text-[10px] font-black px-2.5 py-1 rounded-xl">TikTok</span>
              <span className="bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 text-white text-[10px] font-black px-2.5 py-1 rounded-xl">Instagram</span>
              <span className="bg-[#1877F2] text-white text-[10px] font-black px-2.5 py-1 rounded-xl">Facebook</span>
            </div>

            {/* Hashtag Cloud (Drill-Down Interaktif) */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Tagar Ramai Dibahas (Klik untuk filter):</span>
              <div className="flex flex-wrap gap-1.5">
                {activeCase.hashtags.map((ht, idx) => {
                  const isSelected = searchQuery.toLowerCase() === ht.toLowerCase();
                  return (
                    <button 
                      key={idx}
                      onClick={() => handleDrillDownHashtag(ht)}
                      title={`Klik untuk filter percakapan ${ht}`}
                      className={`font-mono text-xs font-bold px-2.5 py-1 rounded-xl transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-blue-50 dark:bg-blue-950/60 text-primary dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900'
                      }`}
                    >
                      {ht}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-[11px] text-gray-500 leading-relaxed font-medium pt-1">
              Topik ramai dibahas dengan engagement tinggi; respon satu pintu dinas disarankan memakai tagar resmi untuk menertibkan arus informasi.
            </p>
          </div>
        </div>

        {/* 7. MATRIKS RISIKO REPUTASI (4 DIMENSI BERBASIS BUKTI - STANDAR GAMBAR 2) */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-8 border border-gray-200/80 dark:border-gray-700/80 shadow-xs space-y-4">
          <div className="flex items-center space-x-2 pb-2 border-b border-gray-100 dark:border-gray-700">
            <AlertTriangle size={18} className="text-amber-500" />
            <h3 className="font-black text-base text-gray-900 dark:text-white uppercase tracking-tight">
              Matriks Penilaian Risiko Reputasi (4 Dimensi Terukur)
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {activeCase.reputationRisks.map((risk, idx) => (
              <div 
                key={idx}
                className="p-4 bg-slate-50 dark:bg-gray-900/40 rounded-2xl border border-gray-200/60 dark:border-gray-700 space-y-2 hover:shadow-xs transition-all"
              >
                <div className="flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 font-black text-xs flex items-center justify-center font-mono">
                    {idx + 1}
                  </span>
                  <h4 className="font-extrabold text-xs text-gray-900 dark:text-white leading-snug">
                    {risk.title}
                  </h4>
                </div>
                <p className="text-[11px] text-gray-600 dark:text-gray-300 leading-relaxed">
                  {risk.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 8. DUA BLOK STRATEGIS: 4 INSIGHT UTAMA & 5 REKOMENDASI TAKTIS HUMAS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 4 Insight Utama (Gambar 1 Dianka) */}
          <div className="lg:col-span-6 bg-slate-50 dark:bg-gray-800/60 rounded-3xl p-6 lg:p-7 border border-gray-200/80 dark:border-gray-700/80 space-y-4">
            <div className="flex items-center space-x-2 pb-2 border-b border-gray-200 dark:border-gray-700">
              <Sparkles size={16} className="text-amber-500" />
              <h4 className="font-black text-sm text-gray-900 dark:text-white uppercase tracking-tight">
                Insight Utama Analisis
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeCase.insights.map((ins) => (
                <div key={ins.no} className="bg-white dark:bg-gray-800 p-3.5 rounded-2xl border border-gray-200/60 dark:border-gray-700 space-y-1">
                  <div className="flex items-center space-x-1.5 text-xs font-black text-primary dark:text-blue-400">
                    <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/60 flex items-center justify-center text-[10px] font-mono">
                      {ins.no}
                    </span>
                    <span>{ins.title}</span>
                  </div>
                  <p className="text-[11px] text-gray-600 dark:text-gray-300 leading-relaxed">
                    {ins.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 5 Rekomendasi Terukur (Gambar 2 Dianka) */}
          <div className="lg:col-span-6 bg-slate-50 dark:bg-gray-800/60 rounded-3xl p-6 lg:p-7 border border-gray-200/80 dark:border-gray-700/80 space-y-4">
            <div className="flex items-center space-x-2 pb-2 border-b border-gray-200 dark:border-gray-700">
              <Shield size={16} className="text-emerald-600" />
              <h4 className="font-black text-sm text-gray-900 dark:text-white uppercase tracking-tight">
                Rekomendasi Strategis Humas
              </h4>
            </div>

            <div className="space-y-2">
              {activeCase.recommendations.map((rec, idx) => (
                <div key={idx} className="bg-white dark:bg-gray-800 p-3 rounded-2xl border border-gray-200/60 dark:border-gray-700 flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <div className="space-y-0.5">
                    <h5 className="font-extrabold text-xs text-gray-900 dark:text-white leading-tight">
                      {rec.title}
                    </h5>
                    <p className="text-[11px] text-gray-600 dark:text-gray-300 leading-relaxed">
                      {rec.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FOOTER ATRIBUSI RESMI */}
        <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-400 gap-2">
          <span>MediaGuard PR Intelligence • Dianka Hybrid Framework</span>
          <span>Mengubah Data Menjadi Wawasan, Untuk Keputusan yang Lebih Baik</span>
        </div>
      </div>

      {/* 9. SEARCH & FILTER FEED MENTIONS TERPADU (DRILL-DOWN TARGET) */}
      <div 
        id="mentions-feed-section"
        className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-7 border border-gray-200/80 dark:border-gray-700/80 shadow-xs space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-700 gap-2">
          <div className="flex items-center space-x-2">
            <MessageSquare size={18} className="text-primary" />
            <h3 className="font-extrabold text-base text-gray-900 dark:text-white font-display">
              Feed Postingan & Drill-Down Percakapan Terverifikasi
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 font-mono">
              {filteredMentions.length} Postingan Terfilter
            </span>
            {hasActiveFilters && (
              <button
                onClick={handleResetAllFilters}
                className="text-xs font-bold text-red-600 hover:text-red-700 bg-red-50 dark:bg-red-950/40 px-2.5 py-1 rounded-xl transition-all"
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>

        {/* Active Filters Pill Bar */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 p-3 bg-blue-50/70 dark:bg-blue-950/30 rounded-2xl border border-blue-200/60 dark:border-blue-800/60">
            <span className="text-[10px] font-black uppercase tracking-wider text-primary dark:text-blue-400 flex items-center gap-1">
              <Filter size={12} />
              <span>Filter Aktif:</span>
            </span>
            {selectedTimeframe !== '30d' && (
              <span className="px-2 py-0.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-[11px] font-bold text-gray-700 dark:text-gray-300 flex items-center gap-1.5 shadow-2xs">
                <span>Periode: {selectedTimeframe === '24h' ? '24 Jam' : selectedTimeframe === '7d' ? '7 Hari' : 'Kustom'}</span>
                <button onClick={() => setSelectedTimeframe('30d')} className="hover:text-red-500 text-gray-400">×</button>
              </span>
            )}
            {selectedSourceType !== 'Semua' && (
              <span className="px-2 py-0.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-[11px] font-bold text-gray-700 dark:text-gray-300 flex items-center gap-1.5 shadow-2xs">
                <span>Kanal: {selectedSourceType}</span>
                <button onClick={() => setSelectedSourceType('Semua')} className="hover:text-red-500 text-gray-400">×</button>
              </span>
            )}
            {selectedPlatform !== 'Semua' && (
              <span className="px-2 py-0.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-[11px] font-bold text-gray-700 dark:text-gray-300 flex items-center gap-1.5 shadow-2xs">
                <span>Platform: {selectedPlatform}</span>
                <button onClick={() => setSelectedPlatform('Semua')} className="hover:text-red-500 text-gray-400">×</button>
              </span>
            )}
            {selectedSentiment !== 'Semua' && (
              <span className="px-2 py-0.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-[11px] font-bold text-gray-700 dark:text-gray-300 flex items-center gap-1.5 shadow-2xs">
                <span>Sentimen: {selectedSentiment}</span>
                <button onClick={() => setSelectedSentiment('Semua')} className="hover:text-red-500 text-gray-400">×</button>
              </span>
            )}
            {searchQuery.trim() !== '' && (
              <span className="px-2 py-0.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-[11px] font-bold text-gray-700 dark:text-gray-300 flex items-center gap-1.5 shadow-2xs">
                <span>Kueri: "{searchQuery}"</span>
                <button onClick={() => setSearchQuery('')} className="hover:text-red-500 text-gray-400">×</button>
              </span>
            )}
          </div>
        )}

        {/* Search input & Kanal Source Filter */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
            <input
              type="text"
              className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl pl-11 pr-10 py-3 text-xs text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary font-medium"
              placeholder="Cari kata kunci, akun pengirim, atau tagar (tekan Enter untuk Grounding)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleExecuteLiveScan();
                }
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-sm font-bold"
              >
                ✕
              </button>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0 flex-wrap sm:flex-nowrap">
            {/* Filter Sumber */}
            <div className="flex items-center gap-1 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-1 rounded-2xl">
              {(['Semua', 'Media Sosial', 'Media Daring'] as const).map((src) => (
                <button
                  key={src}
                  onClick={() => setSelectedSourceType(src)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedSourceType === src
                      ? 'bg-primary text-white shadow-xs'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800'
                  }`}
                >
                  {src}
                </button>
              ))}
            </div>

            {/* Filter Timeframe */}
            <select
              value={selectedTimeframe}
              onChange={(e: any) => setSelectedTimeframe(e.target.value)}
              className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-xs font-bold rounded-2xl px-3.5 py-3 text-gray-700 dark:text-gray-300 focus:outline-none"
            >
              <option value="24h">24 Jam</option>
              <option value="7d">7 Hari</option>
              <option value="30d">30 Hari</option>
              <option value="custom">Kustom</option>
            </select>

            {/* Live Scan Button with Google Search Grounding */}
            <button
              onClick={() => handleExecuteLiveScan()}
              disabled={isScanning}
              className="bg-primary hover:bg-blue-900 active:scale-95 text-white text-xs font-bold px-4 py-3 rounded-2xl transition-all flex items-center gap-2 shadow-sm shrink-0 disabled:opacity-50"
              title="Pindai mention dan percakapan publik aktual menggunakan Google Search Grounding"
            >
              {isScanning ? <RefreshCw className="animate-spin" size={14} /> : <Globe size={14} className="text-emerald-300" />}
              <span>{isScanning ? 'Memindai Web...' : 'Pindai Web Grounding'}</span>
            </button>
          </div>
        </div>

        {/* Live Grounding Scan Status Notification */}
        {scanStatus && (
          <div className="p-3 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 rounded-2xl text-xs font-bold text-primary dark:text-blue-300 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe size={14} className="text-emerald-500 animate-pulse" />
              <span>{scanStatus}</span>
            </div>
            <button onClick={() => setScanStatus(null)} className="text-gray-400 hover:text-gray-600">✕</button>
          </div>
        )}

        {/* Filter Bar: Platform & Sentimen */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-gray-100 dark:border-gray-700">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mr-1">Platform:</span>
            {['Semua', 'X', 'TikTok', 'Instagram', 'Facebook', 'Media Daring'].map((plat) => (
              <button
                key={plat}
                onClick={() => setSelectedPlatform(plat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedPlatform === plat
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200'
                }`}
              >
                {plat === 'X' ? '𝕏 X (Twitter)' : plat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mr-1">Sentimen:</span>
            {['Semua', 'Positif', 'Netral', 'Kritis'].map((sent) => (
              <button
                key={sent}
                onClick={() => setSelectedSentiment(sent)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedSentiment === sent
                    ? sent === 'Kritis' ? 'bg-[#E30613] text-white shadow-sm' :
                      sent === 'Positif' ? 'bg-[#00A651] text-white shadow-sm' :
                      sent === 'Netral' ? 'bg-[#F59E0B] text-white shadow-sm' :
                      'bg-slate-900 dark:bg-white dark:text-slate-900 text-white shadow-sm'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200'
                }`}
              >
                {sent}
              </button>
            ))}
          </div>
        </div>

        {/* Feed List Items */}
        <div className="space-y-3.5 pt-2">
          {filteredMentions.map((item) => (
            <div 
              key={item.id}
              className="bg-gray-50/70 dark:bg-gray-800/60 rounded-2xl p-5 border border-gray-200/60 dark:border-gray-700 space-y-3 hover:border-primary/40 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-gray-200/50 dark:border-gray-700/50">
                <div className="flex items-center space-x-2.5">
                  <div className={`w-9 h-9 rounded-xl ${item.avatarBg || 'bg-blue-600'} text-white flex items-center justify-center font-bold text-xs shadow-2xs shrink-0`}>
                    {item.avatarText || 'WN'}
                  </div>
                  <div>
                    <div className="flex items-center space-x-1.5">
                      <span className="font-bold text-xs text-gray-900 dark:text-white">{item.authorName}</span>
                      {item.verified && <CheckCircle size={13} className="text-blue-500" />}
                      <span className="text-[11px] text-gray-400 font-mono">{item.authorHandle}</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-medium">{item.authorRole} • {item.region} • {item.timestamp}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  {item.grounded && (
                    <span className="bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-lg flex items-center gap-1">
                      <Globe size={10} />
                      <span>Google Grounded</span>
                    </span>
                  )}
                  <span className="bg-black text-white text-[10px] font-black px-2 py-0.5 rounded-lg">{item.platform}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-lg ${
                    item.sentiment === 'Positif' ? 'bg-emerald-100 text-emerald-700' :
                    item.sentiment === 'Kritis' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {item.sentiment}
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-800 dark:text-gray-200 leading-relaxed font-medium">
                {item.content}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-2 border-t border-gray-200/40 dark:border-gray-700/40 gap-3">
                <div className="flex items-center space-x-4 text-[11px] font-mono text-gray-400">
                  <span className="flex items-center gap-1"><Heart size={13} className="text-rose-500" /> {Number(item.likes || 0).toLocaleString('id-ID')}</span>
                  <span className="flex items-center gap-1"><Share2 size={13} className="text-blue-500" /> {Number(item.shares || 0).toLocaleString('id-ID')}</span>
                  <span className="flex items-center gap-1"><MessageCircle size={13} className="text-emerald-500" /> {Number(item.comments || 0).toLocaleString('id-ID')}</span>
                  <span className="flex items-center gap-1"><Eye size={13} /> {item.reach}</span>
                </div>

                <div className="flex items-center space-x-2">
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-700 hover:bg-blue-50 flex items-center gap-1 shadow-2xs"
                      title="Buka tautan unggahan asli di tab baru"
                    >
                      <ExternalLink size={13} />
                      <span>Buka Tautan Asli</span>
                    </a>
                  )}

                  <button
                    onClick={() => handleCopyDraftResponse(item)}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-600 hover:bg-gray-100 flex items-center gap-1"
                  >
                    {copiedResponseId === item.id ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                    <span>{copiedResponseId === item.id ? 'Draf Tersalin' : 'Draf Balasan'}</span>
                  </button>

                  <button
                    onClick={() => onAnalyze(item.content, `${item.authorName} (${item.platform})`)}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-primary text-white hover:bg-blue-900 flex items-center gap-1 shadow-2xs"
                  >
                    <Sparkles size={13} className="text-amber-300" />
                    <span>Analisis Isu (AI)</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
