import React from 'react';
import { 
  Radio, Play, Pause, RefreshCw, Volume2, VolumeX, 
  Flame, Zap, Clock, ShieldAlert, CheckCircle, Wifi, Sliders
} from 'lucide-react';

interface LiveMonitoringControlBarProps {
  isPollingActive: boolean;
  onTogglePolling: () => void;
  pollingInterval: number; // in seconds
  onChangeInterval: (seconds: number) => void;
  soundAlertEnabled: boolean;
  onToggleSoundAlert: () => void;
  lastPolledAt: Date | null;
  onTriggerTestCriticalAlert: () => void;
  isPollingLoading: boolean;
  criticalAlertsCount: number;
}

export const LiveMonitoringControlBar: React.FC<LiveMonitoringControlBarProps> = ({
  isPollingActive,
  onTogglePolling,
  pollingInterval,
  onChangeInterval,
  soundAlertEnabled,
  onToggleSoundAlert,
  lastPolledAt,
  onTriggerTestCriticalAlert,
  isPollingLoading,
  criticalAlertsCount
}) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 lg:p-5 border border-gray-200/80 dark:border-gray-700/80 shadow-sm transition-all">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Left Side: Status & Protocol Info */}
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
              isPollingActive 
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400' 
                : 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400'
            }`}>
              {isPollingActive ? (
                <Radio size={20} className="animate-pulse" />
              ) : (
                <Pause size={18} />
              )}
            </div>
            {isPollingActive && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
            )}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider font-mono text-gray-900 dark:text-white">
                {isPollingActive ? 'Engine Monitoring Aktif' : 'Engine Monitoring Dijeda'}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 dark:bg-blue-950/40 text-[#003087] dark:text-blue-300 border border-blue-200 dark:border-blue-900/40">
                <Wifi size={10} className="text-blue-500" />
                WebSocket & Polling ({pollingInterval}s)
              </span>
            </div>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 flex items-center gap-2">
              <span>
                {lastPolledAt 
                  ? `Sinkronisasi terakhir: ${lastPolledAt.toLocaleTimeString('id-ID')}` 
                  : 'Menyiapkan pemindaian berkala...'}
              </span>
              {criticalAlertsCount > 0 && (
                <span className="inline-flex items-center gap-1 font-bold text-red-600 dark:text-red-400">
                  • <Flame size={11} /> {criticalAlertsCount} Isu Kritis
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Right Side: Interactive Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Interval Selector */}
          <div className="flex items-center bg-gray-50 dark:bg-gray-700/50 p-1 rounded-xl border border-gray-200 dark:border-gray-700 text-xs">
            <span className="px-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider hidden sm:inline">
              Interval:
            </span>
            {[
              { val: 30, label: '30s' },
              { val: 60, label: '1m' },
              { val: 120, label: '2m' }
            ].map(item => (
              <button
                key={item.val}
                onClick={() => onChangeInterval(item.val)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  pollingInterval === item.val
                    ? 'bg-white dark:bg-gray-800 text-[#003087] dark:text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Sound Alert Toggle */}
          <button
            onClick={onToggleSoundAlert}
            className={`p-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
              soundAlertEnabled
                ? 'bg-blue-50 dark:bg-blue-950/40 text-[#003087] dark:text-blue-300 border-blue-200 dark:border-blue-900/40'
                : 'bg-gray-50 dark:bg-gray-700/50 text-gray-400 border-gray-200 dark:border-gray-700'
            }`}
            title={soundAlertEnabled ? 'Suara notifikasi aktif' : 'Suara notifikasi dibisukan'}
          >
            {soundAlertEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span className="hidden sm:inline text-[11px] font-semibold">
              {soundAlertEnabled ? 'Suara' : 'Mute'}
            </span>
          </button>

          {/* Pause / Resume Button */}
          <button
            onClick={onTogglePolling}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              isPollingActive
                ? 'bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 hover:bg-amber-200 border border-amber-300 dark:border-amber-800/40'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md'
            }`}
          >
            {isPollingActive ? (
              <>
                <Pause size={14} />
                <span>Jeda Polling</span>
              </>
            ) : (
              <>
                <Play size={14} />
                <span>Lanjutkan Polling</span>
              </>
            )}
          </button>

          {/* Manual Instant Trigger for Testing Critical Issues */}
          <button
            onClick={onTriggerTestCriticalAlert}
            disabled={isPollingLoading}
            className="bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-700 hover:to-rose-800 active:scale-95 text-white text-xs font-black px-3.5 py-2 rounded-xl shadow-md transition-all flex items-center gap-1.5 disabled:opacity-60"
            title="Uji coba mendeteksi isu kritis secara instan dan tampilkan toast"
          >
            {isPollingLoading ? (
              <RefreshCw size={14} className="animate-spin" />
            ) : (
              <Flame size={14} className="text-amber-300 animate-pulse" />
            )}
            <span>Simulasi Isu Kritis</span>
          </button>
        </div>
      </div>
    </div>
  );
};
