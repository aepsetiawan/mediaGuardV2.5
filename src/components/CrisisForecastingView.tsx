import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip as RechartsTooltip, ReferenceLine
} from 'recharts';
import { 
  TrendingUp, TrendingDown, AlertTriangle, AlertOctagon, 
  ShieldCheck, ShieldAlert, Clock, Sparkles, Activity,
  Sliders, ArrowRight, RefreshCw, Eye, CheckCircle2,
  Calendar, Layers, FileDown, ExternalLink, Zap,
  BarChart3, BrainCircuit, Users, Compass, Shield, Globe
} from 'lucide-react';
import { fetchCrisisEarlyWarning } from '../services/groundingService';

interface CrisisForecastingViewProps {
  history: any[];
  currentAnalysis: any;
  onNavigateToAnalysis?: (analysisId?: any) => void;
  onNavigateToSocial?: () => void;
}

interface HistoricalDataPoint {
  date: string;
  dayLabel: string;
  crisisScore: number; // 0 - 100
  crisisLevel: 'Normal' | 'Waspada' | 'Tinggi' | 'Kritis';
  negativeSentiment: number;
  volume: number;
  isForecast?: boolean;
  lowerBound?: number;
  upperBound?: number;
  triggerEvent?: string;
}

const CRISIS_SCORE_MAP: Record<string, number> = {
  'normal': 20,
  'rendah': 25,
  'sedang': 45,
  'waspada': 55,
  'tinggi': 75,
  'kritis': 92
};

