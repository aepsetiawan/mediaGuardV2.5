import React, { useState, useMemo } from 'react';
import { 
  Megaphone, Shield, Send, Copy, CheckCircle, RefreshCw, 
  Loader2, Smartphone, AlertTriangle, MessageSquare, CheckSquare, Square
} from 'lucide-react';

interface ClusterActionPRProps {
  currentAnalysis: any;
  copyToClipboard: (text: string, id: string) => void;
  copyStatus: string | null;
  shareToWA: (text: string) => void;
  handleFieldChange: (field: string, value: any) => void;
  handleArrayFieldChange: (field: string, index: number, value: any) => void;
  handleSocialMediaChange: (platform: string, value: string) => void;
  handleRefreshCommunications: () => Promise<void>;
  isRefreshingComm: boolean;
  prWordCount: string;
  setPrWordCount: (count: string) => void;
  handleRefreshPressRelease: () => Promise<void>;
  isRefreshingPR: boolean;
  handleRefreshSocialDraft: (platform: 'twitter' | 'instagram' | 'tiktok') => Promise<void>;
  refreshingSocial: { twitter: boolean; instagram: boolean; tiktok: boolean };
}

export const ClusterActionPR: React.FC<ClusterActionPRProps> = ({
  currentAnalysis,
  copyToClipboard,
  copyStatus,
  shareToWA,
  handleFieldChange,
  handleArrayFieldChange,
  handleSocialMediaChange,
  handleRefreshCommunications,
  isRefreshingComm,
  prWordCount,
  setPrWordCount,
  handleRefreshPressRelease,
  isRefreshingPR,
  handleRefreshSocialDraft,
  refreshingSocial,
}) => {
  const [mitigationChecklist, setMitigationChecklist] = useState<Record<number, boolean>>({});
  const [socialPlatformTab, setSocialPlatformTab] = useState<'twitter' | 'instagram' | 'tiktok'>('twitter');

  const toggleMitigationStep = (idx: number) => {
    setMitigationChecklist(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const rawPR = currentAnalysis?.pressRelease;
  const pressRelease: string = useMemo(() => {
    if (!rawPR) return '';
    if (typeof rawPR === 'string') return rawPR;
    if (typeof rawPR === 'object') {
      const parts = [
        rawPR.title ? `SIARAN PERS: ${rawPR.title}` : '',
        rawPR.lead || '',
        rawPR.body || '',
        rawPR.quote ? `Kutipan Resmi:\n${rawPR.quote}` : '',
        rawPR.boilerplate ? `Tentang Lembaga:\n${rawPR.boilerplate}` : ''
      ].filter(Boolean);
      return parts.length > 0 ? parts.join('\n\n') : JSON.stringify(rawPR, null, 2);
    }
    return String(rawPR);
  }, [rawPR]);

  const pressReleaseWords = useMemo(() => {
    if (!pressRelease || typeof pressRelease !== 'string') return 0;
    return pressRelease.trim().split(/\s+/).filter(Boolean).length;
  }, [pressRelease]);

  const communications = currentAnalysis?.communications || {
    pressConference: {
      recommendation: "Cukup Rilis Resmi & Doorstop",
      reasoning: "Isu masih dalam batas terkelola. Belum memerlukan konferensi pers khusus."
    },
    doorstopHandling: {
      attitude: "Transparan & Solutif",
      quickResponse: "Pihak terkait dan pemangku kepentingan bergerak cepat menangani isu ini secara terkoordinasi dan transparan."
    },
    spokespersonTips: [
      "Fokus pada langkah konkret yang telah diambil di lapangan.",
      "Gunakan data empiris dan hindari spekulasi.",
      "Tampilkan empati pada aspirasi warga."
    ]
  };

  const socialMedia = currentAnalysis?.socialMediaDrafts || {
    twitter: "Wargi Nusantara & Indonesia, Pemerintah pastikan penanganan isu berjalan cepat dan transparan. #NusantaraTanggap",
    instagram: "Kawal bersama transparansi dan kenyamanan publik di seluruh Indonesia. Pemerintah siap melayani. #HumasIndonesia",
    tiktok: "Update cepat penanganan isu nasional hari ini! Yuk simak langkah konkret instansi terkait! #InfoNasional"
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* EXPLANATORY GUIDANCE BANNER FOR CLUSTER 3 */}
      <div className="bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/40 rounded-3xl p-6 text-gray-800 dark:text-gray-200 shadow-xs space-y-2">
        <div className="flex items-center space-x-2 text-[#003087] dark:text-blue-400 font-black text-xs uppercase tracking-wider">
          <Megaphone size={16} />
          <span>Panduan Komprehensif Cluster 3 (Modul 14 – 17)</span>
        </div>
        <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-300 font-medium">
          Cluster ini fokus pada eksekusi taktis. Menyediakan naskah siaran pers bebas klise AI (AI Writing Detox), panduan wawancara doorstop, draf media sosial siap tayang (X, IG, TikTok), serta format pesan darurat WhatsApp untuk pimpinan satu pintu.
        </p>
      </div>

      {/* HIGHLIGHT BANNER: FITUR UTAMA HUMAS */}
      <div className="bg-gradient-to-r from-[#003087] to-blue-900 rounded-3xl p-6 text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-blue-200 bg-white/10 px-3 py-1 rounded-full inline-block mb-2">
            Aksi Taktis & Publikasi Terpadu
          </span>
          <h3 className="text-xl font-black font-display">
            Modul 14 & 15: Pembuatan Rilis Pers & Mitigasi Strategi PR
          </h3>
          <p className="text-xs text-blue-100 max-w-2xl mt-1 leading-relaxed">
            Pusat operasional komando humas untuk merespons krisis dengan naskah siaran pers, protokol doorstop, panduan juru bicara, dan draf diseminasi media sosial.
          </p>
        </div>
      </div>

      {/* MODUL 14: PEMBUATAN RILIS PERS (AI DETOX) */}
      <section id="modul-14" className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-8 border-2 border-[#003087]/20 dark:border-blue-900/50 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-700 gap-3">
          <div className="flex items-center space-x-3">
            <span className="w-10 h-10 rounded-2xl bg-[#003087] text-white flex items-center justify-center font-black text-sm font-mono shadow-md">
              14
            </span>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-primary">Modul Operasional 14</span>
              <h3 className="text-xl font-black text-gray-900 dark:text-white font-display flex items-center">
                <Megaphone size={20} className="mr-2 text-primary" />
                Pembuatan Rilis Pers (AI Writing Detox)
              </h3>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex items-center space-x-2 flex-wrap gap-y-2">
            <div className="flex items-center bg-gray-50 dark:bg-gray-900 rounded-xl px-3 py-1.5 border border-gray-200 dark:border-gray-700 text-xs">
              <span className="text-gray-400 font-bold mr-2 uppercase text-[10px]">Target Kata:</span>
              <select 
                value={prWordCount} 
                onChange={(e) => setPrWordCount(e.target.value)}
                className="bg-transparent font-bold text-[#003087] dark:text-blue-400 focus:outline-none cursor-pointer"
              >
                <option value="400">400 Kata</option>
                <option value="600">600 Kata</option>
                <option value="800">800 Kata</option>
                <option value="1000">1.000 Kata</option>
              </select>
            </div>

            <button 
              onClick={handleRefreshPressRelease}
              disabled={isRefreshingPR}
              className="flex items-center space-x-1.5 bg-[#003087] hover:bg-blue-900 text-white px-3.5 py-1.5 rounded-xl font-bold text-xs transition-colors shadow-xs disabled:opacity-50"
              title="Perintahkan AI untuk menulis ulang rilis pers dengan target kata terpilih"
            >
              {isRefreshingPR ? <RefreshCw size={13} className="animate-spin" /> : <RefreshCw size={13} />}
              <span>{isRefreshingPR ? 'Menulis Ulang...' : 'Regenerasi Draft (AI)'}</span>
            </button>

            <button 
              onClick={() => copyToClipboard(pressRelease, 'copy-m14')}
              className="flex items-center space-x-1.5 bg-blue-50 dark:bg-blue-900/30 text-[#003087] dark:text-blue-300 border border-blue-200 dark:border-blue-800 px-3.5 py-1.5 rounded-xl font-bold text-xs transition-colors shadow-xs"
            >
              {copyStatus === 'copy-m14' ? <CheckCircle size={13} className="text-[#00A651]" /> : <Copy size={13} />}
              <span>{copyStatus === 'copy-m14' ? 'Tersalin!' : 'Salin Siaran Pers'}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500 font-mono">
          <span>Panjang Naskah Saat Ini: <strong className="text-primary">{pressReleaseWords} kata</strong></span>
          <span>Estimasi Waktu Baca Media: ~{Math.ceil(pressReleaseWords / 200)} menit</span>
        </div>

        <textarea 
          className="w-full bg-gray-50/70 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 font-serif text-gray-800 dark:text-gray-200 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#003087] min-h-[300px] text-sm"
          value={pressRelease}
          onChange={(e) => handleFieldChange('pressRelease', e.target.value)}
          placeholder="Ketik atau edit draf siaran pers resmi..."
        />
      </section>

      {/* MODUL 15: MITIGASI & STRATEGI PR */}
      <section id="modul-15" className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-8 border-2 border-[#003087]/20 dark:border-blue-900/50 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-700 gap-3">
          <div className="flex items-center space-x-3">
            <span className="w-10 h-10 rounded-2xl bg-[#00A651] text-white flex items-center justify-center font-black text-sm font-mono shadow-md">
              15
            </span>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#00A651]">Modul Operasional 15</span>
              <h3 className="text-xl font-black text-gray-900 dark:text-white font-display flex items-center">
                <Shield size={20} className="mr-2 text-[#00A651]" />
                Mitigasi & Strategi PR (Doorstop, Jumpa Pers & Roadmap)
              </h3>
            </div>
          </div>

          <button 
            onClick={handleRefreshCommunications}
            disabled={isRefreshingComm}
            className="flex items-center space-x-2 bg-[#003087] hover:bg-blue-900 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm disabled:opacity-50"
          >
            {isRefreshingComm ? <Loader2 className="animate-spin" size={14} /> : <RefreshCw size={14} />}
            <span>{isRefreshingComm ? 'Memperbarui...' : 'Perbarui Strategi (AI)'}</span>
          </button>
        </div>

        {/* 3 Spokesperson Protocol Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Jumpa Pers */}
          <div className="bg-gray-50/70 dark:bg-gray-900/60 border border-gray-200/80 dark:border-gray-700 rounded-2xl p-5 space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-400">Protokol 1</span>
                <span className="text-xs font-black uppercase px-2 py-0.5 rounded-md bg-blue-100 text-blue-700">
                  {communications.pressConference?.recommendation}
                </span>
              </div>
              <h4 className="font-bold text-sm text-gray-900 dark:text-white mt-1">Rekomendasi Jumpa Pers</h4>
              <p className="text-xs text-gray-600 dark:text-gray-300 italic bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-100 dark:border-gray-700 leading-relaxed mt-2">
                "{communications.pressConference?.reasoning}"
              </p>
            </div>
            <button
              onClick={() => copyToClipboard(communications.pressConference?.reasoning || '', 'press-conf-copy')}
              className="text-[11px] text-[#003087] dark:text-blue-400 font-bold flex items-center hover:underline pt-2"
            >
              {copyStatus === 'press-conf-copy' ? <CheckCircle size={12} className="mr-1 text-[#00A651]" /> : <Copy size={12} className="mr-1" />}
              <span>{copyStatus === 'press-conf-copy' ? 'Tersalin' : 'Salin Pertimbangan'}</span>
            </button>
          </div>

          {/* Doorstop Protocol */}
          <div className="bg-gray-50/70 dark:bg-gray-900/60 border border-gray-200/80 dark:border-gray-700 rounded-2xl p-5 space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-400">Protokol 2</span>
                <span className="text-xs font-black uppercase px-2 py-0.5 rounded-md bg-amber-100 text-amber-700">Doorstop</span>
              </div>
              <h4 className="font-bold text-sm text-gray-900 dark:text-white mt-1">Panduan Doorstop</h4>
              <p className="text-xs text-gray-500 font-medium">Sikap: {communications.doorstopHandling?.attitude}</p>
              <div className="text-xs text-[#E30613] bg-red-50 dark:bg-red-950/40 p-3 rounded-xl italic font-bold border border-red-100 dark:border-red-900/30 leading-relaxed mt-1">
                "{communications.doorstopHandling?.quickResponse}"
              </div>
            </div>
            <button
              onClick={() => copyToClipboard(communications.doorstopHandling?.quickResponse || '', 'doorstop-copy')}
              className="text-[11px] text-[#003087] dark:text-blue-400 font-bold flex items-center hover:underline pt-2"
            >
              {copyStatus === 'doorstop-copy' ? <CheckCircle size={12} className="mr-1 text-[#00A651]" /> : <Copy size={12} className="mr-1" />}
              <span>{copyStatus === 'doorstop-copy' ? 'Tersalin' : 'Salin Respon Doorstop'}</span>
            </button>
          </div>

          {/* Tips Narasumber */}
          <div className="bg-gray-50/70 dark:bg-gray-900/60 border border-gray-200/80 dark:border-gray-700 rounded-2xl p-5 space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-400">Protokol 3</span>
                <span className="text-xs font-black uppercase px-2 py-0.5 rounded-md bg-purple-100 text-purple-700">Juru Bicara</span>
              </div>
              <h4 className="font-bold text-sm text-gray-900 dark:text-white mt-1">Tips Narasumber</h4>
              <ul className="space-y-2 text-xs text-gray-700 dark:text-gray-300 mt-2">
                {(communications.spokespersonTips || []).map((tip: string, i: number) => (
                  <li key={i} className="flex items-start">
                    <span className="w-4 h-4 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold mr-1.5 shrink-0 mt-0.5">{i+1}</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              onClick={() => copyToClipboard((communications.spokespersonTips || []).join('\n'), 'spokes-tips-copy')}
              className="text-[11px] text-[#003087] dark:text-blue-400 font-bold flex items-center hover:underline pt-2"
            >
              {copyStatus === 'spokes-tips-copy' ? <CheckCircle size={12} className="mr-1 text-[#00A651]" /> : <Copy size={12} className="mr-1" />}
              <span>{copyStatus === 'spokes-tips-copy' ? 'Tersalin' : 'Salin Tips'}</span>
            </button>
          </div>
        </div>

        {/* Roadmap Mitigasi & Talking Points */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
          {/* Interactive Checklist Roadmap */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-bold text-sm text-[#E30613] uppercase tracking-wider flex items-center font-display">
                <AlertTriangle size={16} className="mr-2" />
                Roadmap Mitigasi Taktis (Daftar Tindakan)
              </h4>
              <button
                onClick={() => copyToClipboard(
                  (currentAnalysis?.mitigation || []).map((m: string, i: number) => `${i + 1}. ${m}`).join('\n'),
                  'mitigation-all'
                )}
                className="text-xs text-primary font-bold flex items-center hover:underline"
              >
                {copyStatus === 'mitigation-all' ? <CheckCircle size={13} className="text-[#00A651] mr-1" /> : <Copy size={13} className="mr-1" />}
                <span>{copyStatus === 'mitigation-all' ? 'Tersalin' : 'Salin Roadmap'}</span>
              </button>
            </div>
            <div className="space-y-2.5">
              {(currentAnalysis?.mitigation || []).map((step: string, idx: number) => {
                const isDone = mitigationChecklist[idx];
                return (
                  <div 
                    key={idx} 
                    className={`flex items-start p-3 rounded-2xl border transition-all ${
                      isDone 
                        ? 'bg-green-50/60 dark:bg-green-950/20 border-green-200 dark:border-green-900/40' 
                        : 'bg-red-50/50 dark:bg-red-950/20 border-red-100 dark:border-red-900/40'
                    }`}
                  >
                    <button
                      onClick={() => toggleMitigationStep(idx)}
                      className="mt-0.5 mr-2.5 text-gray-400 hover:text-green-600 transition-colors shrink-0"
                    >
                      {isDone ? <CheckSquare size={18} className="text-[#00A651]" /> : <Square size={18} />}
                    </button>
                    <div className="flex-1">
                      <textarea
                        className={`w-full bg-transparent border-transparent p-0 text-xs leading-relaxed resize-y focus:outline-none ${
                          isDone ? 'line-through text-gray-400 dark:text-gray-500' : 'text-gray-800 dark:text-gray-200'
                        }`}
                        value={step || ''}
                        onChange={(e) => handleArrayFieldChange('mitigation', idx, e.target.value)}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Talking Points Cue Cards */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-bold text-sm text-[#003087] dark:text-blue-300 uppercase tracking-wider flex items-center font-display">
                <MessageSquare size={16} className="mr-2" />
                Talking Points (Pesan Kunci Juru Bicara)
              </h4>
              <button
                onClick={() => copyToClipboard(
                  (currentAnalysis?.talkingPoints || []).map((t: string) => `• ${t}`).join('\n'),
                  'talking-all'
                )}
                className="text-xs text-primary font-bold flex items-center hover:underline"
              >
                {copyStatus === 'talking-all' ? <CheckCircle size={13} className="text-[#00A651] mr-1" /> : <Copy size={13} className="mr-1" />}
                <span>{copyStatus === 'talking-all' ? 'Tersalin' : 'Salin Semua'}</span>
              </button>
            </div>
            <div className="space-y-2.5">
              {(currentAnalysis?.talkingPoints || []).map((tp: string, idx: number) => (
                <div key={idx} className="bg-blue-50/60 dark:bg-gray-900 border border-blue-200/70 dark:border-blue-900/40 p-3.5 rounded-2xl">
                  <span className="text-[10px] font-black uppercase text-[#003087] dark:text-blue-400 block mb-1">
                    Pesan Kunci #{idx + 1}
                  </span>
                  <textarea 
                    className="w-full bg-transparent border-transparent p-0 text-xs text-gray-800 dark:text-gray-100 font-medium leading-relaxed resize-y focus:outline-none min-h-[45px]"
                    value={tp || ''}
                    onChange={(e) => handleArrayFieldChange('talkingPoints', idx, e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MODUL 16: MEDIA SOSIAL PENANGKAL */}
      <section id="modul-16" className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-8 border border-gray-200 dark:border-gray-700 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-700 gap-3">
          <div className="flex items-center space-x-3">
            <span className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-[#003087] dark:text-blue-300 flex items-center justify-center font-black text-sm font-mono">
              16
            </span>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-primary">Modul Riset 16</span>
              <h3 className="text-xl font-black text-gray-900 dark:text-white font-display">
                Media Sosial Penangkal (Multi-Platform Draf)
              </h3>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {(['twitter', 'instagram', 'tiktok'] as const).map(platform => (
              <button
                key={platform}
                onClick={() => setSocialPlatformTab(platform)}
                className={`px-3 py-1 rounded-xl text-xs font-bold capitalize transition-all ${
                  socialPlatformTab === platform
                    ? 'bg-[#003087] text-white shadow-xs'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                }`}
              >
                {platform}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-gray-50/70 dark:bg-gray-900/60 p-5 rounded-2xl border border-gray-200/80 dark:border-gray-700 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold uppercase text-gray-500 font-mono">Platform: {socialPlatformTab}</span>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleRefreshSocialDraft(socialPlatformTab)}
                disabled={refreshingSocial[socialPlatformTab]}
                className="flex items-center space-x-1 text-xs font-bold text-[#003087] dark:text-blue-400 hover:underline"
              >
                <RefreshCw size={12} className={refreshingSocial[socialPlatformTab] ? 'animate-spin' : ''} />
                <span>Regenerasi ({socialPlatformTab})</span>
              </button>
              <button
                onClick={() => copyToClipboard(socialMedia[socialPlatformTab] || '', `copy-${socialPlatformTab}`)}
                className="flex items-center space-x-1 text-xs font-bold text-green-600 hover:underline ml-2"
              >
                <Copy size={12} />
                <span>Salin Post</span>
              </button>
            </div>
          </div>

          <textarea
            className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 text-xs leading-relaxed text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#003087] min-h-[100px]"
            value={socialMedia[socialPlatformTab] || ''}
            onChange={(e) => handleSocialMediaChange(socialPlatformTab, e.target.value)}
          />
        </div>
      </section>

      {/* MODUL 17: WHATSAPP ALERT SYSTEM */}
      <section id="modul-17" className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-8 border border-gray-200 dark:border-gray-700 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-700 gap-3">
          <div className="flex items-center space-x-3">
            <span className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 flex items-center justify-center font-black text-sm font-mono">
              17
            </span>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#00A651]">Modul Riset 17</span>
              <h3 className="text-xl font-black text-gray-900 dark:text-white font-display">
                WhatsApp Alert System (One-Voice Policy Pimpinan)
              </h3>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => copyToClipboard(currentAnalysis?.waAlert || '', 'wa-alert-copy')}
              className="flex items-center space-x-1.5 bg-emerald-50 text-[#00A651] dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 px-3.5 py-1.5 rounded-xl text-xs font-bold"
            >
              {copyStatus === 'wa-alert-copy' ? <CheckCircle size={13} /> : <Copy size={13} />}
              <span>{copyStatus === 'wa-alert-copy' ? 'Tersalin' : 'Salin Pesan'}</span>
            </button>
            <button
              onClick={() => shareToWA(currentAnalysis?.waAlert || '')}
              className="flex items-center space-x-1.5 bg-[#00A651] hover:bg-emerald-700 text-white px-4 py-1.5 rounded-xl text-xs font-bold shadow-sm"
            >
              <Send size={13} />
              <span>Kirim WhatsApp</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-600 dark:text-gray-300 block">
              Editor Naskah Pesan Siap Kirim:
            </label>
            <textarea
              className="w-full bg-gray-50/70 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-700 rounded-2xl p-4 text-xs font-mono leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#003087] min-h-[240px]"
              value={currentAnalysis?.waAlert || ''}
              onChange={(e) => handleFieldChange('waAlert', e.target.value)}
            />
          </div>

          {/* WhatsApp Mockup Preview */}
          <div className="bg-[#EFEAE2] dark:bg-gray-950 p-5 rounded-3xl border border-gray-200 dark:border-gray-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 pb-3 mb-3 border-b border-gray-300 dark:border-gray-800 text-xs font-bold text-gray-700 dark:text-gray-300">
                <Smartphone size={16} className="text-[#00A651]" />
                <span>Pratinjau Layar WhatsApp Pimpinan</span>
              </div>
              <div className="bg-white dark:bg-emerald-950/40 text-gray-900 dark:text-gray-100 p-4 rounded-2xl shadow-sm text-xs leading-relaxed whitespace-pre-line border border-gray-100 dark:border-emerald-800/40">
                {currentAnalysis?.waAlert}
              </div>
            </div>
            <div className="pt-3 text-right">
              <span className="text-[10px] text-gray-500 font-mono">Format Resmi Koordinasi Krisis Nusantara / Indonesia</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
