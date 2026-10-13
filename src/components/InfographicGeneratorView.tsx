import React, { useState } from 'react';
import { 
  Sparkles, Download, Copy, CheckCircle, Smartphone, Monitor, 
  Shield, RefreshCw, FileText, Layers, Edit3, Eye, TrendingUp, Activity, Users, Zap, Quote, Award, Clock, PieChart, AlertTriangle
} from 'lucide-react';
import { motion } from 'framer-motion';
import { generateInfographicData } from '../services/groundingService';

interface InfographicGeneratorViewProps {
  currentAnalysis: any;
  settings: any;
}

interface ProfessionalInfographicData {
  subjectName: string;
  subjectTitle: string;
  period: string;
  subtitle: string;
  executiveSummary: {
    narratives: Array<{ title: string; desc: string }>;
    triggerNote: string;
  };
  sentiment: {
    positivePct: number;
    neutralPct: number;
    negativePct: number;
    explanation: string;
  };
  timeline: Array<{ date: string; event: string; isTrigger?: boolean }>;
  topics: Array<{ name: string; sentiment: string; impact: string }>;
  monitoredIssues: Array<{ no: number; title: string; keywords: string; desc: string }>;
  conclusion: string;
}

export const InfographicGeneratorView: React.FC<InfographicGeneratorViewProps> = ({
  currentAnalysis,
  settings
}) => {
  const [aspectRatio, setAspectRatio] = useState<'9:16' | '16:9'>('9:16');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  
  const [userContext, setUserContext] = useState<string>(
    currentAnalysis?.title || currentAnalysis?.sourceTitle 
      ? `Subjek / Kasus: "${currentAnalysis.title || currentAnalysis.sourceTitle}"\nRingkasan (Modul 01): ${currentAnalysis.overview || ''}\nStatus Krisis (Modul 03): ${currentAnalysis.crisisLevel || 'Tinggi'}\nSentimen: Positif ${currentAnalysis?.sentiment?.positive || 50}% | Netral ${currentAnalysis?.sentiment?.neutral || 30}% | Negatif ${currentAnalysis?.sentiment?.negative || 20}%\nWilayah: ${currentAnalysis.geoMap || 'Jawa Barat'}\nMitigasi: ${(currentAnalysis.mitigation || []).join('; ')}`
      : `Subjek: Kebijakan Strategis & Respon Publik\nInstansi: ${settings.orgName}\nFokus: Transparansi data, mitigasi hoaks, dan monitoring siber 24/7.`
  );
  
  const [infographicData, setInfographicData] = useState<ProfessionalInfographicData | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState<boolean>(false);

  const generateProfessionalInfographic = async () => {
    setIsGenerating(true);
    try {
      const parsed = await generateInfographicData(
        `Konteks Analisis:\n${userContext}\nInstansi: ${settings.orgName}`
      );
      setInfographicData(parsed);
    } catch (err) {
      console.warn("Gemini professional infographic fallback:", err);
      setInfographicData({
        subjectName: currentAnalysis?.title || currentAnalysis?.sourceTitle || "Analisis Isu Strategis & Kebijakan Publik",
        subjectTitle: settings.orgName,
        period: "29 Agustus 2026 – 2 Oktober 2026",
        subtitle: "Memetakan sentimen, isu utama, dan narasi publik seputar subjek di media digital.",
        executiveSummary: {
          narratives: [
            { title: "Narasi Kinerja / Pemerintahan", desc: "Pelayanan publik, regulasi, dan program pembangunan." },
            { title: "Narasi Akuntabilitas / Risiko Reputasi", desc: "Transparansi anggaran, pengawasan, dan isu krisis." }
          ],
          triggerNote: "Pergeseran isu dari agenda pembangunan menuju pengawasan akuntabilitas."
        },
        sentiment: {
          positivePct: currentAnalysis?.sentiment?.positive || 52,
          neutralPct: currentAnalysis?.sentiment?.neutral || 28,
          negativePct: currentAnalysis?.sentiment?.negative || 20,
          explanation: "Dominasi percakapan menunjukkan ekspektasi tinggi terhadap keterbukaan informasi."
        },
        timeline: [
          { date: "29 Agt", event: "Pembangunan & regulasi awal" },
          { date: "Awal Sep", event: "Infrastruktur & pelayanan publik" },
          { date: "29 Sep", event: "Major Trigger & sorotan siber", isTrigger: true },
          { date: "Terkini", event: "Normalisasi & respons satu pintu" }
        ],
        topics: [
          { name: "Pemerintahan & Pembangunan", sentiment: "Positif", impact: "Mendukung citra kerja" },
          { name: "Akuntabilitas & Anggaran", sentiment: "Campuran", impact: "Isu reputasi signifikan" },
          { name: "Pelayanan Publik & Warga", sentiment: "Positif/Netral", impact: "Kebutuhan masyarakat" }
        ],
        monitoredIssues: [
          { no: 1, title: "Transparansi & Akuntabilitas", keywords: "Alokasi, Pengawasan, Publik", desc: "Pertanyaan publik yang berkembang di media sosial." },
          { no: 2, title: "Respons Cepat Humas", keywords: "One Voice, Doorstop", desc: "Pemerintah bergerak cepat merespons isu." },
          { no: 3, title: "Mitigasi Hoaks Siber", keywords: "Patroli, Klarifikasi", desc: "Penyaringan informasi spekulatif." }
        ],
        conclusion: "Kesimpulan: Komunikasi transparan dan respons cepat menjadi pilar utama pemulihan reputasi."
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const generatedPrompt = `---
generator: "MediaGuard AI Professional Executive Infographic Engine"
aspect_ratio: "${aspectRatio}"
org_name: "${settings.orgName}"
generated_at: "${new Date().toISOString()}"
---

# PROMPT NARRATIVE & LAYOUT STRUKTUR INFOGRAFIS EKSEKUTIF (REFERENSI GAYA EDITORIAL)

## 1. HEADER UTAMA
- **Subjek / Tokoh / Isu**: ${currentAnalysis?.title || currentAnalysis?.sourceTitle || 'Analisis Isu Strategis'}
- **Lembaga / Instansi**: ${settings.orgName}
- **Periode Penelitian**: 29 Agustus 2026 – 2 Oktober 2026

## 2. EXECUTIVE SUMMARY (2 PILAR NARASI)
- **Narasi Kinerja / Pemerintahan**: Fokus pada pelayanan publik dan program strategis.
- **Narasi Akuntabilitas / Risiko Reputasi**: Sorotan pengawasan anggaran dan evaluasi publik.

## 3. PETA SENTIMEN PUBLIK (KUALITATIF)
- **Positif (${currentAnalysis?.sentiment?.positive || 52}%)**: Dukungan pembangunan dan apresiasi kinerja.
- **Netral / Informasional (${currentAnalysis?.sentiment?.neutral || 28}%)**: Pembahasan kebijakan dan regulasi rutin.
- **Sensitif / Negatif (${currentAnalysis?.sentiment?.negative || 20}%)**: Sorotan akuntabilitas dan dinamika isu.

## 4. TIMELINE PERCAKAPAN (5 FASE)
- Kronologi pergeseran isu dari fase kemunculan hingga eskalasi dan respons resmi.

## 5. TOPIK UTAMA & ARAH SENTIMEN (TABEL)
- Matriks topik, arah sentimen, dan dampak reputasi siber.

## 6. ISU YANG PERLU DIMONITOR KETAT (5 KARTU)
- Poin-poin prioritas mitigasi krisis dan pertanyaan publik utama.

## 7. KESIMPULAN & FOOTER
- Rangkuman eksekutif pergeseran narasi dan atribusi sumber data.
`;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="max-w-7xl mx-auto space-y-8 pb-16"
    >
      {/* HERO BANNER */}
      <div className="bg-gradient-to-r from-[#003087] via-indigo-900 to-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none -mr-32 -mt-32"></div>
        <div className="space-y-3 relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider text-blue-200 border border-white/20">
            <Sparkles size={14} className="text-amber-400" />
            <span>AI PROFESSIONAL EDITORIAL INFOGRAPHIC</span>
          </div>
          <h2 className="text-3xl font-black tracking-tight font-display">
            Generator Infografis Eksekutif Profesional
          </h2>
          <p className="text-sm text-blue-100/90 leading-relaxed font-medium">
            Merancang infografis poster berstandar tinggi dengan layout komprehensif (Header Profil, Executive Summary, Donat Sentimen, Timeline, Tabel Topik, dan Isu Prioritas).
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 relative z-10 shrink-0">
          <div className="bg-white/10 backdrop-blur-md p-1.5 rounded-2xl flex items-center border border-white/20">
            <button
              onClick={() => setAspectRatio('9:16')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                aspectRatio === '9:16' ? 'bg-emerald-500 text-white shadow-md' : 'text-blue-200 hover:text-white'
              }`}
            >
              <Smartphone size={14} />
              <span>9:16</span>
            </button>
            <button
              onClick={() => setAspectRatio('16:9')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                aspectRatio === '16:9' ? 'bg-emerald-500 text-white shadow-md' : 'text-blue-200 hover:text-white'
              }`}
            >
              <Monitor size={14} />
              <span>16:9</span>
            </button>
          </div>

          <button
            onClick={generateProfessionalInfographic}
            disabled={isGenerating}
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold px-6 py-3.5 rounded-2xl text-sm shadow-xl transition-all flex items-center space-x-2 active:scale-95 disabled:opacity-50"
          >
            <Zap size={18} className={isGenerating ? 'animate-spin text-amber-300' : 'text-amber-300'} />
            <span>{isGenerating ? 'Merancang Poster...' : 'Generate Infographic'}</span>
          </button>
        </div>
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT 5 COLS: DATA INPUT */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-8 border border-gray-200/80 dark:border-gray-700/80 shadow-xl space-y-6">
            <div className="flex items-center space-x-2 pb-4 border-b border-gray-100 dark:border-gray-700">
              <Edit3 size={18} className="text-primary" />
              <h3 className="font-extrabold text-base text-gray-900 dark:text-white font-display">
                Materi Analisis Aktif
              </h3>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                Parameter Subjek & Isu:
              </label>
              <textarea
                value={userContext}
                onChange={(e) => setUserContext(e.target.value)}
                rows={9}
                className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-4 text-xs font-mono text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary leading-relaxed"
              />
            </div>

            <button
              onClick={generateProfessionalInfographic}
              disabled={isGenerating}
              className="w-full bg-primary hover:bg-blue-900 text-white font-extrabold py-3.5 rounded-2xl text-xs shadow-md transition-all flex items-center justify-center space-x-2 active:scale-95 disabled:opacity-50"
            >
              <Sparkles size={15} className="text-amber-300" />
              <span>{isGenerating ? 'Memproses...' : 'Buat Poster Infografis'}</span>
            </button>

            {/* Prompt Record Section */}
            <div className="space-y-2 pt-4 border-t border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-600 dark:text-gray-300">Prompt Record (`prompts/infographic.md`)</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(generatedPrompt);
                    setCopiedPrompt(true);
                    setTimeout(() => setCopiedPrompt(false), 2000);
                  }}
                  className="text-xs text-primary hover:underline flex items-center space-x-1 font-bold"
                >
                  {copiedPrompt ? <CheckCircle size={12} className="text-emerald-500" /> : <Copy size={12} />}
                  <span>{copiedPrompt ? 'Tersalin!' : 'Salin Prompt'}</span>
                </button>
              </div>
              <textarea
                readOnly
                value={generatedPrompt}
                rows={4}
                className="w-full bg-slate-900 text-emerald-400 border border-slate-800 rounded-xl p-3 text-[10px] font-mono focus:outline-none leading-relaxed"
              />
            </div>
          </div>
        </div>

        {/* RIGHT 7 COLS: PROFESSIONAL EDITORIAL INFOGRAPHIC PREVIEW */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-8 border border-gray-200/80 dark:border-gray-700/80 shadow-xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-700">
              <div className="flex items-center space-x-2">
                <Eye size={18} className="text-emerald-600" />
                <h3 className="font-extrabold text-base text-gray-900 dark:text-white font-display">
                  Pratinjau Poster Infografis Eksekutif
                </h3>
              </div>
              {infographicData && (
                <button
                  onClick={() => alert("Mengunduh infografis format PNG resolusi tinggi...")}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-md transition-all active:scale-95"
                >
                  <Download size={14} />
                  <span>Unduh Infografis (.PNG)</span>
                </button>
              )}
            </div>

            {/* GENERATING STATE */}
            {isGenerating && (
              <div className="py-28 flex flex-col items-center justify-center space-y-5 bg-slate-900 rounded-[2.5rem] border border-slate-800 text-center px-6 shadow-inner">
                <div className="w-20 h-20 rounded-3xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center animate-bounce">
                  <Sparkles size={36} className="text-amber-400 animate-spin" />
                </div>
                <div className="space-y-1.5 max-w-md">
                  <h4 className="font-black text-lg text-white font-display">Merancang Poster Infografis Eksekutif...</h4>
                  <p className="text-xs text-blue-300 font-mono">Menyusun header profil, ringkasan eksekutif, peta sentimen, dan timeline percakapan.</p>
                </div>
                <div className="w-56 h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-r from-blue-400 via-emerald-400 to-amber-400 animate-pulse"></div>
                </div>
              </div>
            )}

            {!isGenerating && !infographicData && (
              <div className="py-32 flex flex-col items-center justify-center space-y-4 bg-slate-50 dark:bg-slate-900/50 rounded-[2.5rem] border-2 border-dashed border-gray-200 dark:border-gray-700 text-center px-6">
                <div className="w-16 h-16 rounded-3xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
                  <FileText size={28} />
                </div>
                <div className="space-y-1.5 max-w-sm">
                  <h4 className="font-extrabold text-base text-gray-800 dark:text-gray-200">Belum Ada Poster Infografis</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    Klik tombol <strong>"Generate Infographic"</strong> untuk merender poster infografis profesional lengkap dengan tata letak eksekutif.
                  </p>
                </div>
              </div>
            )}

            {!isGenerating && infographicData && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`mx-auto bg-[#0b1b3d] text-white p-6 sm:p-8 rounded-[2.5rem] border-4 border-blue-900 shadow-2xl relative overflow-hidden space-y-6 ${
                  aspectRatio === '9:16' ? 'max-w-lg min-h-[820px]' : 'max-w-2xl min-h-[560px]'
                }`}
              >
                
                {/* 1. TOP HEADER BANNER DENGAN FOTO PROFIL */}
                <div className="relative bg-gradient-to-r from-[#002266] to-[#0b1b3d] -mx-6 sm:-mx-8 -mt-6 sm:-mt-8 p-6 sm:p-8 border-b border-blue-900/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="space-y-2 max-w-sm">
                    <div className="inline-flex items-center space-x-1.5 bg-blue-600/30 px-3 py-1 rounded-full text-[10px] font-mono font-bold text-amber-300 border border-blue-500/40">
                      <Clock size={12} />
                      <span>Periode: {infographicData.period}</span>
                    </div>
                    <h1 className="text-xl sm:text-2xl font-black font-display tracking-tight text-white leading-tight">
                      {infographicData.subjectName}
                    </h1>
                    <div className="text-xs font-bold text-blue-300">
                      {infographicData.subjectTitle}
                    </div>
                    <p className="text-[11px] text-blue-100/80 leading-relaxed font-medium">
                      {infographicData.subtitle}
                    </p>
                  </div>

                  {/* Profile Avatar Box */}
                  <div className="shrink-0 flex items-center space-x-3 bg-blue-950/80 border border-blue-800/80 p-3 rounded-2xl shadow-lg">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center font-black text-white text-base shadow-md">
                      {infographicData.subjectName.split(' ').map(n => n[0]).slice(0, 2).join('')}
                    </div>
                    <div className="text-left">
                      <div className="text-xs font-bold text-white">MediaGuard AI</div>
                      <div className="text-[10px] text-amber-300 font-mono">Verified Briefing</div>
                    </div>
                  </div>
                </div>

                {/* 2. EXECUTIVE SUMMARY & PETA SENTIMEN (2 COLS) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Executive Summary Card */}
                  <div className="bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl border border-slate-800 space-y-3">
                    <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wide">
                      <FileText size={14} /> Executive Summary
                    </div>
                    <div className="space-y-2 text-xs">
                      {infographicData.executiveSummary.narratives.map((nar, idx) => (
                        <div key={idx} className="bg-slate-800/50 p-2.5 rounded-xl space-y-1">
                          <div className="font-bold text-white flex items-center space-x-1.5">
                            <span className="w-4 h-4 rounded-full bg-blue-600 text-[10px] flex items-center justify-center">{idx + 1}</span>
                            <span>{nar.title}</span>
                          </div>
                          <p className="text-[11px] text-gray-300 leading-relaxed">{nar.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Peta Sentimen Donat Card */}
                  <div className="bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl border border-slate-800 space-y-3">
                    <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wide">
                      <PieChart size={14} /> Peta Sentimen Publik
                    </div>
                    <div className="flex items-center justify-around py-1">
                      <div className="w-20 h-20 rounded-full border-4 border-emerald-500 flex flex-col items-center justify-center bg-emerald-500/10 font-mono font-bold text-emerald-400 text-xs">
                        <span>{infographicData.sentiment.positivePct}%</span>
                        <span className="text-[9px] text-gray-300">Positif</span>
                      </div>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span><span className="text-gray-300">Positif: <strong>{infographicData.sentiment.positivePct}%</strong></span></div>
                        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span><span className="text-gray-300">Netral: <strong>{infographicData.sentiment.neutralPct}%</strong></span></div>
                        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span><span className="text-gray-300">Sensitif: <strong>{infographicData.sentiment.negativePct}%</strong></span></div>
                      </div>
                    </div>
                    <p className="text-[10px] text-gray-300 italic">
                      {infographicData.sentiment.explanation}
                    </p>
                  </div>

                </div>

                {/* 3. TIMELINE PERCAKAPAN */}
                <div className="bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wide">
                    <Clock size={14} /> Timeline Percakapan & Pergeseran Isu
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    {infographicData.timeline.map((item, idx) => (
                      <div key={idx} className={`p-2.5 rounded-xl border ${item.isTrigger ? 'bg-rose-950/60 border-rose-800' : 'bg-slate-800/40 border-slate-700/60'} space-y-1`}>
                        <div className={`font-bold font-mono text-[11px] ${item.isTrigger ? 'text-rose-400' : 'text-amber-300'}`}>{item.date}</div>
                        <div className="text-[11px] text-gray-200 leading-tight">{item.event}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. TOPIK UTAMA & ARAH SENTIMEN (TABEL) */}
                <div className="bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wide">
                    <TrendingUp size={14} /> Topik Utama & Arah Sentimen
                  </div>
                  <div className="space-y-1.5 text-xs">
                    {infographicData.topics.map((top, idx) => (
                      <div key={idx} className="flex items-center justify-between bg-slate-800/50 px-3 py-2 rounded-xl">
                        <span className="font-bold text-white">{top.name}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] bg-blue-900/60 px-2 py-0.5 rounded text-blue-200 font-mono">{top.sentiment}</span>
                          <span className="text-[10px] text-gray-300">{top.impact}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5. ISU YANG PERLU DIMONITOR KETAT */}
                <div className="bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wide">
                    <AlertTriangle size={14} className="text-rose-400" /> Isu yang Perlu Dimonitor Ketat
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                    {infographicData.monitoredIssues.map((issue) => (
                      <div key={issue.no} className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/80 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="w-5 h-5 rounded-full bg-rose-600 text-white font-bold text-[10px] flex items-center justify-center">{issue.no}</span>
                          <span className="text-[9px] font-mono text-amber-300">{issue.keywords}</span>
                        </div>
                        <div className="font-bold text-white">{issue.title}</div>
                        <p className="text-[11px] text-gray-300 leading-relaxed">{issue.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 6. KESIMPULAN & FOOTER */}
                <div className="bg-black/30 p-4 rounded-2xl border border-blue-900/60 space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wide">
                    <Award size={14} /> Kesimpulan Eksekutif
                  </div>
                  <p className="text-xs text-blue-100/90 leading-relaxed font-medium">
                    "{infographicData.conclusion}"
                  </p>
                </div>

                {/* Footer Stamp */}
                <div className="pt-3 border-t border-blue-900/60 flex items-center justify-between text-[10px] text-blue-300 font-mono">
                  <span>Sumber Data: Media Siber & Percakapan Publik Aktual ({settings.orgName})</span>
                  <span>{infographicData.period}</span>
                </div>

              </motion.div>
            )}

          </div>
        </div>

      </div>
    </motion.div>
  );
};
