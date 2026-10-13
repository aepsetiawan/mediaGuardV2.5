import React, { useState } from 'react';
import { 
  FileText, Copy, CheckCircle, Clock, MapPin, 
  Users, AlertTriangle, ChevronRight, Activity, Calendar,
  ShieldCheck, Search, Globe, Sparkles, ExternalLink, HelpCircle, CheckCircle2
} from 'lucide-react';

interface ClusterIntelligenceProps {
  currentAnalysis: any;
  copyToClipboard: (text: string, id: string) => void;
  copyStatus: string | null;
  handleFieldChange: (field: string, value: any) => void;
  renderCrisisBadge: (level: string) => React.ReactNode;
}

export const ClusterIntelligence: React.FC<ClusterIntelligenceProps> = ({
  currentAnalysis,
  copyToClipboard,
  copyStatus,
  handleFieldChange,
  renderCrisisBadge,
}) => {
  const [isEditingOverview, setIsEditingOverview] = useState(false);

  const overview = currentAnalysis?.overview || 'Belum ada ringkasan eksekutif.';
  const title = currentAnalysis?.title || 'Isu Strategis';
  const sentiment = currentAnalysis?.sentiment || { score: 65, label: 'Waspada' };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* EXPLANATORY GUIDANCE BANNER FOR CLUSTER 1 */}
      <div className="bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/40 rounded-3xl p-6 text-gray-800 dark:text-gray-200 shadow-xs space-y-2">
        <div className="flex items-center space-x-2 text-[#003087] dark:text-blue-400 font-black text-xs uppercase tracking-wider">
          <Activity size={16} />
          <span>Panduan Komprehensif Cluster 1 (Modul 01 – 07)</span>
        </div>
        <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-300 font-medium">
          Cluster ini membedah inti krisis secara makro. <strong>Skor Kepercayaan (Trust Score 0-100)</strong> dihitung dari rasio sentimen positif vs negatif berita online dan media sosial. Status krisis dibagi menjadi 4 zona: <em>Normal</em> (Stabil), <em>Waspada</em> (Perlu pemantauan rutin), <em>Tinggi</em> (Eskalasi menengah), dan <em>Kritis</em> (Membutuhkan respon langsung pimpinan dalam 60 menit).
        </p>
      </div>

      {/* MODUL 01: RINGKASAN EKSEKUTIF */}
      <section id="modul-01" className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-8 border border-gray-200 dark:border-gray-700 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-700 gap-3">
          <div className="flex items-center space-x-3">
            <span className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-[#003087] dark:text-blue-300 flex items-center justify-center font-black text-sm font-mono">
              01
            </span>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-primary">Modul Riset 01 • Fungsi: Sintesis Makro Krisis</span>
              <h3 className="text-xl font-black text-gray-900 dark:text-white font-display">
                Ringkasan Eksekutif (Executive Summary)
              </h3>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsEditingOverview(!isEditingOverview)}
              className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              {isEditingOverview ? 'Selesai Edit' : 'Edit Naskah'}
            </button>
            <button
              onClick={() => copyToClipboard(overview, 'copy-m01')}
              className="flex items-center space-x-1.5 bg-blue-50 dark:bg-blue-900/30 text-[#003087] dark:text-blue-300 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border border-blue-200 dark:border-blue-800"
            >
              {copyStatus === 'copy-m01' ? <CheckCircle size={14} className="text-[#00A651]" /> : <Copy size={14} />}
              <span>{copyStatus === 'copy-m01' ? 'Tersalin' : 'Salin Ringkasan'}</span>
            </button>
          </div>
        </div>

        {/* Content Box */}
        <div className="bg-gray-50/70 dark:bg-gray-900/60 p-5 rounded-2xl border border-gray-200/80 dark:border-gray-700 space-y-4">
          <div className="bg-blue-50/60 dark:bg-blue-950/30 p-3.5 rounded-xl border border-blue-100 dark:border-blue-900/40 text-xs text-blue-900 dark:text-blue-200 leading-relaxed">
            <strong>Fungsi Modul:</strong> Menyajikan rangkuman komprehensif atas dinamika isu, status eskalasi krisis terkini, dan skor kepercayaan publik untuk panduan instan pimpinan.
          </div>

          <div className="flex items-center space-x-3 flex-wrap gap-y-2">
            {renderCrisisBadge(currentAnalysis?.crisisLevel)}
            <span className="text-xs bg-white dark:bg-gray-800 px-3 py-1 rounded-lg border border-gray-200 dark:border-gray-700 font-mono font-bold text-gray-600 dark:text-gray-300">
              Skor Kepercayaan: {sentiment.score}/100
            </span>
            <span className="text-xs text-gray-400">
              Kajian Real-Time Intelijen Humas
            </span>
          </div>

          {isEditingOverview ? (
            <textarea
              className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl p-4 text-sm leading-relaxed text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#003087] min-h-[140px]"
              value={overview}
              onChange={(e) => handleFieldChange('overview', e.target.value)}
            />
          ) : (
            <p className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed font-medium whitespace-pre-line">
              {overview}
            </p>
          )}

          {/* 4 Poin Kunci Temuan */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            <div className="bg-white dark:bg-gray-800 p-3.5 rounded-xl border border-gray-100 dark:border-gray-700 flex items-start space-x-2.5">
              <span className="w-5 h-5 rounded-md bg-blue-100 text-[#003087] dark:bg-blue-900/50 dark:text-blue-300 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">1</span>
              <p className="text-xs text-gray-700 dark:text-gray-300 leading-snug">
                <strong>Fokus Isu:</strong> Terpusat pada {title} dengan polarisasi percakapan dinamis.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-3.5 rounded-xl border border-gray-100 dark:border-gray-700 flex items-start space-x-2.5">
              <span className="w-5 h-5 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">2</span>
              <p className="text-xs text-gray-700 dark:text-gray-300 leading-snug">
                <strong>Status Mitigasi:</strong> Tim satgas dinas teknis telah disiagakan untuk penanganan respon 1x24 jam.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-3.5 rounded-xl border border-gray-100 dark:border-gray-700 flex items-start space-x-2.5">
              <span className="w-5 h-5 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">3</span>
              <p className="text-xs text-gray-700 dark:text-gray-300 leading-snug">
                <strong>Saluran Dominan:</strong> Pembahasan meluas di kanal media siber dan percakapan media sosial.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-3.5 rounded-xl border border-gray-100 dark:border-gray-700 flex items-start space-x-2.5">
              <span className="w-5 h-5 rounded-md bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">4</span>
              <p className="text-xs text-gray-700 dark:text-gray-300 leading-snug">
                <strong>Rekomendasi Utama:</strong> Publikasi data empiris transparan dan respon satu pintu pimpinan.
              </p>
            </div>
          </div>

          {/* STANDAR INTELIJEN EVIDENCE-BASED: FAKTA VS KLAIM VS INTERPRETASI AI */}
          {(currentAnalysis?.verifiedFacts?.length > 0 || currentAnalysis?.unverifiedClaims?.length > 0 || currentAnalysis?.aiInterpretation) && (
            <div className="bg-slate-50 dark:bg-gray-900/50 p-5 rounded-2xl border border-blue-200/80 dark:border-blue-900/50 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-2">
                  <ShieldCheck size={16} className="text-emerald-600 dark:text-emerald-400" />
                  <h4 className="font-extrabold text-xs text-gray-900 dark:text-white uppercase tracking-wider font-display">
                    Verifikasi Bukti Web: Fakta vs Klaim vs Interpretasi AI (Grounding Data)
                  </h4>
                </div>
                <span className="text-[10px] font-mono bg-blue-100 dark:bg-blue-900/60 text-primary dark:text-blue-300 px-2 py-0.5 rounded font-bold self-start sm:self-auto">
                  Google Search Grounding
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Kolom 1: Fakta Terverifikasi */}
                {Array.isArray(currentAnalysis?.verifiedFacts) && currentAnalysis.verifiedFacts.length > 0 && (
                  <div className="p-4 bg-emerald-50/70 dark:bg-emerald-950/20 rounded-xl border border-emerald-200 dark:border-emerald-800/60 space-y-2">
                    <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                      <CheckCircle2 size={14} className="text-emerald-600" />
                      <span>Fakta Terverifikasi dari Berita Asli ({currentAnalysis.verifiedFacts.length}):</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-gray-700 dark:text-gray-300 list-disc pl-4 leading-relaxed">
                      {currentAnalysis.verifiedFacts.map((fact: string, idx: number) => (
                        <li key={idx}>{fact}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Kolom 2: Klaim & Dugaan Belum Tuntas Diverifikasi */}
                {Array.isArray(currentAnalysis?.unverifiedClaims) && currentAnalysis.unverifiedClaims.length > 0 && (
                  <div className="p-4 bg-amber-50/70 dark:bg-amber-950/20 rounded-xl border border-amber-200 dark:border-amber-800/60 space-y-2">
                    <div className="flex items-center space-x-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                      <AlertTriangle size={14} className="text-amber-600" />
                      <span>Klaim / Dugaan Memerlukan Verifikasi Lanjutan ({currentAnalysis.unverifiedClaims.length}):</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-gray-700 dark:text-gray-300 list-disc pl-4 leading-relaxed">
                      {currentAnalysis.unverifiedClaims.map((claim: string, idx: number) => (
                        <li key={idx}>{claim}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Interpretasi Strategis AI */}
              {currentAnalysis?.aiInterpretation && (
                <div className="p-3.5 bg-blue-50/60 dark:bg-blue-950/20 rounded-xl border border-blue-200 dark:border-blue-900/40 text-xs text-gray-800 dark:text-gray-200 leading-relaxed">
                  <div className="flex items-center space-x-1.5 font-bold text-primary dark:text-blue-300 mb-1">
                    <Sparkles size={13} className="text-amber-500" />
                    <span>Interpretasi Analitis AI MediaGuard (Evidence-Based Assessment):</span>
                  </div>
                  <p>{currentAnalysis.aiInterpretation}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* MODUL 02: PROFIL KASUS & ENTITAS */}
      <section id="modul-02" className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-8 border border-gray-200 dark:border-gray-700 shadow-xs space-y-5">
        <div className="flex items-center space-x-3 pb-4 border-b border-gray-100 dark:border-gray-700">
          <span className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-[#003087] dark:text-blue-300 flex items-center justify-center font-black text-sm font-mono">
            02
          </span>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-primary">Modul Riset 02 • Fungsi: Identifikasi Subjek & Entitas</span>
            <h3 className="text-xl font-black text-gray-900 dark:text-white font-display">
              Profil Kasus & Entitas Terkait
            </h3>
          </div>
        </div>

        <div className="bg-blue-50/60 dark:bg-blue-950/30 p-3.5 rounded-xl border border-blue-100 dark:border-blue-900/40 text-xs text-blue-900 dark:text-blue-200 leading-relaxed">
          <strong>Fungsi Modul:</strong> Memetakan subjek utama, lokasi fokus wilayah, waktu deteksi, dan alasan krusial mengapa isu tersebut menjadi perhatian publik secara nasional.
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-gray-50/70 dark:bg-gray-900/60 p-4 rounded-2xl border border-gray-200/80 dark:border-gray-700 space-y-1">
            <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Subjek Utama Isu</span>
            <p className="text-xs font-bold text-gray-900 dark:text-white leading-snug">{title}</p>
          </div>
          <div className="bg-gray-50/70 dark:bg-gray-900/60 p-4 rounded-2xl border border-gray-200/80 dark:border-gray-700 space-y-1">
            <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider flex items-center">
              <MapPin size={11} className="mr-1 text-red-500" /> Lokasi Fokus
            </span>
            <p className="text-xs font-bold text-gray-900 dark:text-white leading-snug">
              {currentAnalysis?.geoMap || 'Nasional Indonesia'}
            </p>
          </div>
          <div className="bg-gray-50/70 dark:bg-gray-900/60 p-4 rounded-2xl border border-gray-200/80 dark:border-gray-700 space-y-1">
            <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider flex items-center">
              <Calendar size={11} className="mr-1 text-blue-500" /> Waktu Analisis
            </span>
            <p className="text-xs font-bold text-gray-900 dark:text-white leading-snug">
              {new Date(currentAnalysis?.date || Date.now()).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
          <div className="bg-gray-50/70 dark:bg-gray-900/60 p-4 rounded-2xl border border-gray-200/80 dark:border-gray-700 space-y-1">
            <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider flex items-center">
              <Users size={11} className="mr-1 text-emerald-500" /> Sumber Masukan
            </span>
            <p className="text-xs font-bold text-gray-900 dark:text-white leading-snug truncate">
              {currentAnalysis?.sourceTitle || 'Laporan Intelijen Humas'}
            </p>
          </div>
        </div>

        <div className="bg-blue-50/40 dark:bg-blue-950/20 p-4 rounded-2xl border border-blue-100 dark:border-blue-900/30">
          <h4 className="text-xs font-black uppercase text-[#003087] dark:text-blue-300 tracking-wider mb-1.5 flex items-center">
            <Activity size={14} className="mr-1.5" /> Urgensi Menjadi Sorotan Publik
          </h4>
          <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed">
            Isu ini berpotensi mempengaruhi persepsi tata kelola publik nasional. Narasi bergerak cepat di kalangan warga dan komunitas daring karena menyangkut langsung pelayanan dasar dan transparansi instansi.
          </p>
        </div>
      </section>

      {/* MODUL 03: TRIGGER EVENT ANALYSIS */}
      <section id="modul-03" className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-8 border border-gray-200 dark:border-gray-700 shadow-xs space-y-5">
        <div className="flex items-center space-x-3 pb-4 border-b border-gray-100 dark:border-gray-700">
          <span className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-[#003087] dark:text-blue-300 flex items-center justify-center font-black text-sm font-mono">
            03
          </span>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-primary">Modul Riset 03 • Fungsi: Rekonstruksi Pemicu Awal</span>
            <h3 className="text-xl font-black text-gray-900 dark:text-white font-display">
              Trigger Event Analysis (Pemicu Awal Krisis): {title}
            </h3>
          </div>
        </div>

        <div className="bg-blue-50/60 dark:bg-blue-950/30 p-3.5 rounded-xl border border-blue-100 dark:border-blue-900/40 text-xs text-blue-900 dark:text-blue-200 leading-relaxed">
          <strong>Fungsi Modul:</strong> Mengidentifikasi titik nyala (*trigger*) pertama yang memicu perbincangan, kanal unggahan asal, serta faktor akselerasi yang membuat isu menyebar luas.
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40 p-4 rounded-2xl space-y-1.5">
            <span className="text-[10px] font-black uppercase text-amber-800 dark:text-amber-300 tracking-wider">Peristiwa Pemicu (Origin)</span>
            <p className="text-xs font-bold text-gray-900 dark:text-white leading-snug">
              {currentAnalysis?.overview ? currentAnalysis.overview.substring(0, 110) + '...' : `Sorotan publik awal mengenai dinamika kebijakan ${title}.`}
            </p>
          </div>
          <div className="bg-red-50/60 dark:bg-red-950/20 border border-red-200/80 dark:border-red-900/40 p-4 rounded-2xl space-y-1.5">
            <span className="text-[10px] font-black uppercase text-red-800 dark:text-red-300 tracking-wider">Kanal Unggahan Pertama</span>
            <p className="text-xs font-bold text-gray-900 dark:text-white leading-snug">
              {currentAnalysis?.sourceTitle ? `Portal berita "${currentAnalysis.sourceTitle}" & percakapan platform X/TikTok.` : 'Postingan warga dan liputan media siber nasional.'}
            </p>
          </div>
          <div className="bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200/80 dark:border-blue-900/40 p-4 rounded-2xl space-y-1.5">
            <span className="text-[10px] font-black uppercase text-blue-800 dark:text-blue-300 tracking-wider">Faktor Akselerasi</span>
            <p className="text-xs font-bold text-gray-900 dark:text-white leading-snug">
              Eskalasi diskusi warganet menuntut transparansi dan klarifikasi resmi dalam 1x24 jam.
            </p>
          </div>
        </div>

        {/* Tabel Kronologis Pemicu */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-700/60 text-gray-600 dark:text-gray-300 uppercase font-black tracking-wider">
                <th className="p-3 rounded-l-xl">Waktu Deteksi</th>
                <th className="p-3">Peristiwa Pemicu</th>
                <th className="p-3">Kanal Diseminasi</th>
                <th className="p-3 rounded-r-xl">Dampak Awal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              <tr>
                <td className="p-3 font-mono font-bold text-gray-500">H-3 (08:30 WIB)</td>
                <td className="p-3 font-medium text-gray-800 dark:text-gray-200">Kemunculan isu awal terkait {title}</td>
                <td className="p-3 text-primary font-bold">X & Portal Siber</td>
                <td className="p-3 text-amber-600 font-bold">Mulai dibagikan komunitas online</td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-bold text-gray-500">H-2 (14:15 WIB)</td>
                <td className="p-3 font-medium text-gray-800 dark:text-gray-200">Pemberitaan oleh media arus utama dan sorotan warganet</td>
                <td className="p-3 text-primary font-bold">Media Nasional & Instagram</td>
                <td className="p-3 text-red-600 font-bold">Sentimen publik terkonsentrasi</td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-bold text-gray-500">H-1 (09:00 WIB)</td>
                <td className="p-3 font-medium text-gray-800 dark:text-gray-200">Aktivasi tanggap darurat dan penyusunan rilis klarifikasi</td>
                <td className="p-3 text-primary font-bold">Pusat Intelijen MediaGuard</td>
                <td className="p-3 text-green-600 font-bold">Respons satu pintu disiapkan</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* MODUL 04: TIMELINE & 5 FASE ESKALASI */}
      <section id="modul-04" className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-8 border border-gray-200 dark:border-gray-700 shadow-xs space-y-6">
        <div className="flex items-center space-x-3 pb-4 border-b border-gray-100 dark:border-gray-700">
          <span className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-[#003087] dark:text-blue-300 flex items-center justify-center font-black text-sm font-mono">
            04
          </span>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-primary">Modul Riset 04 • Fungsi: Pelacakan 5 Fase Krisis</span>
            <h3 className="text-xl font-black text-gray-900 dark:text-white font-display">
              Timeline & 5 Fase Eskalasi Krisis: {title}
            </h3>
          </div>
        </div>

        <div className="bg-blue-50/60 dark:bg-blue-950/30 p-3.5 rounded-xl border border-blue-100 dark:border-blue-900/40 text-xs text-blue-900 dark:text-blue-200 leading-relaxed">
          <strong>Fungsi Modul:</strong> Mengklasifikasikan tahapan penyebaran isu ke dalam 5 fase (Muncul, Perhatian, Viral, Krisis, Pasca-Krisis) guna menentukan kecepatan intervensi mitigasi.
        </div>

        {/* 5-Phase Interactive Visual Pipeline */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {[
            { phase: "Fase 1", name: "Muncul", color: "bg-emerald-500", text: "Isu awal terdeteksi radar intelijen", active: currentAnalysis?.crisisLevel === 'Normal', badge: currentAnalysis?.crisisLevel === 'Normal' ? 'Fase Aktif' : 'Selesai' },
            { phase: "Fase 2", name: "Perhatian", color: "bg-amber-500", text: "Sorotan media dan diskusi publik", active: currentAnalysis?.crisisLevel === 'Waspada', badge: currentAnalysis?.crisisLevel === 'Waspada' ? 'Fase Aktif' : 'Selesai' },
            { phase: "Fase 3", name: "Viral", color: "bg-orange-500", text: "Ledakan diskusi dan sorotan luas", active: currentAnalysis?.crisisLevel === 'Tinggi' || !currentAnalysis?.crisisLevel, badge: (currentAnalysis?.crisisLevel === 'Tinggi' || !currentAnalysis?.crisisLevel) ? 'Fase Aktif' : 'Selesai' },
            { phase: "Fase 4", name: "Krisis", color: "bg-red-500", text: "Eskalasi tuntutan klarifikasi terbuka", active: currentAnalysis?.crisisLevel === 'Kritis', badge: currentAnalysis?.crisisLevel === 'Kritis' ? 'Fase Aktif' : 'Antisipasi' },
            { phase: "Fase 5", name: "Pasca-Krisis", color: "bg-gray-500", text: "Stabilisasi dan pemulihan reputasi", active: false, badge: "Target Akhir" }
          ].map((p, idx) => (
            <div 
              key={idx}
              className={`p-4 rounded-2xl border transition-all ${
                p.active 
                  ? 'bg-blue-50 dark:bg-blue-900/30 border-[#003087] ring-2 ring-[#003087]/20 shadow-md' 
                  : 'bg-gray-50/70 dark:bg-gray-900/60 border-gray-200/80 dark:border-gray-700'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase text-gray-400 font-mono">{p.phase}</span>
                <span className={`text-[9px] font-black px-1.5 py-0.5 rounded uppercase ${
                  p.active ? 'bg-[#003087] text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                }`}>
                  {p.badge}
                </span>
              </div>
              <h4 className="font-extrabold text-sm text-gray-900 dark:text-white flex items-center">
                <span className={`w-2 h-2 rounded-full mr-2 ${p.color}`} />
                {p.name}
              </h4>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 leading-snug">
                {p.text}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 dark:bg-gray-900/80 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 text-xs text-gray-600 dark:text-gray-300 leading-relaxed space-y-1">
          <strong className="text-gray-900 dark:text-white">Analisis Status Eskalasi ({title}):</strong>
          <p>
            Berdasarkan tingkat krisis saat ini (<strong className="text-primary">{currentAnalysis?.crisisLevel || 'Tinggi'}</strong>), sistem menetapkan fokus pada penanganan cepat melalui Modul 14 (Rilis Pers) dan Modul 15 (Strategi Komunikasi) untuk memastikan narasi pemerintah pusat dan daerah tersampaikan secara utuh.
          </p>
        </div>
      </section>
    </div>
  );
};
