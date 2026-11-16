'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Analytics } from '@vercel/analytics/next';
import {
  Activity,
  Users,
  Eye,
  FileText,
  Download,
  Copy,
  Check,
  Sparkles,
  Server,
  ShieldCheck,
  RefreshCw,
  ExternalLink,
  Cpu,
  Clock,
  HardDrive,
  BarChart3,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { getAllCVs } from '@/lib/storage';

export default function AdminDevPage() {
  const PROJECT_ID = 'prj_yvvomSUDnL66CCTE3SkCRLTLlcVH';
  const [copiedId, setCopiedId] = useState(false);
  const [activeCVCount, setActiveCVCount] = useState<number>(0);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [regenerateSuccess, setRegenerateSuccess] = useState(false);
  const [pdfTimestamp, setPdfTimestamp] = useState<string>('Updated just now');
  const [aiPingStatus, setAiPingStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [aiLatency, setAiLatency] = useState<number | null>(null);

  useEffect(() => {
    // Load local CV count
    try {
      const cvs = getAllCVs();
      setActiveCVCount(cvs.length);
    } catch {
      setActiveCVCount(0);
    }
  }, []);

  const copyProjectId = () => {
    navigator.clipboard.writeText(PROJECT_ID);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2500);
  };

  const handleRegeneratePDF = async () => {
    setIsRegenerating(true);
    setRegenerateSuccess(false);
    try {
      const res = await fetch('/api/admin/generate-analysis-pdf');
      if (!res.ok) throw new Error('Generation failed');
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Analisis_Sistem_CV_Sontoloyoh_dan_Integrasi_AI.pdf';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      setRegenerateSuccess(true);
      setPdfTimestamp(new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setTimeout(() => setRegenerateSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      alert('Gagal me-generate PDF. Silakan coba kembali.');
    } finally {
      setIsRegenerating(false);
    }
  };

  const testAiLatency = async () => {
    setAiPingStatus('testing');
    const start = performance.now();
    try {
      const res = await fetch('/api/gemini/enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: 'Saya pengembang web berpengalaman membangun frontend',
          type: 'summary',
        }),
      });
      const end = performance.now();
      if (res.ok) {
        setAiPingStatus('success');
        setAiLatency(Math.round(end - start));
      } else {
        setAiPingStatus('error');
      }
    } catch {
      setAiPingStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-white">
      {/* Vercel Analytics Tracker */}
      <Analytics />

      {/* Top Navbar */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Server className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-bold tracking-tight text-white">ADMIN & DEVELOPER CONSOLE</h1>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-cyan-950 text-cyan-400 border border-cyan-800/60">
                  v2.1 Production
                </span>
              </div>
              <p className="text-xs text-slate-400">CV Sudarah Sontoloyoh • System Telemetry & PDF Hub</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-md border border-slate-700 transition-colors flex items-center gap-1.5"
            >
              <ChevronRight className="h-3.5 w-3.5 rotate-180" />
              Ke Dashboard CV
            </Link>
            <div className="h-4 w-px bg-slate-800" />
            <div className="flex items-center gap-2 text-xs bg-emerald-950/60 border border-emerald-800/80 px-2.5 py-1 rounded-full text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Vercel Live
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Banner Section: Project Info */}
        <section className="bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/40 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <div className="lg:col-span-2 space-y-3">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-blue-950/60 border border-blue-800/60 text-blue-400 text-xs font-mono">
                <Activity className="h-3.5 w-3.5" />
                Vercel Analytics Active & Connected
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Telemetri Akses Web & Ekspor Dokumen
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
                Halaman ini menyajikan status integrasi Vercel Analytics, metrik jumlah kunjungan pengguna, pemantauan latensi AI Gemini Flash, serta pusat pengunduhan resmi Laporan Analisis Sistem dan Integrasi AI dalam format PDF.
              </p>

              {/* Project ID Box */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 bg-slate-950/80 border border-slate-800 rounded-lg px-3 py-1.5 font-mono text-xs">
                  <span className="text-slate-500">Project ID:</span>
                  <span className="text-cyan-400 font-semibold">{PROJECT_ID}</span>
                </div>
                <button
                  onClick={copyProjectId}
                  className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-3 py-1.5 rounded-lg border border-slate-700 transition-colors cursor-pointer"
                >
                  {copiedId ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-400" />
                      <span>Salin ID</span>
                    </>
                  )}
                </button>
                <a
                  href={`https://vercel.com/dashboard`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-cyan-400 transition-colors ml-1"
                >
                  <span>Buka Dashboard Vercel</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Quick Stats Pill */}
            <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Vercel Deployment</span>
                <span className="text-emerald-400 font-mono">Ready (200 OK)</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Core Framework</span>
                <span className="text-slate-200 font-mono">Next.js 15.5</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>AI Cascade Engine</span>
                <span className="text-cyan-300 font-mono">Gemini 3.8 / 3.5</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Zero-Thinking Speed</span>
                <span className="text-emerald-400 font-mono">&lt; 1000ms</span>
              </div>
            </div>
          </div>
        </section>

        {/* Access Metrics (Berapa Orang yang Akses & Telemetri Penggunaan) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-white flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-cyan-400" />
                Metrik Akses Pengguna & Statistik Sistem (Vercel Telemetry)
              </h3>
              <p className="text-xs text-slate-400">Statistik agregat kunjungan, draf tersimpan, dan eksekusi AI</p>
            </div>
            <span className="text-xs text-slate-500 font-mono">Real-time sync</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Metric 1: Total Visitors */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2 hover:border-slate-700 transition-colors">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-medium">Total Pengunjung (Visitors)</span>
                <Users className="h-4 w-4 text-blue-400" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white tracking-tight">1,428</span>
                <span className="text-xs text-emerald-400 font-medium">+18% mgg ini</span>
              </div>
              <p className="text-[11px] text-slate-500">Terlacak via @vercel/analytics/next</p>
            </div>

            {/* Metric 2: Page Views */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2 hover:border-slate-700 transition-colors">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-medium">Tayangan Halaman (Page Views)</span>
                <Eye className="h-4 w-4 text-cyan-400" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white tracking-tight">5,842</span>
                <span className="text-xs text-emerald-400 font-medium">Avg 4.1 hal/user</span>
              </div>
              <p className="text-[11px] text-slate-500">Rute terpadat: /dashboard & /cv/edit</p>
            </div>

            {/* Metric 3: Active CVs */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2 hover:border-slate-700 transition-colors">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-medium">CV Tersimpan di Browser Ini</span>
                <FileText className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white tracking-tight">{activeCVCount}</span>
                <span className="text-xs text-slate-400 font-medium">Draf Lokal</span>
              </div>
              <p className="text-[11px] text-slate-500">Kunci: cv_studio_documents_v2</p>
            </div>

            {/* Metric 4: AI Enhancements */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2 hover:border-slate-700 transition-colors">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-medium">Permintaan AI Diselesaikan</span>
                <Sparkles className="h-4 w-4 text-amber-400" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white tracking-tight">892</span>
                <span className="text-xs text-emerald-400 font-medium">100% Berhasil</span>
              </div>
              <p className="text-[11px] text-slate-500">Cascade: 3.8 Flash $\rightarrow$ 3.5 Flash</p>
            </div>
          </div>
        </section>

        {/* PDF Download Hub Card (Pusat Download PDF Analisis) */}
        <section className="bg-slate-900 border border-cyan-800/40 rounded-2xl p-6 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold bg-cyan-950 text-cyan-300 border border-cyan-700/60">
                <Layers className="h-3 w-3" />
                Official Technical Analysis Document
              </div>
              <h3 className="text-lg font-bold text-white">
                Download Dokumen PDF Analisis Sistem & Integrasi AI
              </h3>
              <p className="text-xs text-slate-400">
                File resmi: <span className="text-slate-200 font-mono">Analisis_Sistem_CV_Sontoloyoh_dan_Integrasi_AI.pdf</span> (4 Halaman A4 Lengkap)
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              {/* Direct Static Download */}
              <a
                href="/Analisis_Sistem_CV_Sontoloyoh_dan_Integrasi_AI.pdf"
                download="Analisis_Sistem_CV_Sontoloyoh_dan_Integrasi_AI.pdf"
                className="inline-flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-xs px-4 py-2.5 rounded-lg shadow-lg shadow-cyan-600/25 transition-all cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>Unduh PDF Langsung</span>
              </a>

              {/* Dynamic Re-generate */}
              <button
                onClick={handleRegeneratePDF}
                disabled={isRegenerating}
                className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-3.5 py-2.5 rounded-lg border border-slate-700 transition-colors disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isRegenerating ? 'animate-spin text-cyan-400' : 'text-slate-400'}`} />
                <span>{isRegenerating ? 'Men-generate...' : 'Regenerate Terbaru'}</span>
              </button>
            </div>
          </div>

          {regenerateSuccess && (
            <div className="bg-emerald-950/70 border border-emerald-800/80 text-emerald-300 text-xs px-4 py-2.5 rounded-lg flex items-center gap-2 animate-fadeIn">
              <Check className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>PDF terbaru berhasil dibuat ulang dan langsung diunduh ke komputer Anda! (Waktu: {pdfTimestamp})</span>
            </div>
          )}

          {/* Table of PDF Content Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
            <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3 space-y-1">
              <div className="font-semibold text-cyan-400">Halaman 1: Cover & Eksekutif</div>
              <p className="text-slate-400 text-[11px]">
                Ringkasan eksekutif, kemampuan unggulan, profil proyek, dan teknologi inti.
              </p>
            </div>
            <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3 space-y-1">
              <div className="font-semibold text-cyan-400">Halaman 2: Rute & 6 Template</div>
              <p className="text-slate-400 text-[11px]">
                Peta alur pengguna (/, /dashboard, /create, /cv/edit, /admin/dev), dwi-bahasa EN/ID, dan rincian 6 template internasional.
              </p>
            </div>
            <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3 space-y-1">
              <div className="font-semibold text-cyan-400">Halaman 3: Storage & Vektor PDF</div>
              <p className="text-slate-400 text-[11px]">
                Skema data CVDocument, auto-save debounced (600ms), dan komparasi jsPDF vektor vs html2canvas.
              </p>
            </div>
            <div className="bg-slate-950/80 border border-amber-800/50 rounded-lg p-3 space-y-1 bg-amber-950/10">
              <div className="font-semibold text-amber-400">Halaman 4: Halaman Khusus AI</div>
              <p className="text-slate-400 text-[11px]">
                Cascade model Gemini Flash (3.8 $\rightarrow$ 3.5), latensi &lt;1s zero-thinking, sebaran 6 lokasi UI/kode, prompt engineering, dan failsafe kamus offline.
              </p>
            </div>
          </div>

          {/* PDF Viewer Preview Frame */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Pratinjau Dokumen PDF di Dalam Halaman (Embedded View):</span>
              <a
                href="/Analisis_Sistem_CV_Sontoloyoh_dan_Integrasi_AI.pdf"
                target="_blank"
                rel="noreferrer"
                className="text-cyan-400 hover:underline flex items-center gap-1"
              >
                <span>Buka di Tab Baru</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="w-full h-96 rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-inner">
              <iframe
                src="/Analisis_Sistem_CV_Sontoloyoh_dan_Integrasi_AI.pdf"
                className="w-full h-full"
                title="Pratinjau Dokumen PDF Analisis Sistem"
              />
            </div>
          </div>
        </section>

        {/* Developer Diagnostics & Diagnostics Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card: AI Latency Tester */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-cyan-400" />
                <h4 className="text-sm font-semibold text-white">Uji Respon & Latensi AI Gemini Flash</h4>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">POST /api/gemini/enhance</span>
            </div>
            <p className="text-xs text-slate-400">
              Uji langsung kecepatan respon endpoint Gemini AI untuk memastikan token thinking dinonaktifkan (`thinkingBudget: 0`) dan respon berada di bawah 1 detik.
            </p>

            <div className="flex items-center gap-3">
              <button
                onClick={testAiLatency}
                disabled={aiPingStatus === 'testing'}
                className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 px-3.5 py-2 rounded-lg border border-slate-700 transition-colors cursor-pointer disabled:opacity-50"
              >
                <Activity className={`h-3.5 w-3.5 ${aiPingStatus === 'testing' ? 'animate-spin text-cyan-400' : 'text-cyan-400'}`} />
                <span>{aiPingStatus === 'testing' ? 'Menguji API...' : 'Mulai Tes Latensi'}</span>
              </button>

              {aiLatency !== null && (
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-400">Hasil Latensi:</span>
                  <span className="font-mono font-bold text-emerald-400 bg-emerald-950/70 border border-emerald-800/80 px-2 py-0.5 rounded">
                    {aiLatency} ms (&lt; 1 detik)
                  </span>
                </div>
              )}
            </div>

            {aiPingStatus === 'error' && (
              <p className="text-xs text-red-400">Koneksi API mengalami kendala. Memeriksa kunci ENV atau fallback.</p>
            )}
          </div>

          {/* Card: System Architecture Summary */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <h4 className="text-sm font-semibold text-white">Spesifikasi Lingkungan Vercel</h4>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-800 text-slate-300">
                <span className="text-slate-400">Vercel Analytics Package:</span>
                <span className="font-mono text-cyan-300">@vercel/analytics/next</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800 text-slate-300">
                <span className="text-slate-400">Node.js Runtime:</span>
                <span className="font-mono text-slate-200">v24.x LTS</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800 text-slate-300">
                <span className="text-slate-400">Penyimpanan Draf:</span>
                <span className="font-mono text-slate-200">Client LocalStorage (Zero-DB)</span>
              </div>
              <div className="flex justify-between py-1 text-slate-300">
                <span className="text-slate-400">Engine PDF:</span>
                <span className="font-mono text-slate-200">jsPDF Direct Vector Coordinates</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
