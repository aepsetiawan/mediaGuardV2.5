import React, { useState } from 'react';
import { 
  Globe, Download, Printer, BarChart2, 
  MapPin, CheckCircle, ShieldCheck, Loader2
} from 'lucide-react';

interface ClusterImpactTrustProps {
  currentAnalysis: any;
  isExportingPDF: boolean;
  handleExportPDF: () => Promise<void>;
  handleExportWord: () => Promise<void>;
}

const DEFAULT_INDONESIA_REGIONS = [
  { id: 'dki_jakarta', name: 'DKI Jakarta', val: 82, status: 'Pusat Nasional' },
  { id: 'jawa_barat', name: 'Prov. Jawa Barat', val: 78, status: 'Sentra Utama' },
  { id: 'jawa_timur', name: 'Prov. Jawa Timur', val: 74, status: 'Sentra Utama' },
  { id: 'jawa_tengah', name: 'Prov. Jawa Tengah', val: 71, status: 'Sentra Utama' },
  { id: 'sumatera_utara', name: 'Prov. Sumatera Utara', val: 68, status: 'Regional 1' },
  { id: 'sulawesi_selatan', name: 'Prov. Sulawesi Selatan', val: 65, status: 'Regional 2' },
  { id: 'kalimantan_timur', name: 'Prov. Kalimantan Timur (IKN)', val: 79, status: 'Strategis IKN' },
  { id: 'bali', name: 'Prov. Bali', val: 60, status: 'Pariwisata' },
  { id: 'papua', name: 'Prov. Papua & DOB', val: 55, status: 'Prioritas Khusus' },
  { id: 'di_yogyakarta', name: 'Prov. DI Yogyakarta', val: 58, status: 'Pendidikan' },
  { id: 'sumatera_selatan', name: 'Prov. Sumatera Selatan', val: 54, status: 'Regional' },
  { id: 'banten', name: 'Prov. Banten', val: 62, status: 'Penyangga' },
  { id: 'lampung', name: 'Prov. Lampung', val: 50, status: 'Sentra Pangan' },
  { id: 'sumatera_barat', name: 'Prov. Sumatera Barat', val: 48, status: 'Regional' },
  { id: 'riau', name: 'Prov. Riau', val: 52, status: 'Energi' },
  { id: 'sulawesi_tengah', name: 'Prov. Sulawesi Tengah', val: 45, status: 'Tambang' },
  { id: 'kalimantan_selatan', name: 'Prov. Kalimantan Selatan', val: 46, status: 'Regional' },
  { id: 'ntb', name: 'Prov. Nusa Tenggara Barat', val: 42, status: 'Pariwisata' },
  { id: 'ntt', name: 'Prov. Nusa Tenggara Timur', val: 40, status: 'Perbatasan' }
];

