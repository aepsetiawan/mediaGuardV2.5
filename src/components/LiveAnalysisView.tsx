import React, { useState } from 'react';
import { 
  FileText, Download, Share2, Copy, CheckCircle, 
  Plus, ChevronDown, Check, FolderOpen, Sparkles, Printer, 
  Send, Compass, Layers, Shield, Megaphone, BarChart2, Globe, ArrowRight,
  Activity, Search, CheckCircle2, ShieldCheck, RefreshCw, ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MODULES_20_CONFIG, CLUSTERS } from './modules/modulesData';
import { ClusterIntelligence } from './modules/ClusterIntelligence';
import { ClusterOpinionNetwork } from './modules/ClusterOpinionNetwork';
import { ClusterActionPR } from './modules/ClusterActionPR';
import { ClusterImpactTrust } from './modules/ClusterImpactTrust';
import { EmotionRadialChart } from './EmotionRadialChart';
import { GroundingProgressStep, GROUNDING_STEPS } from '../services/groundingService';

export interface LiveAnalysisViewProps {
  currentAnalysis: any;
  setCurrentAnalysis: (analysis: any) => void;
  history: any[];
  isAnalyzing: boolean;
  analysisProgressStep?: GroundingProgressStep | null;
  isExportingPDF: boolean;
  handleExportPDF: () => Promise<void>;
  handleExportWord: () => Promise<void>;
  copyToClipboard: (text: string, id: string) => void;
  copyStatus: string | null;
  shareToWA: (text: string) => void;
  analysisSubTab: string;
  setAnalysisSubTab: (tab: string) => void;
  handleFieldChange: (field: string, value: any) => void;
  handleArrayFieldChange: (field: string, index: number, value: any) => void;
  handleSocialMediaChange: (platform: string, value: string) => void;
  trendChartRef: React.RefObject<HTMLDivElement | null>;
  emotionChartRef: React.RefObject<HTMLDivElement | null>;
  exportChartAsImage: (ref: React.RefObject<HTMLDivElement | null>, name: string) => Promise<void>;
  handleRefreshCommunications: () => Promise<void>;
  isRefreshingComm: boolean;
  prWordCount: string;
  setPrWordCount: (count: string) => void;
  handleRefreshPressRelease: () => Promise<void>;
  isRefreshingPR: boolean;
  handleRefreshSocialDraft: (platform: 'twitter' | 'instagram' | 'tiktok') => Promise<void>;
  refreshingSocial: { twitter: boolean; instagram: boolean; tiktok: boolean };
  StakeholderNetworkGraph: React.ComponentType;
  renderCrisisBadge: (level: string) => React.ReactNode;
  setIsGuideOpen: (open: boolean) => void;
  handleAnalyze: (textSource: string, sourceTitle: string) => Promise<void>;
  loadSampleAnalysis: () => void;
}

