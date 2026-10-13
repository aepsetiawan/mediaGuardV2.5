import React, { Component, ErrorInfo, ReactNode } from 'react';
import { RefreshCw, ShieldAlert, Home } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('MediaGuard ErrorBoundary caught an error:', error, errorInfo);
  }

  private handleReset = () => {
    try {
      localStorage.removeItem('mg_activeTab');
      localStorage.removeItem('mg_currentAnalysis');
    } catch {
      // ignore
    }
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-slate-800/90 border border-slate-700 rounded-3xl p-8 shadow-2xl text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-red-500/20 text-red-400 flex items-center justify-center mx-auto">
              <ShieldAlert size={36} />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-black font-display tracking-tight text-white">
                Memulihkan Tampilan Dasbor
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Terjadi kendala sementara pada status tampilan. Klik tombol di bawah untuk menyegarkan dan memulihkan dasbor pemantauan secara otomatis.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={this.handleReset}
                className="bg-[#003087] hover:bg-blue-800 text-white font-bold px-6 py-3 rounded-xl text-xs transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <RefreshCw size={15} />
                <span>Pulihkan & Muat Dasbor</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
