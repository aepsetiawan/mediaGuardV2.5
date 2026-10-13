import React, { useState } from 'react';
import { 
  Globe, Search, CheckCircle2, ShieldCheck, ExternalLink, 
  ChevronDown, ChevronUp, AlertCircle, Sparkles, Clock, Layers,
  Check, RefreshCw, Info, HelpCircle
} from 'lucide-react';
import { GroundingProgressStep, GroundingSearchResult, GROUNDING_STEPS } from '../services/groundingService';

interface GoogleSearchGroundingBannerProps {
  progressStep: GroundingProgressStep | null;
  searchResult: GroundingSearchResult | null;
  isSearching: boolean;
  onSelectQuery?: (q: string) => void;
}

export const GoogleSearchGroundingBanner: React.FC<GoogleSearchGroundingBannerProps> = ({
  progressStep,
  searchResult,
  isSearching,
  onSelectQuery,
}) => {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  // If neither loading nor results, show quiet ready banner
  if (!isSearching && !progressStep && !searchResult) {
    return (
      <div className="bg-gradient-to-r from-blue-50/80 via-indigo-50/60 to-blue-50/80 dark:from-blue-950/30 dark:via-indigo-950/20 dark:to-blue-950/30 border border-blue-200/70 dark:border-blue-900/40 rounded-2xl p-4 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black shrink-0 shadow-sm shadow-blue-500/20">
            <Globe size={16} />
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-bold text-gray-900 dark:text-white">
              <span>Google Search Grounding Engine</span>
              <span className="bg-blue-100 dark:bg-blue-900/60 text-primary dark:text-blue-300 text-[10px] px-1.5 py-0.2 rounded font-mono font-bold">
                gemini-3.8-flash
              </span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-[11px] mt-0.5">
              Setiap pencarian menelusuri data web aktual di internet dengan verifikasi metadata tautan resmi.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto text-[11px] text-blue-700 dark:text-blue-300 font-bold bg-white dark:bg-gray-800 px-3 py-1.5 rounded-xl border border-blue-100 dark:border-blue-900 shadow-2xs">
          <ShieldCheck size={14} className="text-emerald-500" />
          <span>Anti-Halusinasi & URL Asli</span>
        </div>
      </div>
    );
  }

  // Active Loading State with 5-Step Pipeline
  if (isSearching || progressStep) {
    const currentStepNum = progressStep?.step || 1;

    return (
      <div className="bg-white dark:bg-gray-800 border-2 border-primary/30 dark:border-blue-700/40 rounded-3xl p-5 lg:p-6 shadow-md space-y-4 animate-in fade-in duration-300">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center font-black animate-pulse">
              <Search size={16} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-extrabold text-sm text-gray-900 dark:text-white font-display">
                  Google Search Grounding Sedang Berjalan
                </h4>
                <span className="bg-primary/10 text-primary dark:text-blue-300 text-[10px] px-2 py-0.5 rounded-md font-mono font-bold">
                  gemini-3.8-flash
                </span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {progressStep?.detail || 'Menghubungkan ke Google Search Engine...'}
              </p>
            </div>
          </div>
          <div className="text-xs font-mono font-bold text-primary dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-xl self-start sm:self-auto">
            Langkah {currentStepNum} dari 5
          </div>
        </div>

        {/* 5-Step Pipeline Visualizer */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 pt-1">
          {GROUNDING_STEPS.map((s) => {
            const isCompleted = s.step < currentStepNum;
            const isCurrent = s.step === currentStepNum;

            return (
              <div
                key={s.step}
                className={`p-3 rounded-2xl border transition-all text-left flex flex-col justify-between ${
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
    );
  }

  // Completed Grounding Search Results Banner
  if (searchResult) {
    const verifiedSources = searchResult.groundingChunks || [];
    const searchQueries = searchResult.searchQueries || [];

    return (
      <div className="bg-white dark:bg-gray-800 border border-blue-200 dark:border-blue-900/60 rounded-3xl p-5 lg:p-6 shadow-sm space-y-4">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-black shadow-md shadow-blue-500/20 shrink-0">
              <Globe size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-black text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-lg flex items-center gap-1 font-display">
                  <CheckCircle2 size={12} />
                  <span>Google Search Grounding Terverifikasi</span>
                </span>
                <span className="text-[10px] font-mono bg-blue-50 dark:bg-blue-900/40 text-primary dark:text-blue-300 px-2 py-0.5 rounded-md font-bold">
                  gemini-3.8-flash
                </span>
              </div>
              <h4 className="text-sm font-extrabold text-gray-900 dark:text-white mt-1">
                Kueri Penelusuran: "{searchResult.query}"
              </h4>
            </div>
          </div>

          <div className="flex items-center space-x-2 self-start sm:self-auto">
            <span className="text-xs text-gray-500 dark:text-gray-400 font-mono flex items-center gap-1">
              <Clock size={12} />
              <span>{searchResult.searchedAt || 'Terkini'}</span>
            </span>
            <button
              onClick={() => setIsDetailsOpen(!isDetailsOpen)}
              className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-1.5 transition-colors"
            >
              <span>{isDetailsOpen ? 'Tutup Detail' : 'Lihat Metadata Grounding'}</span>
              {isDetailsOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>
        </div>

        {/* Overview Box */}
        {searchResult.overview && (
          <div className="p-4 bg-blue-50/70 dark:bg-blue-950/30 rounded-2xl border border-blue-100 dark:border-blue-900/40 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-primary dark:text-blue-300">
              <span className="flex items-center gap-1.5">
                <Sparkles size={14} className="text-amber-500" />
                <span>Ringkasan Temuan Web Faktual</span>
              </span>
              <span className="text-[11px] font-mono text-gray-500 dark:text-gray-400">
                {searchResult.articles?.length || 0} Artikel Terverifikasi
              </span>
            </div>
            <p className="text-xs text-gray-700 dark:text-gray-200 leading-relaxed font-medium">
              {searchResult.overview}
            </p>
          </div>
        )}

        {/* Expandable Grounding Metadata & Search Query Inspection */}
        {isDetailsOpen && (
          <div className="pt-2 space-y-4 border-t border-gray-100 dark:border-gray-700 text-xs animate-in fade-in duration-200">
            {/* Executed Web Search Queries */}
            <div className="space-y-2">
              <span className="font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider text-[10px]">
                Kueri Web yang Dijalankan oleh Google Search Grounding:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {searchQueries.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => onSelectQuery?.(q)}
                    className="font-mono text-xs bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2.5 py-1 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-primary transition-colors flex items-center gap-1"
                    title="Klik untuk mencari kueri ini"
                  >
                    <Search size={11} className="text-gray-400" />
                    <span>{q}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Verified Grounding Sources List */}
            {verifiedSources.length > 0 && (
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider text-[10px]">
                    Sumber Rujukan Grounding Asli ({verifiedSources.length}):
                  </span>
                  <span className="text-[10px] text-emerald-600 font-bold">100% URL Terverifikasi Aktif</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-48 overflow-y-auto custom-scrollbar pr-1">
                  {verifiedSources.map((source, idx) => (
                    <a
                      key={idx}
                      href={source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary flex items-start justify-between gap-2 transition-all group"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-gray-900 dark:text-white truncate group-hover:text-primary">
                          {source.title || 'Sumber Web'}
                        </p>
                        <p className="text-[10px] font-mono text-blue-600 dark:text-blue-400 truncate">
                          {source.url}
                        </p>
                      </div>
                      <ExternalLink size={13} className="text-gray-400 group-hover:text-primary shrink-0 mt-0.5" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Evidence & Methodology Note */}
            <div className="p-3 bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40 rounded-xl text-[11px] text-amber-900 dark:text-amber-200 flex items-start gap-2">
              <Info size={14} className="shrink-0 text-amber-600 mt-0.5" />
              <div className="leading-relaxed">
                <strong>Standar Intelijen Evidence-Based:</strong> Data penelusuran ditarik secara real-time dari indeks publik Google Search. Informasi yang disajikan membedakan secara tegas antara <em>fakta terverifikasi</em> dalam laporan resmi/media siber dengan <em>klaim atau opini warganet</em>.
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
};
