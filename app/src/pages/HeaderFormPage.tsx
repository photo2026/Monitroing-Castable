import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, RefreshCw, CheckCircle } from 'lucide-react';
import { useGoogleSheets } from '@/hooks/useGoogleSheets';
import type { DashboardData, StatusType } from '@/types/dashboard';

const statusOptions: { value: StatusType; label: string }[] = [
  { value: 'green', label: 'Aman / On Track' },
  { value: 'yellow', label: 'Waspada / At Risk' },
  { value: 'red', label: 'Kritis / Delayed' },
];

export default function HeaderFormPage() {
  const { fetchDashboardData, updateHeader, loading } = useGoogleSheets();
  const [success, setSuccess] = useState(false);
  const [data, setData] = useState<Partial<DashboardData>>({
    period: '', shift: '', shiftTime: '', projectStatus: 'green', projectStatusLabel: '',
  });

  useEffect(() => {
    const load = async () => {
      const result = await fetchDashboardData();
      if (result) {
        setData({
          period: result.period,
          shift: result.shift,
          shiftTime: result.shiftTime,
          projectStatus: result.projectStatus,
          projectStatusLabel: result.projectStatusLabel,
        });
      }
    };
    load();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await updateHeader(data);
    if (result) {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-amber-400">Form Header & Info Proyek</h1>
        <p className="text-sm text-muted-foreground mt-1">Edit informasi header dan status proyek di database</p>
      </motion.div>

      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 px-4 py-3 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400"
        >
          <CheckCircle className="w-5 h-5" />
          <span className="text-sm font-medium">Header berhasil diperbarui!</span>
        </motion.div>
      )}

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        onSubmit={handleSubmit}
        className="rounded-xl border border-border card-gradient p-6 space-y-5 max-w-2xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Periode</label>
            <input
              type="text"
              value={data.period || ''}
              onChange={e => setData({ ...data, period: e.target.value })}
              placeholder="Contoh: 28 April 2026"
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Shift</label>
            <input
              type="text"
              value={data.shift || ''}
              onChange={e => setData({ ...data, shift: e.target.value })}
              placeholder="Contoh: Pagi"
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Waktu Shift</label>
            <input
              type="text"
              value={data.shiftTime || ''}
              onChange={e => setData({ ...data, shiftTime: e.target.value })}
              placeholder="Contoh: 08:00 - 16:00"
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Status Label</label>
            <input
              type="text"
              value={data.projectStatusLabel || ''}
              onChange={e => setData({ ...data, projectStatusLabel: e.target.value })}
              placeholder="Contoh: ON TRACK"
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Status Warna Proyek</label>
            <div className="flex gap-3">
              {statusOptions.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setData({ ...data, projectStatus: opt.value })}
                  className={`flex-1 px-4 py-3 rounded-lg border text-sm font-medium transition-all ${
                    data.projectStatus === opt.value
                      ? opt.value === 'green' ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400 ring-1 ring-emerald-500/50'
                        : opt.value === 'yellow' ? 'bg-amber-500/20 border-amber-500/50 text-amber-400 ring-1 ring-amber-500/50'
                        : 'bg-red-500/20 border-red-500/50 text-red-400 ring-1 ring-red-500/50'
                      : 'bg-secondary border-border text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400 font-medium hover:bg-amber-500/25 transition-colors disabled:opacity-50"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {loading ? 'Menyimpan...' : 'Perbarui Header'}
          </button>
        </div>
      </motion.form>
    </div>
  );
}
