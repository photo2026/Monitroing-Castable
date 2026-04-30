import { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, RefreshCw, CheckCircle } from 'lucide-react';
import { useGoogleSheets } from '@/hooks/useGoogleSheets';
import type { StatusType } from '@/types/dashboard';

const statusOptions: { value: StatusType; label: string }[] = [
  { value: 'green', label: 'Aman / On Track' },
  { value: 'yellow', label: 'Waspada / At Risk' },
  { value: 'red', label: 'Kritis / Delayed' },
];

export default function KPIFormPage() {
  const { addKPI, loading } = useGoogleSheets();
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    title: '', value: '', subtitle: '', status: 'green' as StatusType,
    icon: 'progress', change: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.value) return;
    const result = await addKPI(form);
    if (result) {
      setSuccess(true);
      setForm({ title: '', value: '', subtitle: '', status: 'green', icon: 'progress', change: '' });
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-amber-400">Form Input KPI</h1>
        <p className="text-sm text-muted-foreground mt-1">Tambah data Key Performance Indicator baru ke database</p>
      </motion.div>

      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 px-4 py-3 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400"
        >
          <CheckCircle className="w-5 h-5" />
          <span className="text-sm font-medium">KPI berhasil disimpan ke Google Sheets!</span>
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
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Judul KPI *</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              placeholder="Contoh: Overall Progress"
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Nilai *</label>
            <input
              type="text"
              required
              value={form.value}
              onChange={e => setForm({ ...form, value: e.target.value })}
              placeholder="Contoh: 67.2%"
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Perubahan</label>
            <input
              type="text"
              value={form.change}
              onChange={e => setForm({ ...form, change: e.target.value })}
              placeholder="Contoh: +1.7%"
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Subtitle / Deskripsi</label>
            <input
              type="text"
              value={form.subtitle}
              onChange={e => setForm({ ...form, subtitle: e.target.value })}
              placeholder="Contoh: Plan: 65.5% | Actual: 67.2%"
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Status Warna</label>
            <select
              value={form.status}
              onChange={e => setForm({ ...form, status: e.target.value as StatusType })}
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            >
              {statusOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Icon</label>
            <select
              value={form.icon}
              onChange={e => setForm({ ...form, icon: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            >
              <option value="progress">Progress (TrendingUp)</option>
              <option value="weight">Weight</option>
              <option value="safety">Safety (Shield)</option>
              <option value="users">Users</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400 font-medium hover:bg-amber-500/25 transition-colors disabled:opacity-50"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {loading ? 'Menyimpan...' : 'Simpan ke Database'}
          </button>
        </div>
      </motion.form>
    </div>
  );
}