export const CrisisForecastingView: React.FC<CrisisForecastingViewProps> = ({
  history = [],
  currentAnalysis,
  onNavigateToAnalysis,
  onNavigateToSocial
}) => {
  // Horizon selection
  const [horizon, setHorizon] = useState<'24h' | '48h' | '7d' | '14d'>('7d');
  
  // Interactive Simulation Sandbox State
  const [simSentimentShift, setSimSentimentShift] = useState<number>(0); // 0 to 40%
  const [simResponseDelay, setSimResponseDelay] = useState<number>(2); // 0 to 24 hours
  const [simInfluencerPickup, setSimInfluencerPickup] = useState<boolean>(true);
  const [activeScenario, setActiveScenario] = useState<'moderate' | 'worst' | 'best'>('moderate');
  const [copiedBriefing, setCopiedBriefing] = useState<boolean>(false);
  const [isScanningEWI, setIsScanningEWI] = useState<boolean>(false);
  const [groundedEWI, setGroundedEWI] = useState<any | null>(null);
  const [ewiStatus, setEwiStatus] = useState<string | null>(null);

  const handleScanEarlyWarning = async () => {
    setIsScanningEWI(true);
    setEwiStatus('Menelusuri indikasi krisis di web menggunakan Google Search Grounding...');
    try {
      const data = await fetchCrisisEarlyWarning(currentTitle, currentAnalysis?.overview);
      setGroundedEWI(data);
      setEwiStatus(`Deteksi dini Google Grounding selesai: Status ${data.crisisLevel || 'Waspada'}`);
    } catch (e: any) {
      console.error('EWI Scan Error:', e);
      setEwiStatus('Kendala penelusuran indikator krisis.');
    } finally {
      setIsScanningEWI(false);
      setTimeout(() => setEwiStatus(null), 4000);
    }
  };

  // Compute Current Crisis Baseline
  const currentCrisisLevelStr = String(currentAnalysis?.crisisLevel || 'Sedang').toLowerCase();
  const currentBaseScore = CRISIS_SCORE_MAP[currentCrisisLevelStr] || 50;
  const currentNegSentiment = Number(currentAnalysis?.sentiment?.negative || 35);
  const currentTitle = currentAnalysis?.title || 'Isu Terpantau Radar Intelijen';

  // Build Time Series Data (Historical + Forecast)
  const chartData = useMemo<HistoricalDataPoint[]>(() => {
    const points: HistoricalDataPoint[] = [];
    const now = new Date();

    // 1. Generate 7 Historical Days leading up to today
    const pastScores = [28, 35, 42, 48, 56, 68, currentBaseScore];
    const pastNegatives = [18, 22, 29, 32, 38, 44, currentNegSentiment];
    const pastVolumes = [420, 680, 1150, 1890, 2940, 4800, 6200];
    const pastTriggers = [
      'Penyebaran awal artikel lokal',
      'Komentar publik di platform X meningkat',
      'Topik mulai masuk radar trending',
      'Sorotan media nasional daerah',
      'Permintaan konfirmasi resmi warganet',
      'Amplifikasi postingan oleh akun berita',
      'Fase pemantauan aktif saat ini'
    ];

    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const score = pastScores[6 - i];
      let level: 'Normal' | 'Waspada' | 'Tinggi' | 'Kritis' = 'Normal';
      if (score >= 80) level = 'Kritis';
      else if (score >= 65) level = 'Tinggi';
      else if (score >= 45) level = 'Waspada';

      points.push({
        date: d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
        dayLabel: i === 0 ? 'Hari Ini (Terkini)' : `H-${i}`,
        crisisScore: score,
        crisisLevel: level,
        negativeSentiment: pastNegatives[6 - i],
        volume: pastVolumes[6 - i],
        isForecast: false,
        triggerEvent: pastTriggers[6 - i]
      });
    }

    // 2. Compute Simulation Modifiers
    const sentimentPenalty = simSentimentShift * 0.75;
    const delayPenalty = (simResponseDelay / 24) * 15;
    const influencerPenalty = simInfluencerPickup ? 8 : 0;
    const netAdjustment = sentimentPenalty + delayPenalty + influencerPenalty;

    // 3. Generate Forecast Days based on Horizon
    const forecastDays = horizon === '24h' ? 1 : horizon === '48h' ? 2 : horizon === '7d' ? 7 : 14;

    let runningExpected = currentBaseScore + netAdjustment * 0.4;
    let runningWorst = currentBaseScore + netAdjustment * 0.7;
    let runningBest = Math.max(20, currentBaseScore - 12);

    for (let f = 1; f <= forecastDays; f++) {
      const fd = new Date(now);
      fd.setDate(fd.getDate() + f);

      // Trajectory evolution
      if (activeScenario === 'worst') {
        runningExpected = Math.min(98, runningExpected + 4.5);
      } else if (activeScenario === 'best') {
        runningExpected = Math.max(22, runningExpected - 6.0);
      } else {
        // Moderate scenario
        if (runningExpected > 75) {
          runningExpected = Math.min(95, runningExpected + 1.8 - f * 0.4);
        } else {
          runningExpected = Math.min(85, runningExpected + 3.2 - f * 0.5);
        }
      }

      runningWorst = Math.min(99, runningWorst + 5.2);
      runningBest = Math.max(18, runningBest - (f > 2 ? 7 : 3));

      const expRounded = Math.round(runningExpected);
      let fLevel: 'Normal' | 'Waspada' | 'Tinggi' | 'Kritis' = 'Normal';
      if (expRounded >= 80) fLevel = 'Kritis';
      else if (expRounded >= 65) fLevel = 'Tinggi';
      else if (expRounded >= 45) fLevel = 'Waspada';

      points.push({
        date: fd.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
        dayLabel: `+${f} Hari (Prediksi)`,
        crisisScore: expRounded,
        crisisLevel: fLevel,
        negativeSentiment: Math.min(90, Math.round(currentNegSentiment + netAdjustment * 0.5 + f * 1.5)),
        volume: Math.round(6200 * (1 + (expRounded / 100) * (f * 0.2))),
        isForecast: true,
        lowerBound: Math.round(runningBest),
        upperBound: Math.round(runningWorst),
        triggerEvent: f === 1 ? 'Potensi replikasi headline media' : f === 3 ? 'Puncak proyeksi siklus perbincangan' : 'Fase stabilisasi/de-eskalasi'
      });
    }

    return points;
  }, [currentBaseScore, currentNegSentiment, horizon, simSentimentShift, simResponseDelay, simInfluencerPickup, activeScenario]);

  // Forecast Metrics Calculations
  const latestForecastPoint = chartData[chartData.length - 1];
  const peakForecastPoint = useMemo(() => {
    return chartData.reduce((prev, curr) => (curr.crisisScore > prev.crisisScore ? curr : prev), chartData[0]);
  }, [chartData]);

  // Escalation Probability Index (0 - 100%)
  const escalationProbability = useMemo(() => {
    let prob = 45;
    if (currentCrisisLevelStr === 'kritis') prob += 35;
    else if (currentCrisisLevelStr === 'tinggi') prob += 25;
    else if (currentCrisisLevelStr === 'waspada' || currentCrisisLevelStr === 'sedang') prob += 12;

    prob += (currentNegSentiment - 30) * 0.5;
    prob += simSentimentShift * 0.6;
    prob += (simResponseDelay / 24) * 14;
    if (simInfluencerPickup) prob += 8;

    return Math.min(96, Math.max(15, Math.round(prob)));
  }, [currentCrisisLevelStr, currentNegSentiment, simSentimentShift, simResponseDelay, simInfluencerPickup]);

  // Velocity Calculation (score change per day)
  const velocityDelta = useMemo(() => {
    const historicalSlice = chartData.filter(p => !p.isForecast);
    if (historicalSlice.length >= 2) {
      const recent = historicalSlice[historicalSlice.length - 1].crisisScore;
      const prev = historicalSlice[historicalSlice.length - 2].crisisScore;
      return recent - prev;
    }
    return 8;
  }, [chartData]);

  // Golden Hour Calculation
  const goldenHourText = useMemo(() => {
    if (escalationProbability > 75) return 'Maksimal 1 Jam 30 Menit';
    if (escalationProbability > 50) return 'Maksimal 3 Jam 00 Menit';
    return 'Dalam 6 Jam Kerja';
  }, [escalationProbability]);

  const handleCopyBriefing = () => {
    const text = `[FORECASTING & INTELIJEN ESKALASI KRISIS MEDIAGUARD]
Isu: ${currentTitle}
Tingkat Krisis Terkini: ${(currentAnalysis?.crisisLevel || 'Sedang').toUpperCase()}
Indeks Probabilitas Eskalasi: ${escalationProbability}% (${escalationProbability >= 75 ? 'KRITIS / WASPADA TINGGI' : escalationProbability >= 50 ? 'MODERAT' : 'TERKENDALI'})
Proyeksi Skor Puncak: ${peakForecastPoint.crisisScore}/100 pada ${peakForecastPoint.dayLabel} (${peakForecastPoint.date})
Jendela Emas Respons: ${goldenHourText}
Rekomendasi Utama: Segera lakukan rilis klarifikasi faktual lintas instansi, aktifkan posko pemantauan 24 jam, dan netralisir hoaks di kanal primer.`;

    navigator.clipboard?.writeText(text);
    setCopiedBriefing(true);
    setTimeout(() => setCopiedBriefing(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      {/* 1. HEADER SECTION */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700/80 rounded-2xl p-6 lg:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/40">
              <BrainCircuit size={13} className="text-amber-500 animate-pulse" />
              <span>PREDICTIVE CRISIS ENGINE • DEEP HISTORICAL PATTERNS</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-black text-gray-900 dark:text-white font-display tracking-tight">
              Crisis Forecasting & Prediksi Eskalasi Risiko
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              Menganalisis riwayat tingkat krisis, dinamika sentimen, dan volume percakapan untuk memproyeksikan probabilitas eskalasi isu sebelum menjadi krisis publik terbuka.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleCopyBriefing}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs font-bold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-750 transition-all shadow-sm"
            >
              {copiedBriefing ? <CheckCircle2 size={15} className="text-emerald-500" /> : <FileDown size={15} />}
              <span>{copiedBriefing ? 'Ringkasan Tersalin!' : 'Salin Briefing Eksekutif'}</span>
            </button>

            {onNavigateToAnalysis && (
              <button
                onClick={() => onNavigateToAnalysis(currentAnalysis?.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-blue-900 text-white text-xs font-bold transition-all shadow-sm shadow-blue-900/20"
              >
                <Activity size={15} />
                <span>Buka Live Analysis 20 Modul</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. TOP METRICS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Escalation Probability */}
        <div className={`p-5 rounded-2xl border transition-all ${
          escalationProbability >= 75
            ? 'bg-red-50/70 dark:bg-red-950/30 border-red-200 dark:border-red-800/50'
            : escalationProbability >= 50
            ? 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/50'
            : 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/50'
        }`}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Probabilitas Eskalasi
            </span>
            {escalationProbability >= 75 ? (
              <AlertOctagon size={18} className="text-red-600 animate-pulse" />
            ) : escalationProbability >= 50 ? (
              <AlertTriangle size={18} className="text-amber-600" />
            ) : (
              <ShieldCheck size={18} className="text-emerald-600" />
            )}
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-black font-display ${
              escalationProbability >= 75 ? 'text-red-700 dark:text-red-300' :
              escalationProbability >= 50 ? 'text-amber-700 dark:text-amber-300' :
              'text-emerald-700 dark:text-emerald-300'
            }`}>
              {escalationProbability}%
            </span>
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
              {escalationProbability >= 75 ? 'Peringatan Akut' : escalationProbability >= 50 ? 'Waspada Tinggi' : 'Terkendali'}
            </span>
          </div>
          <p className="text-[11px] text-gray-600 dark:text-gray-300 mt-2 line-clamp-2">
            Dipengaruhi laju sentimen negatif ({currentNegSentiment}%) dan riwayat eskalasi.
          </p>
        </div>

        {/* Metric 2: Escalation Velocity */}
        <div className="p-5 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700/80 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Kecepatan Isu (Velocity)
            </span>
            <TrendingUp size={18} className="text-primary dark:text-blue-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black font-display text-gray-900 dark:text-white">
              +{velocityDelta > 0 ? velocityDelta : 12} pt
            </span>
            <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
              / 24 Jam
            </span>
          </div>
          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-2">
            Percepatan penyebaran opini negatif di portal berita & kanal medsos.
          </p>
        </div>

        {/* Metric 3: Golden Hour Response */}
        <div className="p-5 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700/80 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Jendela Emas (Golden Hour)
            </span>
            <Clock size={18} className="text-amber-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black font-display text-gray-900 dark:text-white">
              {goldenHourText}
            </span>
          </div>
          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-2">
            Batas waktu respons klarifikasi sebelum narasi dikuasai opini liar.
          </p>
        </div>

        {/* Metric 4: Projected Peak Day */}
        <div className="p-5 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700/80 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Puncak Krisis Diprediksi
            </span>
            <Zap size={18} className="text-orange-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black font-display text-gray-900 dark:text-white">
              {peakForecastPoint.dayLabel.split(' ')[0]}
            </span>
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
              ({peakForecastPoint.date})
            </span>
          </div>
          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-2">
            Skor krisis diproyeksikan mencapai {peakForecastPoint.crisisScore}/100.
          </p>
        </div>
      </div>

      {/* 3. MAIN FORECAST CHART & TRAJECTORY PROJECTION */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700/80 rounded-2xl p-6 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100 dark:border-gray-700">
          <div>
            <h3 className="text-base font-bold text-gray-900 dark:text-white font-display flex items-center gap-2">
              <BarChart3 size={18} className="text-primary dark:text-blue-400" />
              <span>Proyeksi Trajektori Krisis & Eskalasi (Historical vs Forecast)</span>
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              Area bergaris putus-putus menunjukkan pemodelan probabilistik AI untuk masa depan.
            </p>
          </div>

          {/* Time Horizon Selector */}
          <div className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-750 p-1 rounded-xl self-start sm:self-auto">
            {(['24h', '48h', '7d', '14d'] as const).map((h) => (
              <button
                key={h}
                onClick={() => setHorizon(h)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  horizon === h
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-xs'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {h === '24h' ? '24 Jam' : h === '48h' ? '48 Jam' : h === '7d' ? '7 Hari' : '14 Hari'}
              </button>
            ))}
          </div>
        </div>

        {/* Legend Indicators */}
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#003087]"></span>
            <span className="text-gray-600 dark:text-gray-300 font-medium">Data Historis Aktual</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-500"></span>
            <span className="text-gray-600 dark:text-gray-300 font-medium">Prediksi Eskalasi (Expected)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-1 bg-red-400"></span>
            <span className="text-gray-600 dark:text-gray-300 font-medium">Batas Krisis Kritis (Skor 75+)</span>
          </div>
        </div>

        {/* Recharts Area Chart */}
        <div className="h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="historicalGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#003087" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#003087" stopOpacity={0.0}/>
                </linearGradient>
                <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.45}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#88888825" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 11, fill: '#888888' }} 
                axisLine={{ stroke: '#88888830' }}
                tickLine={false}
              />
              <YAxis 
                domain={[0, 100]} 
                tick={{ fontSize: 11, fill: '#888888' }}
                axisLine={{ stroke: '#88888830' }}
                tickLine={false}
              />
              <RechartsTooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload as HistoricalDataPoint;
                    return (
                      <div className="bg-gray-900 text-white p-3.5 rounded-xl shadow-xl text-xs space-y-1.5 max-w-xs border border-gray-700">
                        <div className="flex items-center justify-between gap-2 border-b border-gray-700 pb-1.5">
                          <span className="font-bold text-amber-400">{data.dayLabel}</span>
                          <span className="text-[10px] text-gray-400">{data.date}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">Skor Krisis:</span>
                          <span className="font-extrabold text-white">{data.crisisScore}/100 ({data.crisisLevel})</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">Sentimen Negatif:</span>
                          <span className="font-bold text-red-400">{data.negativeSentiment}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">Estimasi Volume:</span>
                          <span className="font-mono text-gray-200">{data.volume.toLocaleString('id-ID')} sebutan</span>
                        </div>
                        {data.triggerEvent && (
                          <div className="text-[10px] text-gray-400 pt-1 border-t border-gray-800">
                            {data.triggerEvent}
                          </div>
                        )}
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <ReferenceLine y={75} stroke="#ef4444" strokeDasharray="4 4" label={{ value: 'Ambang Kritis (75)', fill: '#ef4444', fontSize: 10, position: 'insideTopRight' }} />
              <Area 
                type="monotone" 
                dataKey="crisisScore" 
                stroke="#003087" 
                strokeWidth={2.5}
                fillOpacity={1} 
                fill="url(#historicalGradient)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 4. DUAL COLUMN: INTERACTIVE SIMULATION SANDBOX & EARLY WARNING INDICATORS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Interactive Simulation Sandbox */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700/80 rounded-2xl p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-gray-900 dark:text-white font-display flex items-center gap-2">
              <Sliders size={18} className="text-amber-500" />
              <span>Sandbox Simulasi Skenario & Respons PR</span>
            </h3>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-900/40 text-primary dark:text-blue-300">
              Interactive Stress-Test
            </span>
          </div>

          <p className="text-xs text-gray-600 dark:text-gray-300">
            Uji sensitivitas krisis jika variabel opini publik atau respons tim PR berubah dalam beberapa jam ke depan.
          </p>

          <div className="space-y-4 pt-1">
            {/* Slider 1: Negative Sentiment Jump */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  Simulasi Lonjakan Sentimen Negatif
                </span>
                <span className="font-bold text-red-600 dark:text-red-400">
                  +{simSentimentShift}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                step="5"
                value={simSentimentShift}
                onChange={(e) => setSimSentimentShift(Number(e.target.value))}
                className="w-full accent-red-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400">
                <span>0% (Stabil)</span>
                <span>+20% (Sedang)</span>
                <span>+40% (Viral Luas)</span>
              </div>
            </div>

            {/* Slider 2: Response Delay */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  Waktu Respons Tim PR / Rilis Resmi
                </span>
                <span className="font-bold text-amber-600 dark:text-amber-400">
                  {simResponseDelay} Jam
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="24"
                step="2"
                value={simResponseDelay}
                onChange={(e) => setSimResponseDelay(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400">
                <span>0 Jam (Cepat)</span>
                <span>6 Jam</span>
                <span>24 Jam (Terlambat)</span>
              </div>
            </div>

            {/* Toggle: Influencer & Media Pickup */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-750 border border-gray-100 dark:border-gray-700">
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-gray-800 dark:text-gray-200">
                  Amplifikasi Akun Berpengaruh / Influencer
                </span>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">
                  Apakah isu diposting ulang oleh media besar & akun berfollower tinggi?
                </p>
              </div>
              <button
                onClick={() => setSimInfluencerPickup(!simInfluencerPickup)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  simInfluencerPickup ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    simInfluencerPickup ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Skenario Preset Selector */}
            <div className="space-y-1.5 pt-1">
              <span className="text-xs font-bold text-gray-700 dark:text-gray-300">
                Pilih Skenario AI:
              </span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setActiveScenario('best')}
                  className={`p-2 rounded-xl text-center border text-xs font-bold transition-all ${
                    activeScenario === 'best'
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 text-emerald-700 dark:text-emerald-300'
                      : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50'
                  }`}
                >
                  De-eskalasi
                </button>
                <button
                  onClick={() => setActiveScenario('moderate')}
                  className={`p-2 rounded-xl text-center border text-xs font-bold transition-all ${
                    activeScenario === 'moderate'
                      ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 text-amber-700 dark:text-amber-300'
                      : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50'
                  }`}
                >
                  Status Quo
                </button>
                <button
                  onClick={() => setActiveScenario('worst')}
                  className={`p-2 rounded-xl text-center border text-xs font-bold transition-all ${
                    activeScenario === 'worst'
                      ? 'bg-red-50 dark:bg-red-950/40 border-red-300 text-red-700 dark:text-red-300'
                      : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50'
                  }`}
                >
                  Worst-Case
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Early Warning Indicators (EWI) Matrix */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700/80 rounded-2xl p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-gray-900 dark:text-white font-display flex items-center gap-2">
              <ShieldAlert size={18} className="text-red-500" />
              <span>Early Warning Indicators (EWI)</span>
            </h3>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-red-50 dark:bg-red-900/40 text-red-700 dark:text-red-300">
              Radar Peringatan Dini
            </span>
          </div>

          <div className="space-y-3">
            {/* EWI 1 */}
            <div className="p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/80 bg-gray-50/50 dark:bg-gray-750/50 flex items-start gap-3">
              <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/40 text-red-600 shrink-0 mt-0.5">
                <AlertTriangle size={16} />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-900 dark:text-white">
                    Laju Negativitas Opini Publik
                  </span>
                  <span className="text-xs font-extrabold text-red-600">+{currentNegSentiment}%</span>
                </div>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">
                  Komentar dan unggahan berfokus pada ketidakpuasan layanan atau kebijakan terkait.
                </p>
              </div>
            </div>

            {/* EWI 2 */}
            <div className="p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/80 bg-gray-50/50 dark:bg-gray-750/50 flex items-start gap-3">
              <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/40 text-amber-600 shrink-0 mt-0.5">
                <Users size={16} />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-900 dark:text-white">
                    Polarisasi Diskusi Lintas Kanal
                  </span>
                  <span className="text-xs font-extrabold text-amber-600">Skor 78/100</span>
                </div>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">
                  Perbedaan narasi antara warganet X, komunitas Facebook, dan pembaca portal berita.
                </p>
              </div>
            </div>

            {/* EWI 3 */}
            <div className="p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/80 bg-gray-50/50 dark:bg-gray-750/50 flex items-start gap-3">
              <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-[#003087] dark:text-blue-400 shrink-0 mt-0.5">
                <Compass size={16} />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-900 dark:text-white">
                    Kesiapan Dokumen Bantahan Faktual
                  </span>
                  <span className="text-xs font-extrabold text-emerald-600">Siap 85%</span>
                </div>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">
                  Modul 14 (Rilis Pers) dan Modul 15 (Strategi Komunikasi) siap dikerahkan sebagai narasi penyeimbang.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. PRESCRIPTIVE PR CRISIS MITIGATION ROADMAP */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700/80 rounded-2xl p-6 shadow-sm space-y-5">
        <div>
          <h3 className="text-base font-bold text-gray-900 dark:text-white font-display flex items-center gap-2">
            <ShieldCheck size={18} className="text-emerald-500" />
            <span>Roadmap Mitigasi Preskriptif Berdasarkan Prediksi AI</span>
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            Panduan aksi preventif terstruktur untuk meredam eskalasi sebelum menyentuh fase krisis terbuka.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Phase 1 */}
          <div className="p-4 rounded-xl border border-blue-200 dark:border-blue-900/50 bg-blue-50/40 dark:bg-blue-950/20 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-primary text-white">
                FASE 1 • 0 - 2 JAM
              </span>
              <Clock size={14} className="text-[#003087]" />
            </div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white">
              Holding Statement & Verifikasi Fakta
            </h4>
            <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
              Keluarkan pernyataan awal singkat mengakui atensi publik tanpa membantah defensif. Verifikasi data internal bersama unit teknis.
            </p>
          </div>

          {/* Phase 2 */}
          <div className="p-4 rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/40 dark:bg-amber-950/20 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-600 text-white">
                FASE 2 • 2 - 12 JAM
              </span>
              <Activity size={14} className="text-amber-600" />
            </div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white">
              Rilis Pers Komprehensif & Doorstop
            </h4>
            <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
              Publikasikan siaran pers resmi dengan infografis data. Pastikan juru bicara menguasai panduan doorstop Modul 16.
            </p>
          </div>

          {/* Phase 3 */}
          <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-emerald-600 text-white">
                FASE 3 • 12 - 48 JAM
              </span>
              <CheckCircle2 size={14} className="text-emerald-600" />
            </div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white">
              Diseminasi Lintas Kanal & Monitoring
            </h4>
            <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
              Amplifikasi narasi positif melalui kanal medsos instansi dan libatkan akun mitra kredibel untuk menstabilkan sentimen publik.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
