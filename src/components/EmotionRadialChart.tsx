import React, { useState, useEffect, useMemo } from 'react';
import { 
  RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer, Tooltip 
} from 'recharts';
import { 
  TrendingUp, TrendingDown, Minus, Radio, 
  RefreshCw, Clock, Download, ShieldCheck, Flame, AlertCircle, Smile, Frown, Sparkles, Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface EmotionRadialChartProps {
  currentAnalysis: any;
  chartRef?: React.RefObject<HTMLDivElement | null>;
  compact?: boolean;
  onExport?: () => void;
}

export interface EmotionItem {
  name: string;
  key: string;
  label: string;
  value: number;
  delta: number;
  fill: string;
  bgFill: string;
  status: 'Rendah' | 'Terkendali' | 'Waspada' | 'Tinggi';
  mentions: string;
  trigger: string;
  recommendation: string;
}

export const EmotionRadialChart: React.FC<EmotionRadialChartProps> = ({
  currentAnalysis,
  chartRef,
  compact = false,
  onExport
}) => {
  const [timeframe, setTimeframe] = useState<'realtime' | '1h' | '6h' | '24h'>('realtime');
  const [isLiveStreaming, setIsLiveStreaming] = useState<boolean>(true);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [livePulseTick, setLivePulseTick] = useState<number>(0);
  const [selectedEmotionKey, setSelectedEmotionKey] = useState<string | null>(null);

  const sentiment = currentAnalysis?.sentiment || {
    score: 64,
    positive: 48,
    neutral: 32,
    negative: 20,
    label: 'Waspada'
  };

  // Base emotion values calculated proportionally from sentiment
  const baseEmotions = useMemo(() => {
    const pos = Number(sentiment.positive) || 45;
    const neu = Number(sentiment.neutral) || 35;
    const neg = Number(sentiment.negative) || 20;

    return {
      harapan: Math.min(95, Math.max(15, Math.round(pos * 1.25))),
      cemas: Math.min(90, Math.max(15, Math.round(neu * 1.15))),
      marah: Math.min(85, Math.max(10, Math.round(neg * 1.35))),
      sarkas: Math.min(80, Math.max(10, Math.round(neg * 1.05 + neu * 0.15))),
      sedih: Math.min(75, Math.max(8, Math.round(neg * 0.75 + neu * 0.1)))
    };
  }, [sentiment]);

  // Real-time jitter and timeframe calculations
  const [jitter, setJitter] = useState({
    harapan: 0,
    cemas: 0,
    marah: 0,
    sarkas: 0,
    sedih: 0
  });

  // Live streaming effect every 4 seconds when active
  useEffect(() => {
    if (!isLiveStreaming) return;

    const interval = setInterval(() => {
      setLivePulseTick(prev => prev + 1);
      setLastUpdate(new Date());

      // Small natural micro-fluctuations (-2 to +2 %)
      setJitter({
        harapan: Math.floor(Math.random() * 5) - 2,
        cemas: Math.floor(Math.random() * 5) - 2,
        marah: Math.floor(Math.random() * 5) - 2,
        sarkas: Math.floor(Math.random() * 5) - 2,
        sedih: Math.floor(Math.random() * 3) - 1
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [isLiveStreaming]);

  // Timeframe multiplier and delta simulation
  const timeframeModifiers = useMemo(() => {
    switch (timeframe) {
      case '1h':
        return { mult: 0.96, deltaH: 2.4, deltaC: -1.2, deltaM: -1.5, deltaSk: 0.8, deltaSd: -0.4 };
      case '6h':
        return { mult: 1.02, deltaH: 5.1, deltaC: -2.8, deltaM: -3.2, deltaSk: 1.4, deltaSd: -1.1 };
      case '24h':
        return { mult: 1.05, deltaH: 8.6, deltaC: -4.5, deltaM: -6.0, deltaSk: -1.8, deltaSd: -2.3 };
      case 'realtime':
      default:
        return { mult: 1.0, deltaH: 3.8, deltaC: -1.9, deltaM: -2.4, deltaSk: 1.1, deltaSd: -0.7 };
    }
  }, [timeframe]);

  // Final processed emotion items
  const emotionItems: EmotionItem[] = useMemo(() => {
    const mod = timeframeModifiers;

    const computeVal = (base: number, jit: number) => {
      return Math.min(100, Math.max(5, Math.round(base * mod.mult + (isLiveStreaming ? jit : 0))));
    };

    const valHarapan = computeVal(baseEmotions.harapan, jitter.harapan);
    const valCemas = computeVal(baseEmotions.cemas, jitter.cemas);
    const valMarah = computeVal(baseEmotions.marah, jitter.marah);
    const valSarkas = computeVal(baseEmotions.sarkas, jitter.sarkas);
    const valSedih = computeVal(baseEmotions.sedih, jitter.sedih);

    const getStatus = (val: number): EmotionItem['status'] => {
      if (val >= 65) return 'Tinggi';
      if (val >= 45) return 'Waspada';
      if (val >= 25) return 'Terkendali';
      return 'Rendah';
    };

    return [
      {
        name: 'Harapan',
        key: 'harapan',
        label: 'Harapan & Optimisme',
        value: valHarapan,
        delta: Number((mod.deltaH + jitter.harapan * 0.4).toFixed(1)),
        fill: '#00A651',
        bgFill: 'rgba(0, 166, 81, 0.12)',
        status: getStatus(valHarapan),
        mentions: `${Math.round(valHarapan * 240 + 1200).toLocaleString('id-ID')} percakapan`,
        trigger: 'Apresiasi respons cepat dinas & transparansi info publik',
        recommendation: 'Perkuat publikasi capaian konkret dan solusi berkala'
      },
      {
        name: 'Cemas',
        key: 'cemas',
        label: 'Kecemasan / Keresahan',
        value: valCemas,
        delta: Number((mod.deltaC + jitter.cemas * 0.3).toFixed(1)),
        fill: '#F59E0B',
        bgFill: 'rgba(245, 158, 11, 0.12)',
        status: getStatus(valCemas),
        mentions: `${Math.round(valCemas * 190 + 800).toLocaleString('id-ID')} percakapan`,
        trigger: 'Kekhawatiran kepastian pasokan & timeline tindak lanjut',
        recommendation: 'Sajikan timeline realisasi yang jelas dan FAQ taktis'
      },
      {
        name: 'Sarkas',
        key: 'sarkas',
        label: 'Sarkasme & Sindiran',
        value: valSarkas,
        delta: Number((mod.deltaSk + jitter.sarkas * 0.2).toFixed(1)),
        fill: '#8B5CF6',
        bgFill: 'rgba(139, 92, 246, 0.12)',
        status: getStatus(valSarkas),
        mentions: `${Math.round(valSarkas * 130 + 450).toLocaleString('id-ID')} percakapan`,
        trigger: 'Meme warganet dan komentar skeptis akun anonim',
        recommendation: 'Hindari respon defensif; gunakan infografis edukatif'
      },
      {
        name: 'Marah',
        key: 'marah',
        label: 'Kemarahan & Kekecewaan',
        value: valMarah,
        delta: Number((mod.deltaM + jitter.marah * 0.5).toFixed(1)),
        fill: '#E30613',
        bgFill: 'rgba(227, 6, 19, 0.12)',
        status: getStatus(valMarah),
        mentions: `${Math.round(valMarah * 160 + 600).toLocaleString('id-ID')} percakapan`,
        trigger: 'Keluhan kendala birokrasi & persepsi ketidakadilan',
        recommendation: 'Klarifikasi doorstop santun & kanal aduan langsung 1x24 jam'
      },
      {
        name: 'Sedih',
        key: 'sedih',
        label: 'Kesedihan & Empati',
        value: valSedih,
        delta: Number((mod.deltaSd + jitter.sedih * 0.2).toFixed(1)),
        fill: '#3B82F6',
        bgFill: 'rgba(59, 130, 246, 0.12)',
        status: getStatus(valSedih),
        mentions: `${Math.round(valSedih * 110 + 320).toLocaleString('id-ID')} percakapan`,
        trigger: 'Simpati terhadap kelompok terdampak & isu sosial',
        recommendation: 'Tunjukkan rasa empati narasumber dan pendampingan lapangan'
      }
    ];
  }, [baseEmotions, jitter, timeframeModifiers, isLiveStreaming]);

  // Data formatted for Recharts RadialBarChart
  // Order matters: inner to outer
  const radialChartData = useMemo(() => {
    return [...emotionItems].reverse();
  }, [emotionItems]);

  // Dominant emotion
  const dominantEmotion = useMemo(() => {
    return [...emotionItems].sort((a, b) => b.value - a.value)[0];
  }, [emotionItems]);

  const handleManualRefresh = () => {
    setLastUpdate(new Date());
    setLivePulseTick(prev => prev + 1);
    setJitter({
      harapan: Math.floor(Math.random() * 6) - 2,
      cemas: Math.floor(Math.random() * 6) - 3,
      marah: Math.floor(Math.random() * 6) - 3,
      sarkas: Math.floor(Math.random() * 4) - 2,
      sedih: Math.floor(Math.random() * 3) - 1
    });
  };

  // Custom Tooltip for Radial Chart
  const CustomRadialTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data: EmotionItem = payload[0].payload;
      return (
        <div className="bg-gray-900/95 dark:bg-gray-950/95 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 text-white shadow-2xl max-w-xs space-y-1.5 z-50">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-bold flex items-center">
              <span className="w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: data.fill }} />
              {data.label}
            </span>
            <span className="font-mono font-black text-sm" style={{ color: data.fill }}>
              {data.value}%
            </span>
          </div>
          <div className="text-[11px] text-gray-300 flex items-center justify-between pt-1 border-t border-white/10">
            <span>Tren Real-time:</span>
            <span className={`font-bold flex items-center ${data.delta >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {data.delta >= 0 ? '+' : ''}{data.delta}%
            </span>
          </div>
          <div className="text-[10px] text-gray-400">
            Estimasi: {data.mentions}
          </div>
          <div className="text-[10px] text-gray-300 italic pt-1 border-t border-white/5">
            "{data.trigger}"
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className={`space-y-6 ${compact ? 'text-xs' : ''}`}>
      {/* HEADER & STREAMING STATUS BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-primary dark:text-blue-400 flex items-center justify-center">
            <Activity size={17} className={isLiveStreaming ? 'animate-pulse' : ''} />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h4 className="font-extrabold text-sm text-gray-900 dark:text-white font-display">
                Sensor Tren Emosi Real-Time (Grafik Radial 5 Dimensi)
              </h4>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping mr-1.5" />
                Live Stream
              </span>
            </div>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 flex items-center gap-2">
              <span>Pembaruan: {lastUpdate.toLocaleTimeString('id-ID')} WIB</span>
              <span>•</span>
              <span>Interval analitik 4s</span>
            </p>
          </div>
        </div>

        {/* CONTROLS: TIMEFRAME & REFRESH */}
        <div className="flex items-center space-x-2 self-start sm:self-auto flex-wrap gap-y-2">
          {/* Timeframe Filter Buttons */}
          <div className="flex items-center bg-gray-100 dark:bg-gray-800 p-0.5 rounded-xl border border-gray-200 dark:border-gray-700 text-[11px] font-bold">
            {(['realtime', '1h', '6h', '24h'] as const).map(tf => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  timeframe === tf
                    ? 'bg-white dark:bg-gray-700 text-primary dark:text-blue-300 shadow-2xs font-extrabold'
                    : 'text-gray-500 hover:text-gray-800 dark:hover:text-gray-200'
                }`}
              >
                {tf === 'realtime' ? 'Live' : tf.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsLiveStreaming(prev => !prev)}
            className={`p-1.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-1 ${
              isLiveStreaming 
                ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 border-emerald-200 dark:border-emerald-800' 
                : 'bg-gray-50 dark:bg-gray-800 text-gray-500 border-gray-200 dark:border-gray-700'
            }`}
            title={isLiveStreaming ? 'Jeda Streaming Real-time' : 'Aktifkan Streaming Real-time'}
          >
            <Radio size={14} className={isLiveStreaming ? 'animate-pulse text-emerald-500' : ''} />
            <span className="hidden sm:inline text-[10px]">{isLiveStreaming ? 'Streaming' : 'Pause'}</span>
          </button>

          <button
            onClick={handleManualRefresh}
            className="p-1.5 rounded-xl bg-gray-50 hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 transition-all"
            title="Refresh Manual"
          >
            <RefreshCw size={14} />
          </button>

          {onExport && (
            <button
              onClick={onExport}
              className="flex items-center space-x-1 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/30 text-primary dark:text-blue-300 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all border border-blue-200 dark:border-blue-800"
              title="Unduh Gambar Grafik"
            >
              <Download size={13} />
              <span className="hidden sm:inline text-[10px]">PNG</span>
            </button>
          )}
        </div>
      </div>

      {/* MAIN RADIAL VISUALIZATION GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* LEFT / CENTER: THE CONCENTRIC RADIAL CHART */}
        <div 
          ref={chartRef} 
          className="lg:col-span-6 relative flex flex-col items-center justify-center bg-gradient-to-br from-gray-50/80 via-white to-blue-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-blue-950/20 rounded-3xl p-4 sm:p-6 border border-gray-200/80 dark:border-gray-800 shadow-sm overflow-hidden min-h-[340px]"
        >
          {/* Subtle background radar circles */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-25">
            <div className="w-64 h-64 rounded-full border border-gray-300 dark:border-gray-700" />
            <div className="w-48 h-48 rounded-full border border-gray-300 dark:border-gray-700 absolute" />
            <div className="w-32 h-32 rounded-full border border-gray-300 dark:border-gray-700 absolute" />
          </div>

          <div className="w-full h-[300px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="24%"
                outerRadius="96%"
                barSize={14}
                data={radialChartData}
                startAngle={90}
                endAngle={-270}
              >
                <PolarAngleAxis
                  type="number"
                  domain={[0, 100]}
                  angleAxisId={0}
                  tick={false}
                />
                <RadialBar
                  background={{ fill: 'rgba(148, 163, 184, 0.12)' }}
                  dataKey="value"
                  cornerRadius={8}
                />
                <Tooltip content={<CustomRadialTooltip />} />
              </RadialBarChart>
            </ResponsiveContainer>

            {/* RADIAL CENTER CORE STATS */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500">
                Dominan
              </span>
              <span 
                className="text-base sm:text-lg font-black font-display leading-tight truncate max-w-[110px]"
                style={{ color: dominantEmotion.fill }}
              >
                {dominantEmotion.name}
              </span>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-xl sm:text-2xl font-black font-mono text-gray-900 dark:text-white leading-none">
                  {dominantEmotion.value}%
                </span>
                <span className={`text-[10px] font-bold ${dominantEmotion.delta >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                  {dominantEmotion.delta >= 0 ? '▲' : '▼'}
                </span>
              </div>
              <span className="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-wider">
                Skor Real-Time
              </span>
            </div>
          </div>

          {/* Bottom legend with color dots */}
          <div className="flex items-center justify-center flex-wrap gap-x-4 gap-y-1.5 mt-2 pt-3 border-t border-gray-100 dark:border-gray-800 w-full text-[11px] font-bold">
            {emotionItems.map(item => (
              <button
                key={item.key}
                onClick={() => setSelectedEmotionKey(prev => prev === item.key ? null : item.key)}
                className={`flex items-center space-x-1.5 px-2 py-1 rounded-lg transition-all ${
                  selectedEmotionKey === item.key 
                    ? 'bg-gray-200 dark:bg-gray-700 ring-2 ring-primary/40' 
                    : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.fill }} />
                <span className="text-gray-700 dark:text-gray-300">{item.name}</span>
                <span className="font-mono text-gray-900 dark:text-white font-extrabold">{item.value}%</span>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT: REAL-TIME EMOTION METRIC CARDS & DIAGNOSTIC */}
        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-center justify-between pb-1">
            <span className="text-xs font-black uppercase tracking-wider text-gray-400">
              Rincian 5 Indikator Emosi Digital:
            </span>
            <span className="text-[10px] text-gray-400 font-mono">
              Total Deteksi: 100% Normalized
            </span>
          </div>

          <div className="space-y-2.5">
            {emotionItems.map(item => {
              const isSelected = selectedEmotionKey === item.key;
              return (
                <div
                  key={item.key}
                  onClick={() => setSelectedEmotionKey(prev => prev === item.key ? null : item.key)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-primary ring-2 ring-primary/30 bg-blue-50/30 dark:bg-blue-950/20'
                      : 'border-gray-200/80 dark:border-gray-700/80 bg-white dark:bg-gray-800/80 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center space-x-2.5 min-w-0">
                      <div 
                        className="w-3.5 h-3.5 rounded-md shrink-0 flex items-center justify-center"
                        style={{ backgroundColor: item.fill }}
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-xs text-gray-900 dark:text-white truncate">
                            {item.label}
                          </span>
                          <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-md ${
                            item.status === 'Tinggi' 
                              ? 'bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-400' 
                              : item.status === 'Waspada'
                              ? 'bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400'
                              : 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400'
                          }`}>
                            {item.status}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-500 dark:text-gray-400 truncate mt-0.5">
                          {item.trigger}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 shrink-0">
                      {/* Trend Delta Pill */}
                      <div className={`flex items-center space-x-1 text-[11px] font-mono font-bold px-2 py-0.5 rounded-lg ${
                        item.delta >= 0 
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400' 
                          : 'bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400'
                      }`}>
                        {item.delta >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                        <span>{item.delta >= 0 ? `+${item.delta}%` : `${item.delta}%`}</span>
                      </div>

                      {/* Percentage Value */}
                      <span className="font-mono font-black text-sm text-gray-900 dark:text-white min-w-[38px] text-right">
                        {item.value}%
                      </span>
                    </div>
                  </div>

                  {/* Horizontal mini-progress bar */}
                  <div className="mt-2.5 h-1.5 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-700" 
                      style={{ 
                        width: `${item.value}%`, 
                        backgroundColor: item.fill 
                      }} 
                    />
                  </div>

                  {/* Expandable Actionable Recommendation */}
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-2.5 pt-2.5 border-t border-gray-100 dark:border-gray-700 text-[11px] space-y-1 text-gray-600 dark:text-gray-300"
                    >
                      <div className="flex items-center text-primary dark:text-blue-400 font-bold text-[10px] uppercase tracking-wider">
                        <Sparkles size={12} className="mr-1" /> Rekomendasi Aksi Komunikasi:
                      </div>
                      <p className="leading-relaxed italic">
                        "{item.recommendation}"
                      </p>
                      <div className="text-[10px] text-gray-400 pt-0.5">
                        Estimasi Volume: <strong>{item.mentions}</strong>
                      </div>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* STRATEGIC SUMMARY BANNER */}
      <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200/60 dark:border-blue-900/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2.5">
          <div className="w-7 h-7 rounded-lg bg-primary text-white flex items-center justify-center shrink-0">
            <ShieldCheck size={15} />
          </div>
          <div>
            <span className="font-extrabold text-gray-900 dark:text-white">
              Sintesis Intelijen Emosi:
            </span>
            <span className="text-gray-600 dark:text-gray-300 ml-1.5 leading-relaxed">
              Emosi dominan saat ini adalah <strong style={{ color: dominantEmotion.fill }}>{dominantEmotion.label} ({dominantEmotion.value}%)</strong> dengan tren fluktuasi {dominantEmotion.delta >= 0 ? 'positif/menguat' : 'mereda'}. Respon komunikasi terpadu disarankan mempertahankan transparansi data aktual.
            </span>
          </div>
        </div>
        <div className="font-mono text-[10px] text-gray-500 shrink-0 self-end sm:self-auto bg-white dark:bg-gray-800 px-2.5 py-1 rounded-lg border border-gray-200 dark:border-gray-700">
          Status: {dominantEmotion.value >= 60 ? '🟢 Terkendali' : '🟡 Dinamis'}
        </div>
      </div>
    </div>
  );
};
