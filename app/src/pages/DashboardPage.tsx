import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HardHat, Clock, Sun, Activity, RefreshCw, AlertCircle } from 'lucide-react';
import { useGoogleSheets } from '@/hooks/useGoogleSheets';
import type { DashboardData, StatusType } from '@/types/dashboard';

const statusConfig: Record<StatusType, { color: string; bg: string; glow: string; iconColor: string }> = {
  green: {
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/15 border-emerald-500/30',
    glow: 'shadow-[0_0_20px_rgba(16,185,129,0.2)]',
    iconColor: 'text-emerald-400',
  },
  yellow: {
    color: 'text-amber-400',
    bg: 'bg-amber-500/15 border-amber-500/30',
    glow: 'shadow-[0_0_20px_rgba(245,158,11,0.2)]',
    iconColor: 'text-amber-400',
  },
  red: {
    color: 'text-red-400',
    bg: 'bg-red-500/15 border-red-500/30',
    glow: 'shadow-[0_0_20px_rgba(239,68,68,0.2)]',
    iconColor: 'text-red-400',
  },
};

export default function DashboardPage() {
  const { fetchDashboardData, loading, error } = useGoogleSheets();
  const [data, setData] = useState<DashboardData | null>(null);

  const loadData = async () => {
    const result = await fetchDashboardData();
    if (result) setData(result);
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading && !data) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="w-8 h-8 text-amber-400 animate-spin" />
          <p className="text-sm text-muted-foreground">Memuat data dari Google Sheets...</p>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="flex flex-col items-center gap-3 max-w-md text-center">
          <AlertCircle className="w-10 h-10 text-red-400" />
          <h2 className="text-lg font-bold">Database Belum Terhubung</h2>
          <p className="text-sm text-muted-foreground">{error}</p>
          <p className="text-xs text-muted-foreground">Ikuti panduan di menu &quot;Setup Database&quot; untuk menghubungkan Google Sheets.</p>
          <button
            onClick={() => loadData()}
            className="mt-2 px-4 py-2 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400 text-sm hover:bg-amber-500/25 transition-colors"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const config = statusConfig[data.projectStatus];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.header initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="w-full">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
              <HardHat className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
                <span className="text-amber-400">Executive Dashboard</span>
              </h1>
              <p className="text-sm text-muted-foreground mt-0.5">Castable Installation Project</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-secondary border border-border">
              <Clock className="w-4 h-4 text-amber-400" />
              <div>
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider">Periode</p>
                <p className="text-sm font-semibold">{data.period}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-secondary border border-border">
              <Sun className="w-4 h-4 text-amber-400" />
              <div>
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider">Shift</p>
                <p className="text-sm font-semibold">{data.shift}</p>
                <p className="text-xs text-muted-foreground">{data.shiftTime}</p>
              </div>
            </div>
            <motion.div
              animate={{ boxShadow: ['0 0 0px rgba(16,185,129,0)', '0 0 20px rgba(16,185,129,0.3)', '0 0 0px rgba(16,185,129,0)'] }}
              transition={{ duration: 3, repeat: Infinity }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg border ${config.bg} ${config.glow}`}
            >
              <Activity className={`w-5 h-5 ${config.color}`} />
              <div>
                <p className="text-[11px] uppercase tracking-wider opacity-70">Status Proyek</p>
                <p className={`text-sm font-bold ${config.color}`}>{data.projectStatusLabel}</p>
              </div>
            </motion.div>
            <button
              onClick={loadData}
              disabled={loading}
              className="p-2.5 rounded-lg bg-secondary border border-border hover:bg-secondary/80 transition-colors"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 text-muted-foreground ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* KPI Section */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Key Performance Indicators</h2>
          <div className="flex-1 h-px bg-border" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {data.kpis.map((kpi, index) => (
            <KPICard key={kpi.id} kpi={kpi} index={index} />
          ))}
        </div>
      </section>

      {/* Area Progress */}
      <AreaProgressSection areas={data.areas} />

      <footer className="pt-4 pb-2 text-center text-xs text-muted-foreground border-t border-border/50">
        <p>Executive Dashboard - Castable Installation Project | Data source: Google Sheets</p>
      </footer>
    </div>
  );
}

function KPICard({ kpi, index }: { kpi: DashboardData['kpis'][0]; index: number }) {
  const statusStyles: Record<string, { border: string; glow: string; iconBg: string }> = {
    green: { border: 'border-emerald-500/30', glow: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]', iconBg: 'bg-emerald-500/15' },
    yellow: { border: 'border-amber-500/30', glow: 'hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]', iconBg: 'bg-amber-500/15' },
    red: { border: 'border-red-500/30', glow: 'hover:shadow-[0_0_30px_rgba(239,68,68,0.15)]', iconBg: 'bg-red-500/15' },
  };
  const styles = statusStyles[kpi.status] || statusStyles.green;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative overflow-hidden rounded-xl border ${styles.border} ${styles.glow} card-gradient p-5 transition-all duration-300`}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-500/5 to-transparent rounded-bl-full" />
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-10 h-10 rounded-lg ${styles.iconBg} flex items-center justify-center text-amber-400`}>
            <span className="text-lg font-bold">{kpi.title.charAt(0)}</span>
          </div>
          {kpi.change && (
            <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-500/15 text-emerald-400 text-xs font-medium">
              {kpi.change}
            </div>
          )}
        </div>
        <p className="text-3xl font-bold tracking-tight metric-glow">{kpi.value}</p>
        <p className="text-sm font-medium mt-1 text-foreground/90">{kpi.title}</p>
        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{kpi.subtitle}</p>
      </div>
    </motion.div>
  );
}

function AreaProgressSection({ areas }: { areas: DashboardData['areas'] }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
      <div className="flex items-center gap-3 mb-5">
        <h2 className="text-lg font-bold">Progress Fisik per Area Kritis</h2>
      </div>
      <div className="rounded-xl border border-border card-gradient overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase">Area Produksi</th>
                <th className="text-center px-4 py-3 font-semibold text-muted-foreground text-xs uppercase">Target (Ton)</th>
                <th className="text-center px-4 py-3 font-semibold text-muted-foreground text-xs uppercase">Terpasang (Ton)</th>
                <th className="text-center px-4 py-3 font-semibold text-muted-foreground text-xs uppercase">% Selesai</th>
                <th className="text-center px-4 py-3 font-semibold text-muted-foreground text-xs uppercase">Status</th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase hidden lg:table-cell">Keterangan</th>
              </tr>
            </thead>
            <tbody>
              {areas.map((area, index) => {
                const config = statusConfig[area.status];
                return (
                  <motion.tr
                    key={area.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                    className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
                  >
                    <td className="px-4 py-3.5 font-medium">{area.name}</td>
                    <td className="px-4 py-3.5 text-center text-muted-foreground">{area.target}</td>
                    <td className="px-4 py-3.5 text-center font-semibold">{area.installed}</td>
                    <td className="px-4 py-3.5 text-center">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-black/30 rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${area.percentage}%`, backgroundColor: config.iconColor.replace('text-', '').replace('emerald', '#10b981').replace('amber', '#f59e0b').replace('red', '#ef4444') }} />
                        </div>
                        <span className="font-bold text-xs" style={{ color: config.iconColor.includes('emerald') ? '#10b981' : config.iconColor.includes('amber') ? '#f59e0b' : '#ef4444' }}>{area.percentage}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.bg} ${config.color} border ${config.bg.split(' ')[1]?.replace('bg-', 'border-') || 'border-border'}`}>
                        {area.statusLabel}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-muted-foreground hidden lg:table-cell max-w-xs text-xs">{area.description}</td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