export const LiveAnalysisView: React.FC<LiveAnalysisViewProps> = ({
  currentAnalysis,
  setCurrentAnalysis,
  history,
  isAnalyzing,
  analysisProgressStep,
  isExportingPDF,
  handleExportPDF,
  handleExportWord,
  copyToClipboard,
  copyStatus,
  shareToWA,
  handleFieldChange,
  handleArrayFieldChange,
  handleSocialMediaChange,
  trendChartRef,
  emotionChartRef,
  exportChartAsImage,
  handleRefreshCommunications,
  isRefreshingComm,
  prWordCount,
  setPrWordCount,
  handleRefreshPressRelease,
  isRefreshingPR,
  handleRefreshSocialDraft,
  refreshingSocial,
  StakeholderNetworkGraph,
  renderCrisisBadge,
  handleAnalyze,
  loadSampleAnalysis
}) => {
  // Navigation: Cluster or Single Module
  const [selectedCluster, setSelectedCluster] = useState<string>('all');
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [isEmotionRadialExpanded, setIsEmotionRadialExpanded] = useState<boolean>(true);

  // Modal & Dropdown controls
  const [isReportDropdownOpen, setIsReportDropdownOpen] = useState(false);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [newTopicText, setNewTopicText] = useState('');
  const [newTopicSource, setNewTopicSource] = useState('Input Langsung Humas');

  React.useEffect(() => {
    if (!currentAnalysis && loadSampleAnalysis) {
      loadSampleAnalysis();
    }
  }, [currentAnalysis, loadSampleAnalysis]);

  const handleStartNewAnalysis = async () => {
    if (!newTopicText.trim()) return;
    setIsNewModalOpen(false);
    await handleAnalyze(newTopicText, newTopicSource || 'Input Naskah Humas');
    setNewTopicText('');
  };

  const scrollToModule = (modId: string) => {
    setActiveModuleId(modId);
    const num = modId.replace('m', '');
    const el = document.getElementById(`modul-${num}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentTitle = currentAnalysis?.title || 'Isu Strategis Global / Nasional';
  const currentSentiment = currentAnalysis?.sentiment || { label: 'Netral', score: 50 };

  return (
    <motion.div 
      key="analysis"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="max-w-6xl mx-auto space-y-6"
    >
      {/* 1. TOP NAVIGATOR & REPORT SELECTOR BAR */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 lg:p-5 border border-gray-200 dark:border-gray-700 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Left: Indicator & Report Switcher */}
        <div className="flex items-center space-x-3 flex-wrap gap-y-2">
          <div className="flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/40 text-[#003087] dark:text-blue-300 px-3 py-1.5 rounded-xl border border-blue-200 dark:border-blue-800">
            <Compass size={16} className="text-[#00A651] animate-pulse" />
            <span className="text-xs font-black uppercase tracking-wider font-display">Ruang Kendali 20 Modul PR</span>
          </div>

          {history.length > 0 && (
            <div className="relative">
              <button
                onClick={() => setIsReportDropdownOpen(prev => !prev)}
                className="flex items-center space-x-2 bg-gray-50 hover:bg-gray-100 dark:bg-gray-900 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-2xs"
              >
                <FolderOpen size={14} className="text-[#003087] dark:text-blue-400" />
                <span className="truncate max-w-[190px] sm:max-w-[280px]">
                  {currentAnalysis ? currentAnalysis.title : 'Pilih Laporan'}
                </span>
                <span className="bg-[#003087]/10 dark:bg-blue-900/50 text-[#003087] dark:text-blue-300 text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold">
                  {history.length} Laporan
                </span>
                <ChevronDown size={14} className={`text-gray-400 transition-transform ${isReportDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isReportDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-[340px] sm:w-[460px] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl z-50 p-2 space-y-1 max-h-[360px] overflow-y-auto custom-scrollbar">
                  <div className="p-2 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center text-[10px] font-black uppercase text-gray-400">
                    <span>Daftar Riwayat Laporan ({history.length})</span>
                    <span>Pilih Laporan Aktif</span>
                  </div>
                  {history.map((rep) => {
                    const isSelected = currentAnalysis?.id === rep.id;
                    return (
                      <button
                        key={rep.id}
                        onClick={() => {
                          setCurrentAnalysis(rep);
                          setIsReportDropdownOpen(false);
                        }}
                        className={`w-full text-left p-3 rounded-xl transition-all flex items-start justify-between space-x-3 ${
                          isSelected 
                            ? 'bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700/60' 
                            : 'hover:bg-gray-50 dark:hover:bg-gray-800 border border-transparent'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <p className={`text-xs font-bold truncate ${isSelected ? 'text-[#003087] dark:text-blue-300' : 'text-gray-800 dark:text-gray-200'}`}>
                            {rep.title}
                          </p>
                          <span className="text-[10px] text-gray-400">
                            {new Date(rep.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })} • {rep.crisisLevel}
                          </span>
                        </div>
                        {isSelected && <Check size={16} className="text-[#003087] dark:text-blue-400 shrink-0 mt-1" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={loadSampleAnalysis}
            className="flex items-center space-x-1.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 px-3 py-2 rounded-xl text-xs font-bold transition-all"
          >
            <Sparkles size={14} className="text-amber-500" />
            <span>Muat Kasus Nusantara</span>
          </button>

          <button
            onClick={() => setIsNewModalOpen(true)}
            className="flex items-center space-x-1.5 bg-[#003087] hover:bg-blue-900 text-white px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95"
          >
            <Plus size={15} />
            <span>Analisis Isu Baru</span>
          </button>
        </div>
      </div>

      {/* ACTIVE GOOGLE SEARCH GROUNDING PIPELINE WHEN ANALYZING */}
      {isAnalyzing && (
        <div className="bg-white dark:bg-gray-800 border-2 border-primary/40 rounded-3xl p-6 shadow-lg space-y-4 animate-in fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-2xl bg-primary text-white flex items-center justify-center font-black animate-pulse">
                <Globe size={18} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">
                    Google Search Grounding Sedang Menelusuri Web
                  </h4>
                  <span className="bg-primary/10 text-primary dark:text-blue-300 text-[10px] px-2 py-0.5 rounded font-mono font-bold">
                    gemini-3.8-flash
                  </span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {analysisProgressStep?.detail || 'Menelusuri portal siber & memvalidasi fakta aktual di internet...'}
                </p>
              </div>
            </div>
            <div className="text-xs font-mono font-bold text-primary dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-xl">
              Langkah {analysisProgressStep?.step || 1} dari 5
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 pt-1">
            {GROUNDING_STEPS.map((s) => {
              const currentStepNum = analysisProgressStep?.step || 1;
              const isCompleted = s.step < currentStepNum;
              const isCurrent = s.step === currentStepNum;

              return (
                <div
                  key={s.step}
                  className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                    isCurrent
                      ? 'bg-blue-50/90 dark:bg-blue-950/40 border-primary shadow-xs ring-2 ring-primary/20'
                      : isCompleted
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800'
                      : 'bg-gray-50/60 dark:bg-gray-900/40 border-gray-200 dark:border-gray-700 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono font-black text-gray-400">0{s.step}</span>
                    {isCompleted ? (
                      <CheckCircle2 size={13} className="text-emerald-600 dark:text-emerald-400" />
                    ) : isCurrent ? (
                      <RefreshCw size={13} className="text-primary animate-spin" />
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600" />
                    )}
                  </div>
                  <div className="text-xs font-bold text-gray-900 dark:text-white leading-tight">
                    {s.label}
                  </div>
                  <div className="text-[10px] text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 leading-snug">
                    {s.detail}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {currentAnalysis ? (
        <div id="report-content-container" className="space-y-6">
          {/* 2. EXECUTIVE REPORT HEADER */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-8 shadow-xs border border-gray-200 dark:border-gray-700 relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-2.5 h-full ${
              currentSentiment.label === 'Positif' ? 'bg-[#00A651]' : 
              currentSentiment.label === 'Negatif' ? 'bg-[#E30613]' : 'bg-amber-500'
            }`} />

            <div className="space-y-4">
              <div className="flex items-center space-x-3 flex-wrap gap-y-2">
                <span className="bg-blue-100 dark:bg-blue-900/40 text-[#003087] dark:text-blue-300 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                  Laporan Intelijen Terpadu 20 Modul
                </span>
                {renderCrisisBadge(currentAnalysis.crisisLevel)}
                <span className="text-xs text-gray-400 font-mono">
                  ID: #{String(currentAnalysis.id).slice(-6)}
                </span>
                {/* Google Search Grounding Badge */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
                  <CheckCircle2 size={13} className="text-emerald-600" />
                  <span>Google Search Grounding Terverifikasi</span>
                  <span className="font-mono text-[10px] bg-emerald-100 dark:bg-emerald-900/60 px-1.5 py-0.5 rounded font-bold">gemini-3.8-flash</span>
                </span>
                {currentAnalysis.sources && currentAnalysis.sources.length > 0 && (
                  <button
                    onClick={() => scrollToModule('m13')}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-primary dark:text-blue-300 text-xs font-bold hover:bg-blue-100 transition-colors"
                  >
                    <ExternalLink size={12} />
                    <span>{currentAnalysis.sources.length} Sumber Berita Sahih</span>
                  </button>
                )}
              </div>

              <div>
                <h2 className="text-2xl lg:text-3xl font-extrabold text-gray-900 dark:text-white leading-tight font-display mb-2">
                  {currentTitle}
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 flex items-center">
                  <FileText size={15} className="mr-1.5 text-primary shrink-0" />
                  <span>Sumber Referensi: <strong className="text-gray-700 dark:text-gray-300">{currentAnalysis.sourceTitle}</strong></span>
                </p>
              </div>

              {/* ACTION TOOLBAR: EKSPOR BERKAS & AKSI CEPAT */}
              <div className="pt-4 border-t border-gray-100 dark:border-gray-700 flex flex-col md:flex-row md:items-center justify-between gap-3">
                {/* Kelompok Ekspor Berkas */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-100 dark:bg-gray-700/60 rounded-lg text-gray-500 dark:text-gray-400">
                    <FileText size={12} className="text-gray-500 shrink-0" />
                    <span className="text-[11px] font-black uppercase tracking-wider">Ekspor Berkas:</span>
                  </div>
                  <button 
                    onClick={handleExportPDF} 
                    disabled={isExportingPDF}
                    className="inline-flex items-center space-x-1.5 bg-red-50 hover:bg-red-100 dark:bg-red-950/40 dark:hover:bg-red-900/50 text-[#E30613] dark:text-red-400 border border-red-200/80 dark:border-red-800/80 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-2xs hover:shadow-xs disabled:opacity-50"
                  >
                    <Download size={14} className="shrink-0" />
                    <span>{isExportingPDF ? 'Mengekspor...' : 'Unduh PDF'}</span>
                  </button>
                  <button 
                    onClick={handleExportWord} 
                    className="inline-flex items-center space-x-1.5 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/40 dark:hover:bg-blue-900/50 text-[#003087] dark:text-blue-300 border border-blue-200/80 dark:border-blue-800/80 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-2xs hover:shadow-xs"
                  >
                    <Download size={14} className="shrink-0" />
                    <span>Unduh Word</span>
                  </button>
                  <button 
                    onClick={() => window.print()} 
                    className="inline-flex items-center space-x-1.5 bg-gray-50 hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
                  >
                    <Printer size={14} className="shrink-0" />
                    <span>Cetak</span>
                  </button>
                </div>

                {/* Kelompok Aksi Cepat Humas */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 text-gray-400">
                    <span className="text-[10px] font-black uppercase tracking-wider">Aksi Cepat:</span>
                  </div>
                  <button 
                    onClick={() => shareToWA(currentAnalysis.waAlert || '')} 
                    className="inline-flex items-center space-x-1.5 bg-[#00A651] hover:bg-emerald-700 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-xs active:scale-95"
                  >
                    <Send size={14} className="shrink-0" />
                    <span>Kirim WA Pimpinan</span>
                  </button>
                  <button 
                    onClick={() => copyToClipboard(currentAnalysis.overview || '', 'copy-top-ov')} 
                    className="inline-flex items-center space-x-1.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
                  >
                    {copyStatus === 'copy-top-ov' ? <CheckCircle size={14} className="text-[#00A651] shrink-0" /> : <Copy size={14} className="shrink-0" />}
                    <span>{copyStatus === 'copy-top-ov' ? 'Tersalin' : 'Salin Ringkasan'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 2.5 ELEMEN VISUAL: ANALISIS EMOSI & TREN REAL-TIME DENGAN GRAFIK RADIAL */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-7 border border-gray-200 dark:border-gray-700 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-700 gap-3">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 flex items-center justify-center font-bold">
                  <Activity size={18} className="animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-purple-600 dark:text-purple-400">
                      Modul 06 • Analisis Emosi Publik
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                      Grafik Radial Real-Time
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-gray-900 dark:text-white font-display">
                    Elemen Visual: Tren Emosi Warganet Secara Real-Time
                  </h3>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => scrollToModule('m06')}
                  className="flex items-center space-x-1.5 text-xs font-bold text-[#003087] dark:text-blue-300 hover:underline px-2 py-1"
                >
                  <span>Buka Modul 06 Lengkap</span>
                  <ArrowRight size={13} />
                </button>
                <button
                  onClick={() => setIsEmotionRadialExpanded(prev => !prev)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 transition-all"
                >
                  {isEmotionRadialExpanded ? 'Sembunyikan' : 'Buka Grafik Radial'}
                </button>
              </div>
            </div>

            <AnimatePresence>
              {isEmotionRadialExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <EmotionRadialChart 
                    currentAnalysis={currentAnalysis}
                    compact={false}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 3. DAFTAR MENU 20 MODUL (LENGKAP, TERLIHAT, JELAS, & TIDAK TERSEMBUNYI) */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-5 border border-gray-200 dark:border-gray-700 shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-gray-100 dark:border-gray-700">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-[#003087] dark:text-blue-400 flex items-center">
                  <Layers size={16} className="mr-2" /> DAFTAR 20 MODUL OPERASIONAL FRAMEWORK HYBRID 20
                </span>
                <p className="text-xs text-gray-500 mt-0.5">
                  Klik modul di bawah untuk langsung membuka output data, grafik, dan draf operasional lengkap.
                </p>
              </div>

              {/* TIGA TOMBOL UTAMA HUMAS (Mitigasi, Pembuatan Rilis, dan Radar & Radial Emosi) */}
              <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                <button
                  onClick={() => scrollToModule('m06')}
                  className="flex items-center space-x-1.5 bg-purple-100 hover:bg-purple-200 text-purple-900 dark:bg-purple-900/60 dark:text-purple-200 px-3 py-1.5 rounded-xl text-xs font-black transition-all border border-purple-300 dark:border-purple-700 shadow-2xs"
                >
                  <Activity size={14} />
                  <span>Modul 06: Radial Emosi</span>
                </button>
                <button
                  onClick={() => scrollToModule('m14')}
                  className="flex items-center space-x-1.5 bg-blue-100 hover:bg-blue-200 text-[#003087] dark:bg-blue-900/60 dark:text-blue-200 px-3 py-1.5 rounded-xl text-xs font-black transition-all border border-blue-300 dark:border-blue-700 shadow-2xs"
                >
                  <Megaphone size={14} />
                  <span>Modul 14: Rilis Pers</span>
                </button>
                <button
                  onClick={() => scrollToModule('m15')}
                  className="flex items-center space-x-1.5 bg-green-100 hover:bg-green-200 text-[#00A651] dark:bg-green-900/60 dark:text-green-200 px-3 py-1.5 rounded-xl text-xs font-black transition-all border border-green-300 dark:border-green-700 shadow-2xs"
                >
                  <Shield size={14} />
                  <span>Modul 15: Mitigasi PR</span>
                </button>
              </div>
            </div>

            {/* Klaster Filter Pills */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-1 custom-scrollbar">
              {CLUSTERS.map(c => (
                <button
                  key={c.id}
                  onClick={() => {
                    setSelectedCluster(c.id);
                    setActiveModuleId(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    selectedCluster === c.id
                      ? 'bg-[#003087] text-white shadow-sm'
                      : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            {/* 20-Module Interactive Grid Cards (Every module is clickable and scrolls to its output) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2.5">
              {MODULES_20_CONFIG
                .filter(m => selectedCluster === 'all' || m.cluster === selectedCluster)
                .map(mod => {
                  const isActive = activeModuleId === mod.id;
                  return (
                    <button
                      key={mod.id}
                      onClick={() => scrollToModule(mod.id)}
                      className={`p-3 rounded-2xl border text-left transition-all group flex flex-col justify-between ${
                        mod.isHighPriority 
                          ? 'border-[#003087]/50 bg-blue-50/40 dark:bg-blue-950/20 hover:border-[#003087]'
                          : 'border-gray-200/80 dark:border-gray-700 bg-gray-50/60 dark:bg-gray-900/60 hover:border-gray-300'
                      } ${isActive ? 'ring-2 ring-[#003087] shadow-sm' : ''}`}
                    >
                      <div className="flex items-center justify-between w-full mb-1.5">
                        <span className="text-[11px] font-black font-mono text-[#003087] dark:text-blue-400">
                          {mod.no}
                        </span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                          mod.isHighPriority ? 'bg-[#003087] text-white' : 'bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                        }`}>
                          {mod.badge}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-gray-900 dark:text-white leading-snug line-clamp-1 group-hover:text-primary">
                        {mod.title}
                      </h4>
                      <p className="text-[10px] text-gray-400 line-clamp-1 mt-0.5">
                        {mod.shortDesc}
                      </p>
                    </button>
                  );
                })}
            </div>
          </div>

          {/* 4. REAL DYNAMIC OUTPUT OF ALL 20 MODULES */}
          <div className="space-y-10">
            {/* Cluster 1: Intelijen & Kronologi Kasus (Modul 01 - 04) */}
            {(selectedCluster === 'all' || selectedCluster === 'intel') && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-gray-400 px-2">
                  <Shield size={14} className="text-blue-600" />
                  <span>Bagian I: Intelijen & Kronologi Kasus (Modul 01 - 04)</span>
                </div>
                <ClusterIntelligence 
                  currentAnalysis={currentAnalysis}
                  copyToClipboard={copyToClipboard}
                  copyStatus={copyStatus}
                  handleFieldChange={handleFieldChange}
                  renderCrisisBadge={renderCrisisBadge}
                />
              </div>
            )}

            {/* Cluster 2: Opini, Sentimen & Jaringan Siber (Modul 05 - 13) */}
            {(selectedCluster === 'all' || selectedCluster === 'opinion') && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-gray-400 px-2">
                  <BarChart2 size={14} className="text-indigo-600" />
                  <span>Bagian II: Sentimen, Opini & Jaringan Siber (Modul 05 - 13)</span>
                </div>
                <ClusterOpinionNetwork 
                  currentAnalysis={currentAnalysis}
                  trendChartRef={trendChartRef}
                  emotionChartRef={emotionChartRef}
                  exportChartAsImage={exportChartAsImage}
                  StakeholderNetworkGraph={StakeholderNetworkGraph}
                />
              </div>
            )}

            {/* Cluster 3: Aksi Humas, Rilis & Mitigasi PR (Modul 14 - 17) */}
            {(selectedCluster === 'all' || selectedCluster === 'pr') && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-gray-400 px-2">
                  <Megaphone size={14} className="text-emerald-600" />
                  <span>Bagian III: Aksi Humas, Rilis Pers & Mitigasi PR (Modul 14 - 17)</span>
                </div>
                <ClusterActionPR 
                  currentAnalysis={currentAnalysis}
                  copyToClipboard={copyToClipboard}
                  copyStatus={copyStatus}
                  shareToWA={shareToWA}
                  handleFieldChange={handleFieldChange}
                  handleArrayFieldChange={handleArrayFieldChange}
                  handleSocialMediaChange={handleSocialMediaChange}
                  handleRefreshCommunications={handleRefreshCommunications}
                  isRefreshingComm={isRefreshingComm}
                  prWordCount={prWordCount}
                  setPrWordCount={setPrWordCount}
                  handleRefreshPressRelease={handleRefreshPressRelease}
                  isRefreshingPR={isRefreshingPR}
                  handleRefreshSocialDraft={handleRefreshSocialDraft}
                  refreshingSocial={refreshingSocial}
                />
              </div>
            )}

            {/* Cluster 4: Geospasial, Dokumen & Trust Score (Modul 18 - 20) */}
            {(selectedCluster === 'all' || selectedCluster === 'impact') && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-gray-400 px-2">
                  <Globe size={14} className="text-amber-600" />
                  <span>Bagian IV: Geospasial, Dokumen Ekspor & Trust Index (Modul 18 - 20)</span>
                </div>
                <ClusterImpactTrust 
                  currentAnalysis={currentAnalysis}
                  isExportingPDF={isExportingPDF}
                  handleExportPDF={handleExportPDF}
                  handleExportWord={handleExportWord}
                />
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 p-12 text-center max-w-xl mx-auto space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-900/30 text-[#003087] dark:text-blue-400 flex items-center justify-center mx-auto">
            <Layers size={32} />
          </div>
          <div>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white font-display mb-2">
              Pusat 20 Modul Intelijen & Strategi Humas
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Belum ada laporan aktif. Anda dapat memuat contoh kajian intelijen atau memulai analisis isu baru untuk melihat seluruh output 20 modul.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setIsNewModalOpen(true)}
              className="flex items-center space-x-2 bg-[#003087] hover:bg-blue-900 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all"
            >
              <Plus size={15} />
              <span>Mulai Analisis Isu Baru</span>
            </button>
            <button
              onClick={loadSampleAnalysis}
              className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 px-5 py-2.5 rounded-xl font-bold text-xs transition-all"
            >
              <Sparkles size={15} className="text-amber-500" />
              <span>Muat Contoh Kajian Lengkap</span>
            </button>
          </div>
        </div>
      )}

      {/* MODAL: ANALISIS ISU BARU */}
      <AnimatePresence>
        {isNewModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-gray-900 rounded-3xl p-6 lg:p-8 max-w-xl w-full border border-gray-200 dark:border-gray-800 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center space-x-2">
                  <Compass className="text-[#003087] dark:text-blue-400" size={20} />
                  <h3 className="text-lg font-black text-gray-900 dark:text-white font-display">
                    Analisis Isu Baru (20 Modul Terpadu)
                  </h3>
                </div>
                <button 
                  onClick={() => setIsNewModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block">
                  Ketik atau Tempel Teks Isu / Aspirasi Warga:
                </label>
                <textarea
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-4 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#003087] min-h-[140px]"
                  placeholder="Contoh: Terjadi keluhan warganet mengenai distribusi pupuk subsidi di wilayah Karawang..."
                  value={newTopicText}
                  onChange={(e) => setNewTopicText(e.target.value)}
                />

                <input
                  type="text"
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2 text-xs"
                  placeholder="Label Sumber (Contoh: Laporan Monitoring Media Siber / Humas Terpadu)"
                  value={newTopicSource}
                  onChange={(e) => setNewTopicSource(e.target.value)}
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  onClick={() => setIsNewModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-gray-600 dark:text-gray-400 hover:bg-gray-100"
                >
                  Batal
                </button>
                <button
                  onClick={handleStartNewAnalysis}
                  disabled={!newTopicText.trim()}
                  className="bg-[#003087] hover:bg-blue-900 text-white px-5 py-2 rounded-xl text-xs font-bold disabled:opacity-50"
                >
                  Jalankan Analisis 20 Modul
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
