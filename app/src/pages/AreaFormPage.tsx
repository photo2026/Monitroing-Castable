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

export default function AreaFormPage() {
  const { addArea, loading } = useGoogleSheets();
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: '', target: 0, installed: 0, status: 'green' as StatusType,
    statusLabel: 'Aman', description: '', percentage: 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || form.target <= 0) return;
    const result = await addArea(form);
    if (result) {
      setSuccess(true);
      setForm({ name: '', target: 0, installed: 0, status: 'green', statusLabel: 'Aman', description: '', percentage: 0 });
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-amber-400">Form Input Area Progress</h1>
        <p className="text-sm text-muted-foreground mt-1">Tambah data area produksi baru ke database</p>
      </motion.div>

      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 px-4 py-3 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400"
        >
          <CheckCircle className="w-5 h-5" />
          <span className="text-sm font-medium">Area berhasil disimpan ke Google Sheets!</span>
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
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Nama Area Produksi *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="Contoh: Preheater (Cyclone & Calciner)"
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Target (Ton) *</label>
            <input
              type="number"
              required
              min={1}
              value={form.target}
              onChange={e => setForm({ ...form, target: Number(e.target.value) })}
              placeholder="0"
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Terpasang (Ton)</label>
            <input
              type="number"
              min={0}
              value={form.installed}
              onChange={e => setForm({ ...form, installed: Number(e.target.value) })}
              placeholder="0"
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
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Label Status</label>
            <input
              type="text"
              value={form.statusLabel}
              onChange={e => setForm({ ...form, statusLabel: e.target.value })}
              placeholder="Contoh: Aman"
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Keterangan Pekerjaan</label>
            <textarea
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              placeholder="Deskripsi pekerjaan saat ini..."
              rows={3}
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 resize-none"
            />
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
