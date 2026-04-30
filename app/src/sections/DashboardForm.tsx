import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Save, X, Plus, Trash2, Settings, ChevronDown, ChevronUp,
  Eye, RotateCcw
} from 'lucide-react';
import { useDashboard } from '@/context/DashboardContext';
import type { StatusType } from '@/types/dashboard';

const statusOptions: { value: StatusType; label: string; color: string }[] = [
  { value: 'green', label: 'Aman / On Track', color: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30' },
  { value: 'yellow', label: 'Waspada / At Risk', color: 'text-amber-400 bg-amber-500/15 border-amber-500/30' },
  { value: 'red', label: 'Kritis / Delayed', color: 'text-red-400 bg-red-500/15 border-red-500/30' },
];

export default function DashboardForm() {
  const {
    data, isEditMode, setIsEditMode, updateHeader, updateKPI, updateArea,
    addArea, removeArea, addKPI, removeKPI, resetData,
  } = useDashboard();

  const [expandedSection, setExpandedSection] = useState<string | null>('header');
  const [showAddArea, setShowAddArea] = useState(false);
  const [showAddKPI, setShowAddKPI] = useState(false);

  // New Area form state
  const [newArea, setNewArea] = useState({
    name: '', target: 0, installed: 0, status: 'green' as StatusType,
    statusLabel: '', description: '',
  });

  // New KPI form state
  const [newKPI, setNewKPI] = useState({
    title: '', value: '', subtitle: '', status: 'green' as StatusType,
    icon: 'progress', change: '',
  });

  const handleAddArea = () => {
    if (!newArea.name || newArea.target <= 0) return;
    addArea(newArea);
    setNewArea({ name: '', target: 0, installed: 0, status: 'green', statusLabel: '', description: '' });
    setShowAddArea(false);
  };

  const handleAddKPI = () => {
    if (!newKPI.title) return;
    addKPI(newKPI);
    setNewKPI({ title: '', value: '', subtitle: '', status: 'green', icon: 'progress', change: '' });
    setShowAddKPI(false);
  };

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  if (!isEditMode) return null;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className="overflow-hidden"
    >
      <div className="rounded-xl border border-amber-500/30 bg-secondary/50 backdrop-blur-sm p-5 space-y-4">
        {/* Form Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
              <Settings className="w-4.5 h-4.5 text-amber-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-amber-400">Edit Dashboard Data</h2>
              <p className="text-xs text-muted-foreground">Ubah data header, KPI, dan area progress</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={resetData}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-medium hover:bg-red-500/20 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
            <button
              onClick={() => setIsEditMode(false)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-sm font-medium hover:bg-emerald-500/25 transition-colors"
            >
              <Eye className="w-4 h-4" />
              View Mode
            </button>
          </div>
        </div>

        {/* Header Section */}
        <div className="rounded-lg border border-border overflow-hidden">
          <button
            onClick={() => toggleSection('header')}
            className="w-full flex items-center justify-between px-4 py-3 bg-secondary/50 hover:bg-secondary transition-colors text-left"
          >
            <span className="font-semibold text-sm">Header & Info Proyek</span>
            {expandedSection === 'header' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          <AnimatePresence>
            {expandedSection === 'header' && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">Periode</label>
                    <input
                      type="text"
                      value={data.period}
                      onChange={e => updateHeader({ period: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">Shift</label>
                    <input
                      type="text"
                      value={data.shift}
                      onChange={e => updateHeader({ shift: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">Waktu Shift</label>
                    <input
                      type="text"
                      value={data.shiftTime}
                      onChange={e => updateHeader({ shiftTime: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">Status Label</label>
                    <input
                      type="text"
                      value={data.projectStatusLabel}
                      onChange={e => updateHeader({ projectStatusLabel: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">Status Proyek</label>
                    <select
                      value={data.projectStatus}
                      onChange={e => updateHeader({ projectStatus: e.target.value as StatusType })}
                      className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    >
                      {statusOptions.map(s => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* KPI Section */}
        <div className="rounded-lg border border-border overflow-hidden">
          <button
            onClick={() => toggleSection('kpi')}
            className="w-full flex items-center justify-between px-4 py-3 bg-secondary/50 hover:bg-secondary transition-colors text-left"
          >
            <span className="font-semibold text-sm">Key Performance Indicators ({data.kpis.length})</span>
            {expandedSection === 'kpi' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          <AnimatePresence>
            {expandedSection === 'kpi' && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="p-4 space-y-3">
                  {data.kpis.map(kpi => (
                    <div key={kpi.id} className="grid grid-cols-1 md:grid-cols-6 gap-3 p-3 rounded-lg bg-background/50 border border-border/50 items-end">
                      <div className="md:col-span-1">
                        <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Judul</label>
                        <input
                          type="text"
                          value={kpi.title}
                          onChange={e => updateKPI(kpi.id, { title: e.target.value })}
                          className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                        />
                      </div>
                      <div className="md:col-span-1">
                        <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Nilai</label>
                        <input
                          type="text"
                          value={kpi.value}
                          onChange={e => updateKPI(kpi.id, { value: e.target.value })}
                          className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Subtitle</label>
                        <input
                          type="text"
                          value={kpi.subtitle}
                          onChange={e => updateKPI(kpi.id, { subtitle: e.target.value })}
                          className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                        />
                      </div>
                      <div className="md:col-span-1">
                        <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Status</label>
                        <select
                          value={kpi.status}
                          onChange={e => updateKPI(kpi.id, { status: e.target.value as StatusType })}
                          className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                        >
                          {statusOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                        </select>
                      </div>
                      <div className="flex items-end gap-2">
                        <button
                          onClick={() => removeKPI(kpi.id)}
                          className="p-2 rounded-md bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-colors"
                          title="Hapus KPI"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Add KPI */}
                  <AnimatePresence>
                    {showAddKPI && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-6 gap-3 p-3 rounded-lg bg-amber-500/5 border border-amber-500/20 items-end">
                          <div className="md:col-span-1">
                            <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Judul</label>
                            <input
                              type="text"
                              value={newKPI.title}
                              onChange={e => setNewKPI({ ...newKPI, title: e.target.value })}
                              placeholder="Nama KPI"
                              className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                            />
                          </div>
                          <div className="md:col-span-1">
                            <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Nilai</label>
                            <input
                              type="text"
                              value={newKPI.value}
                              onChange={e => setNewKPI({ ...newKPI, value: e.target.value })}
                              placeholder="e.g. 67.2%"
                              className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                            />
                          </div>
                          <div className="md:col-span-2">
                            <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Subtitle</label>
                            <input
                              type="text"
                              value={newKPI.subtitle}
                              onChange={e => setNewKPI({ ...newKPI, subtitle: e.target.value })}
                              placeholder="Deskripsi"
                              className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                            />
                          </div>
                          <div className="md:col-span-1">
                            <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Status</label>
                            <select
                              value={newKPI.status}
                              onChange={e => setNewKPI({ ...newKPI, status: e.target.value as StatusType })}
                              className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                            >
                              {statusOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                            </select>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={handleAddKPI}
                              className="p-2 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/25 transition-colors"
                            >
                              <Save className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setShowAddKPI(false)}
                              className="p-2 rounded-md bg-secondary border border-border hover:bg-secondary/80 transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {!showAddKPI && (
                    <button
                      onClick={() => setShowAddKPI(true)}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-dashed border-border text-muted-foreground hover:border-amber-500/50 hover:text-amber-400 transition-colors text-sm w-full justify-center"
                    >
                      <Plus className="w-4 h-4" />
                      Tambah KPI Baru
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Area Section */}
        <div className="rounded-lg border border-border overflow-hidden">
          <button
            onClick={() => toggleSection('area')}
            className="w-full flex items-center justify-between px-4 py-3 bg-secondary/50 hover:bg-secondary transition-colors text-left"
          >
            <span className="font-semibold text-sm">Area Progress ({data.areas.length})</span>
            {expandedSection === 'area' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          <AnimatePresence>
            {expandedSection === 'area' && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="p-4 space-y-3">
                  {data.areas.map(area => (
                    <div key={area.id} className="grid grid-cols-1 md:grid-cols-12 gap-3 p-3 rounded-lg bg-background/50 border border-border/50 items-end">
                      <div className="md:col-span-3">
                        <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Nama Area</label>
                        <input
                          type="text"
                          value={area.name}
                          onChange={e => updateArea(area.id, { name: e.target.value })}
                          className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                        />
                      </div>
                      <div className="md:col-span-1">
                        <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Target (Ton)</label>
                        <input
                          type="number"
                          value={area.target}
                          onChange={e => updateArea(area.id, { target: Number(e.target.value) })}
                          className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                        />
                      </div>
                      <div className="md:col-span-1">
                        <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Terpasang</label>
                        <input
                          type="number"
                          value={area.installed}
                          onChange={e => updateArea(area.id, { installed: Number(e.target.value) })}
                          className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                        />
                      </div>
                      <div className="md:col-span-1">
                        <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">%</label>
                        <div className="px-2.5 py-2 rounded-md bg-secondary border border-border text-sm font-bold text-amber-400">
                          {area.percentage}%
                        </div>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Status Label</label>
                        <input
                          type="text"
                          value={area.statusLabel}
                          onChange={e => updateArea(area.id, { statusLabel: e.target.value })}
                          className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Status Warna</label>
                        <select
                          value={area.status}
                          onChange={e => updateArea(area.id, { status: e.target.value as StatusType })}
                          className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                        >
                          {statusOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                        </select>
                      </div>
                      <div className="md:col-span-1 flex items-end gap-1">
                        <button
                          onClick={() => removeArea(area.id)}
                          className="p-2 rounded-md bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-colors"
                          title="Hapus Area"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="md:col-span-12">
                        <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Keterangan Pekerjaan</label>
                        <input
                          type="text"
                          value={area.description}
                          onChange={e => updateArea(area.id, { description: e.target.value })}
                          className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                        />
                      </div>
                    </div>
                  ))}

                  {/* Add Area */}
                  <AnimatePresence>
                    {showAddArea && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 p-3 rounded-lg bg-amber-500/5 border border-amber-500/20 items-end">
                          <div className="md:col-span-3">
                            <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Nama Area</label>
                            <input
                              type="text"
                              value={newArea.name}
                              onChange={e => setNewArea({ ...newArea, name: e.target.value })}
                              placeholder="Nama area produksi"
                              className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                            />
                          </div>
                          <div className="md:col-span-2">
                            <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Target (Ton)</label>
                            <input
                              type="number"
                              value={newArea.target}
                              onChange={e => setNewArea({ ...newArea, target: Number(e.target.value) })}
                              placeholder="0"
                              className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                            />
                          </div>
                          <div className="md:col-span-2">
                            <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Terpasang (Ton)</label>
                            <input
                              type="number"
                              value={newArea.installed}
                              onChange={e => setNewArea({ ...newArea, installed: Number(e.target.value) })}
                              placeholder="0"
                              className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                            />
                          </div>
                          <div className="md:col-span-2">
                            <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Status</label>
                            <select
                              value={newArea.status}
                              onChange={e => setNewArea({ ...newArea, status: e.target.value as StatusType })}
                              className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                            >
                              {statusOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                            </select>
                          </div>
                          <div className="md:col-span-1 flex gap-2">
                            <button
                              onClick={handleAddArea}
                              className="p-2 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/25 transition-colors"
                            >
                              <Save className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setShowAddArea(false)}
                              className="p-2 rounded-md bg-secondary border border-border hover:bg-secondary/80 transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="md:col-span-6">
                            <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Status Label</label>
                            <input
                              type="text"
                              value={newArea.statusLabel}
                              onChange={e => setNewArea({ ...newArea, statusLabel: e.target.value })}
                              placeholder="e.g. Aman"
                              className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                            />
                          </div>
                          <div className="md:col-span-6">
                            <label className="block text-[10px] font-medium text-muted-foreground mb-1 uppercase">Keterangan</label>
                            <input
                              type="text"
                              value={newArea.description}
                              onChange={e => setNewArea({ ...newArea, description: e.target.value })}
                              placeholder="Deskripsi pekerjaan saat ini"
                              className="w-full px-2.5 py-2 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {!showAddArea && (
                    <button
                      onClick={() => setShowAddArea(true)}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-dashed border-border text-muted-foreground hover:border-amber-500/50 hover:text-amber-400 transition-colors text-sm w-full justify-center"
                    >
                      <Plus className="w-4 h-4" />
                      Tambah Area Baru
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