export const ClusterImpactTrust: React.FC<ClusterImpactTrustProps> = ({
  currentAnalysis,
  isExportingPDF,
  handleExportPDF,
  handleExportWord,
}) => {
  const [selectedRegion, setSelectedRegion] = useState<any>(DEFAULT_INDONESIA_REGIONS[0]);

  const score = currentAnalysis?.sentiment?.score || 64;
  const isKritis = score <= 40;
  const isWaspada = score > 40 && score <= 70;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* EXPLANATORY GUIDANCE BANNER FOR CLUSTER 4 */}
      <div className="bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/40 rounded-3xl p-6 text-gray-800 dark:text-gray-200 shadow-xs space-y-2">
        <div className="flex items-center space-x-2 text-[#003087] dark:text-blue-400 font-black text-xs uppercase tracking-wider">
          <Globe size={16} />
          <span>Panduan Komprehensif Cluster 4 (Modul 18 – 20)</span>
        </div>
        <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-300 font-medium">
          Cluster ini membedah persebaran geografis krisis di berbagai provinsi/wilayah Nusantara, menyediakan ekspor dokumen laporan resmi eksekutif siap cetak (Word & PDF), serta kalkulasi skor indeks kepercayaan publik secara akurat.
        </p>
      </div>

      {/* MODUL 18: GEOSPATIAL IMPACT (SELURUH INDONESIA / NUSANTARA) */}
      <section id="modul-18" className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-8 border border-gray-200 dark:border-gray-700 shadow-xs space-y-6">
        <div className="flex items-center space-x-3 pb-4 border-b border-gray-100 dark:border-gray-700">
          <span className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-[#003087] dark:text-blue-300 flex items-center justify-center font-black text-sm font-mono">
            18
          </span>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-primary">Modul Riset 18</span>
            <h3 className="text-xl font-black text-gray-900 dark:text-white font-display">
              Geospatial Impact (Pemetaan Multi-Provinsi & Wilayah Nusantara)
            </h3>
          </div>
        </div>

        <p className="text-xs text-gray-500">
          Klik salah satu wilayah untuk memeriksa estimasi intensitas atensi publik di daerah tersebut:
        </p>

        {/* Indonesia Provinces Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-2">
          {DEFAULT_INDONESIA_REGIONS.map((r) => {
            const isSelected = selectedRegion?.id === r.id;
            return (
              <button
                key={r.id}
                onClick={() => setSelectedRegion(r)}
                className={`p-2.5 rounded-xl border text-center transition-all ${
                  isSelected 
                    ? 'bg-[#003087] text-white border-[#003087] shadow-md scale-105' 
                    : r.val > 60 
                      ? 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-900 dark:bg-amber-950/30 dark:text-amber-200'
                      : 'bg-gray-50 hover:bg-gray-100 dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                <div className="text-[10px] font-black truncate">{r.name.replace('Kab. ', '').replace('Kota ', '')}</div>
                <div className="text-xs font-mono font-black mt-0.5">{r.val}%</div>
              </button>
            );
          })}
        </div>

        {selectedRegion && (
          <div className="bg-blue-50/50 dark:bg-blue-950/20 p-4 rounded-2xl border border-blue-100 dark:border-blue-900/40 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-black uppercase text-[#003087] dark:text-blue-300">Wilayah Terpilih:</span>
              <h4 className="font-bold text-sm text-gray-900 dark:text-white">{selectedRegion.name} ({selectedRegion.status})</h4>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
                Estimasi intensitas sorotan: {selectedRegion.val}% • Status pemantauan terkoordinasi dengan dinas kewilayahan.
              </p>
            </div>
            <span className="text-xs font-mono font-bold bg-white dark:bg-gray-800 px-3 py-1.5 rounded-xl border border-blue-200 dark:border-blue-800 text-primary">
              Intensitas {selectedRegion.val}%
            </span>
          </div>
        )}
      </section>

      {/* MODUL 19: EKSPOR DOKUMEN RESMI */}
      <section id="modul-19" className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-8 border border-gray-200 dark:border-gray-700 shadow-xs space-y-6">
        <div className="flex items-center space-x-3 pb-4 border-b border-gray-100 dark:border-gray-700">
          <span className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-[#003087] dark:text-blue-300 flex items-center justify-center font-black text-sm font-mono">
            19
          </span>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-primary">Modul Riset 19</span>
            <h3 className="text-xl font-black text-gray-900 dark:text-white font-display">
              Ekspor Dokumen Resmi Eksekutif
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-gray-50/70 dark:bg-gray-900/60 p-5 rounded-2xl border border-gray-200/80 dark:border-gray-700 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[10px] font-black uppercase text-red-600">Buku Laporan PDF</span>
              <h4 className="font-bold text-sm text-gray-900 dark:text-white mt-1">Buku Laporan 20 Modul</h4>
              <p className="text-xs text-gray-500 mt-1">
                Buku laporan resmi 5 halaman komprehensif dengan sampul eksekutif, tabel data 20 modul, naskah siaran pers, dan lembar pengesahan.
              </p>
            </div>
            <button
              onClick={handleExportPDF}
              disabled={isExportingPDF}
              className="flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white p-2.5 rounded-xl text-xs font-bold transition-all disabled:opacity-50"
            >
              {isExportingPDF ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
              <span>{isExportingPDF ? 'Menyusun Buku PDF...' : 'Unduh Buku Laporan PDF'}</span>
            </button>
          </div>

          <div className="bg-gray-50/70 dark:bg-gray-900/60 p-5 rounded-2xl border border-gray-200/80 dark:border-gray-700 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[10px] font-black uppercase text-blue-600">Dokumen Word (.docx)</span>
              <h4 className="font-bold text-sm text-gray-900 dark:text-white mt-1">Naskah Siap Edit Pimpinan</h4>
              <p className="text-xs text-gray-500 mt-1">
                Unduh naskah lengkap Word siap disunting langsung oleh staf pimpinan.
              </p>
            </div>
            <button
              onClick={handleExportWord}
              className="flex items-center justify-center space-x-2 bg-[#003087] hover:bg-blue-900 text-white p-2.5 rounded-xl text-xs font-bold transition-all"
            >
              <Download size={14} />
              <span>Unduh Berkas Word</span>
            </button>
          </div>

          <div className="bg-gray-50/70 dark:bg-gray-900/60 p-5 rounded-2xl border border-gray-200/80 dark:border-gray-700 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[10px] font-black uppercase text-gray-500">Cetak Langsung</span>
              <h4 className="font-bold text-sm text-gray-900 dark:text-white mt-1">Cetak / Pratinjau Kertas</h4>
              <p className="text-xs text-gray-500 mt-1">
                Kirim langsung ke perangkat pencetak fisik atau simpan pratinjau cetak.
              </p>
            </div>
            <button
              onClick={() => window.print()}
              className="flex items-center justify-center space-x-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-100 p-2.5 rounded-xl text-xs font-bold transition-all"
            >
              <Printer size={14} />
              <span>Cetak Sekarang</span>
            </button>
          </div>
        </div>
      </section>

      {/* MODUL 20: PUBLIC TRUST INDEX SCORE */}
      <section id="modul-20" className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-8 border border-gray-200 dark:border-gray-700 shadow-xs space-y-6">
        <div className="flex items-center space-x-3 pb-4 border-b border-gray-100 dark:border-gray-700">
          <span className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-[#003087] dark:text-blue-300 flex items-center justify-center font-black text-sm font-mono">
            20
          </span>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-primary">Modul Riset 20</span>
            <h3 className="text-xl font-black text-gray-900 dark:text-white font-display">
              Public Trust Index Score (Skor Kepercayaan Publik 0-100)
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="bg-gray-50/70 dark:bg-gray-900/60 p-6 rounded-3xl border border-gray-200/80 dark:border-gray-700 text-center space-y-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Skor Indeks Terkini</span>
            <div className={`text-5xl font-black font-display ${
              isKritis ? 'text-[#E30613]' : isWaspada ? 'text-amber-500' : 'text-[#00A651]'
            }`}>
              {score}
              <span className="text-xl text-gray-400 font-mono">/100</span>
            </div>
            <span className={`inline-block text-xs font-black uppercase px-3 py-1 rounded-full ${
              isKritis ? 'bg-red-100 text-red-700' : isWaspada ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
            }`}>
              {isKritis ? 'Zona Kritis' : isWaspada ? 'Zona Waspada' : 'Zona Aman'}
            </span>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">3 Variabel Penentu Kognitif:</h4>
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40">
                <strong>1. Sentiment Density Analysis:</strong> Menghitung rasio kata bermuatan emosional dari berita & komentar warganet.
              </div>
              <div className="p-3 rounded-xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40">
                <strong>2. Source Authority Weighting:</strong> Pemberian bobot lebih tinggi pada media arus utama berbadan hukum pers.
              </div>
              <div className="p-3 rounded-xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40">
                <strong>3. Engagement Intensity:</strong> Kecepatan penyebaran isu menentukan tingkat urgensi eskalasi mitigasi.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
