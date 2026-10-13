// Definition and Data Derivation for 20 Modules (Framework Hybrid 20)

export interface ModuleConfig {
  id: string;
  no: string;
  cluster: 'intel' | 'opinion' | 'pr' | 'impact';
  clusterLabel: string;
  title: string;
  shortDesc: string;
  badge: string;
  isHighPriority?: boolean;
}

export const MODULES_20_CONFIG: ModuleConfig[] = [
  // Cluster A: Intelijen & Kronologi Isu (01 - 04)
  {
    id: 'm01',
    no: '01',
    cluster: 'intel',
    clusterLabel: 'Intelijen & Kasus',
    title: 'Ringkasan Eksekutif',
    shortDesc: 'Gambaran umum, temuan utama & risiko strategis',
    badge: 'Kunci'
  },
  {
    id: 'm02',
    no: '02',
    cluster: 'intel',
    clusterLabel: 'Intelijen & Kasus',
    title: 'Profil Kasus & Entitas',
    shortDesc: 'Uraian subjek, lokasi 27 wilayah, aktor & latar belakang',
    badge: 'Profil'
  },
  {
    id: 'm03',
    no: '03',
    cluster: 'intel',
    clusterLabel: 'Intelijen & Kasus',
    title: 'Trigger Event Analysis',
    shortDesc: 'Pemicu awal percakapan, unggahan viral perdana & pendorong',
    badge: 'Pemicu'
  },
  {
    id: 'm04',
    no: '04',
    cluster: 'intel',
    clusterLabel: 'Intelijen & Kasus',
    title: 'Timeline & 5 Fase Eskalasi',
    shortDesc: 'Kronologi 5 fase: Muncul, Perhatian, Viral, Krisis, Pasca',
    badge: 'Kronologi'
  },

  // Cluster B: Sentimen, Opini & Jaringan Siber (05 - 13)
  {
    id: 'm05',
    no: '05',
    cluster: 'opinion',
    clusterLabel: 'Opini & Jaringan',
    title: 'Analisis Sentimen Publik',
    shortDesc: 'Proporsi Positif, Netral, Negatif & tren historis 30 hari',
    badge: 'Sentimen'
  },
  {
    id: 'm06',
    no: '06',
    cluster: 'opinion',
    clusterLabel: 'Opini & Jaringan',
    title: 'Analisis Emosi Publik',
    shortDesc: 'Grafik radial & radar tren real-time 5 emosi warganet',
    badge: 'Radial & Radar'
  },
  {
    id: 'm07',
    no: '07',
    cluster: 'opinion',
    clusterLabel: 'Opini & Jaringan',
    title: 'Analisis Narasi & Topik',
    shortDesc: 'Narasi utama, narasi tandingan, spekulasi & isu turunan',
    badge: 'Narasi'
  },
  {
    id: 'm08',
    no: '08',
    cluster: 'opinion',
    clusterLabel: 'Opini & Jaringan',
    title: 'Hashtag & Kata Kunci',
    shortDesc: 'Tagar dominan, variasi kata kunci, istilah lokal & viralitas',
    badge: 'Tagar'
  },
  {
    id: 'm09',
    no: '09',
    cluster: 'opinion',
    clusterLabel: 'Opini & Jaringan',
    title: 'Analisis Lintas Platform',
    shortDesc: 'Komparasi narasi X, Instagram, TikTok, YouTube & Berita',
    badge: 'Platform'
  },
  {
    id: 'm10',
    no: '10',
    cluster: 'opinion',
    clusterLabel: 'Opini & Jaringan',
    title: 'Pemetaan Stakeholder 3 Lapisan',
    shortDesc: 'Matriks Aktor Primer, Sekunder, Tersier & tingkat pengaruh',
    badge: 'Aktor'
  },
  {
    id: 'm11',
    no: '11',
    cluster: 'opinion',
    clusterLabel: 'Opini & Jaringan',
    title: 'Jejaring & Amplifier Siber',
    shortDesc: 'Graph simpul jaringan, influencer kunci & akun amplifier',
    badge: 'Grafik D3'
  },
  {
    id: 'm12',
    no: '12',
    cluster: 'opinion',
    clusterLabel: 'Opini & Jaringan',
    title: 'Deteksi Bot & Anorganik',
    shortDesc: 'Pola anomali percakapan, akun anonim & skor koordinasi',
    badge: 'Forensik'
  },
  {
    id: 'm13',
    no: '13',
    cluster: 'opinion',
    clusterLabel: 'Opini & Jaringan',
    title: 'Verifikasi Sumber & Fakta OSINT',
    shortDesc: 'Tabel kredibilitas fakta, grounding resmi & tautan bukti',
    badge: 'Verifikasi'
  },

  // Cluster C: Aksi Humas, Rilis & Mitigasi (14 - 17) - SANGAT DIUTAMAKAN
  {
    id: 'm14',
    no: '14',
    cluster: 'pr',
    clusterLabel: 'Aksi Humas & Publikasi',
    title: 'Pembuatan Rilis Pers (AI Detox)',
    shortDesc: 'Naskah rilis pers resmi, target 400-1000 kata & regenerasi AI',
    badge: 'Rilis Pers',
    isHighPriority: true
  },
  {
    id: 'm15',
    no: '15',
    cluster: 'pr',
    clusterLabel: 'Aksi Humas & Publikasi',
    title: 'Mitigasi & Strategi PR',
    shortDesc: 'Protokol jumpa pers, doorstop, roadmap taktis & talking points',
    badge: 'Strategi PR',
    isHighPriority: true
  },
  {
    id: 'm16',
    no: '16',
    cluster: 'pr',
    clusterLabel: 'Aksi Humas & Publikasi',
    title: 'Media Sosial Penangkal',
    shortDesc: 'Draf postingan penyejuk di X/Twitter, Instagram & TikTok',
    badge: 'Medsos'
  },
  {
    id: 'm17',
    no: '17',
    cluster: 'pr',
    clusterLabel: 'Aksi Humas & Publikasi',
    title: 'WhatsApp Alert System',
    shortDesc: 'Pesan darurat pimpinan, one-voice policy & kirim instan',
    badge: 'Alert WA'
  },

  // Cluster D: Geospasial, Dokumen & Trust Score (18 - 20)
  {
    id: 'm18',
    no: '18',
    cluster: 'impact',
    clusterLabel: 'Dampak & Skor',
    title: 'Geospatial Impact (Sebaran Wilayah)',
    shortDesc: 'Peta sebaran intensitas isu dan sentimen kewilayahan',
    badge: 'Geospasial'
  },
  {
    id: 'm19',
    no: '19',
    cluster: 'impact',
    clusterLabel: 'Dampak & Skor',
    title: 'Ekspor Dokumen Resmi',
    shortDesc: 'Unduh laporan lengkap dalam format PDF, Word & Cetak',
    badge: 'Ekspor'
  },
  {
    id: 'm20',
    no: '20',
    cluster: 'impact',
    clusterLabel: 'Dampak & Skor',
    title: 'Public Trust Index Score',
    shortDesc: 'Kalkulasi skor 0-100, zona reputasi & 3 pilar penentu',
    badge: 'Trust Index'
  }
];

export const CLUSTERS = [
  { id: 'all', label: 'Semua (20 Modul)', icon: 'Layers' },
  { id: 'intel', label: 'Intelijen & Kasus (01-04)', icon: 'Shield' },
  { id: 'opinion', label: 'Opini & Jaringan (05-13)', icon: 'BarChart2' },
  { id: 'pr', label: 'Aksi Humas & Rilis (14-17)', icon: 'Megaphone', highlight: true },
  { id: 'impact', label: 'Dampak, Skor & Ekspor (18-20)', icon: 'Globe' }
];
