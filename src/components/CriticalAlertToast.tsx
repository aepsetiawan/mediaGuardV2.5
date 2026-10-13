import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AlertTriangle, AlertOctagon, X, ArrowRight, Radio, 
  Volume2, ShieldAlert, Sparkles, ExternalLink, Activity, Flame, Clock
} from 'lucide-react';

export interface CriticalIssueAlert {
  id: string;
  title: string;
  topic?: string;
  source: string;
  platform?: string;
  timestamp: string;
  snippet: string;
  sentimentScore: number;
  negativeRatio: number;
  crisisLevel: 'Kritis';
  reach?: string;
  urgency: 'Segera' | 'Peringatan Darurat' | 'Eskalasi Cepat';
  recommendedAction: string;
  url?: string;
  detectedAt?: Date;
}

interface CriticalAlertToastProps {
  alerts: CriticalIssueAlert[];
  onDismiss: (id: string) => void;
  onNavigateToAnalysis: (alert: CriticalIssueAlert) => void;
  onNavigateToSocial: (alert: CriticalIssueAlert) => void;
  autoCloseDuration?: number; // default 10000 ms
}

export const playCriticalAlertSound = () => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    
    // First high tone
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(880, ctx.currentTime); // A5
    osc1.frequency.exponentialRampToValueAtTime(587.33, ctx.currentTime + 0.18); // D5
    gain1.gain.setValueAtTime(0.18, ctx.currentTime);
    gain1.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.22);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start();
    osc1.stop(ctx.currentTime + 0.22);

    // Second alert tone
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(1046.5, ctx.currentTime + 0.16); // C6
    osc2.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.42); // A4
    gain2.gain.setValueAtTime(0.2, ctx.currentTime + 0.16);
    gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.48);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(ctx.currentTime + 0.16);
    osc2.stop(ctx.currentTime + 0.48);
  } catch (err) {
    // Autoplay restrictions or audio context errors silently handled
  }
};

export const CriticalAlertToast: React.FC<CriticalAlertToastProps> = ({
  alerts,
  onDismiss,
  onNavigateToAnalysis,
  onNavigateToSocial,
  autoCloseDuration = 10000
}) => {
  if (!alerts || alerts.length === 0) return null;

  return (
    <div className="fixed top-5 right-5 z-[9999] flex flex-col gap-3 max-w-md w-[calc(100vw-2.5rem)] sm:w-[440px] pointer-events-none">
      <AnimatePresence>
        {alerts.map((alert) => (
          <SingleCriticalToast
            key={alert.id}
            alert={alert}
            onDismiss={() => onDismiss(alert.id)}
            onNavigateToAnalysis={() => onNavigateToAnalysis(alert)}
            onNavigateToSocial={() => onNavigateToSocial(alert)}
            autoCloseDuration={autoCloseDuration}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

interface SingleCriticalToastProps {
  alert: CriticalIssueAlert;
  onDismiss: () => void;
  onNavigateToAnalysis: () => void;
  onNavigateToSocial: () => void;
  autoCloseDuration: number;
}

const SingleCriticalToast: React.FC<SingleCriticalToastProps> = ({
  alert,
  onDismiss,
  onNavigateToAnalysis,
  onNavigateToSocial,
  autoCloseDuration
}) => {
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (isPaused) return;

    const intervalTime = 100;
    const decrement = (intervalTime / autoCloseDuration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev <= decrement) {
          clearInterval(timer);
          onDismiss();
          return 0;
        }
        return prev - decrement;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isPaused, autoCloseDuration, onDismiss]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -15, scale: 0.95, transition: { duration: 0.2 } }}
      transition={{ type: 'spring', damping: 25, stiffness: 350 }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="pointer-events-auto bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-2 border-red-500/80 rounded-2xl shadow-2xl overflow-hidden relative group"
      role="alert"
    >
      {/* Top flashing indicator stripe */}
      <div className="h-1.5 w-full bg-red-100 dark:bg-red-950/50 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-red-600 via-rose-500 to-amber-500"
          style={{ width: `${progress}%` }}
          transition={{ ease: 'linear' }}
        />
      </div>

      <div className="p-4 sm:p-5 space-y-3">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black tracking-wider uppercase bg-[#E30613] text-white shadow-sm shadow-red-500/30 animate-pulse">
              <Flame size={12} className="shrink-0" />
              STATUS KRITIS TERDETEKSI
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-900/40">
              <Radio size={10} className="animate-pulse text-red-500" />
              {alert.urgency || 'Eskalasi Cepat'}
            </span>
          </div>

          <button
            onClick={onDismiss}
            className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors shrink-0"
            title="Tutup Notifikasi"
          >
            <X size={16} />
          </button>
        </div>

        {/* Title & snippet */}
        <div className="space-y-1.5">
          <h4 className="font-extrabold text-sm sm:text-base text-gray-950 dark:text-white leading-snug line-clamp-2">
            {alert.title}
          </h4>
          <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-2 font-medium">
            {alert.snippet}
          </p>
        </div>

        {/* Metadata stats bar */}
        <div className="bg-red-50/70 dark:bg-red-950/30 rounded-xl p-2.5 border border-red-100 dark:border-red-900/40 flex items-center justify-between text-[11px] font-semibold text-gray-700 dark:text-gray-300">
          <div className="flex items-center gap-1.5 truncate">
            <span className="text-gray-400 dark:text-gray-500">Sumber:</span>
            <span className="font-bold text-gray-900 dark:text-white truncate max-w-[120px]">{alert.source}</span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-red-600 dark:text-red-400 font-extrabold">
              {alert.negativeRatio}% Negatif
            </span>
            <span className="text-gray-400 dark:text-gray-500 text-[10px] flex items-center gap-1">
              <Clock size={11} /> {alert.timestamp}
            </span>
          </div>
        </div>

        {/* Quick action buttons */}
        <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <button
            onClick={onNavigateToAnalysis}
            className="flex-1 bg-[#003087] hover:bg-blue-900 active:scale-95 text-white font-extrabold text-xs px-3.5 py-2.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
          >
            <Activity size={14} />
            <span>Kaji di Ruang Kendali 20 Modul</span>
            <ArrowRight size={13} />
          </button>

          <button
            onClick={onNavigateToSocial}
            className="bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 active:scale-95 text-gray-800 dark:text-gray-200 font-bold text-xs px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 transition-all flex items-center justify-center gap-1"
          >
            <Radio size={13} className="text-red-500" />
            <span>Social Listening</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
