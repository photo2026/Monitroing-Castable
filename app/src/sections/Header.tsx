import { motion } from 'framer-motion';
import { HardHat, Clock, Sun, Activity, Edit3 } from 'lucide-react';
import { useDashboard } from '@/context/DashboardContext';
import type { StatusType } from '@/types/dashboard';

const statusConfig: Record<StatusType, { color: string; bg: string; glow: string }> = {
  green: {
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/15 border-emerald-500/30',
    glow: 'shadow-[0_0_20px_rgba(16,185,129,0.2)]',
  },
  yellow: {
    color: 'text-amber-400',
    bg: 'bg-amber-500/15 border-amber-500/30',
    glow: 'shadow-[0_0_20px_rgba(245,158,11,0.2)]',
  },
  red: {
    color: 'text-red-400',
    bg: 'bg-red-500/15 border-red-500/30',
    glow: 'shadow-[0_0_20px_rgba(239,68,68,0.2)]',
  },
};

export default function Header() {
  const { data, isEditMode, setIsEditMode } = useDashboard();
  const config = statusConfig[data.projectStatus];

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full"
    >
      {/* Top bar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
            <HardHat className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
              <span className="text-amber-400">Executive Dashboard</span>
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Castable Installation Project
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Period Badge */}
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-secondary border border-border">
            <Clock className="w-4 h-4 text-amber-400" />
            <div>
              <p className="text-[11px] text-muted-foreground uppercase tracking-wider">Periode</p>
              <p className="text-sm font-semibold">{data.period}</p>
            </div>
          </div>

          {/* Shift Badge */}
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-secondary border border-border">
            <Sun className="w-4 h-4 text-amber-400" />
            <div>
              <p className="text-[11px] text-muted-foreground uppercase tracking-wider">Shift</p>
              <p className="text-sm font-semibold">{data.shift}</p>
              <p className="text-xs text-muted-foreground">{data.shiftTime}</p>
            </div>
          </div>

          {/* Project Status */}
          <motion.div
            animate={{
              boxShadow: [
                '0 0 0px rgba(16,185,129,0)',
                '0 0 20px rgba(16,185,129,0.3)',
                '0 0 0px rgba(16,185,129,0)',
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg border ${config.bg} ${config.glow}`}
          >
            <Activity className={`w-5 h-5 ${config.color}`} />
            <div>
              <p className="text-[11px] uppercase tracking-wider opacity-70">Status Proyek</p>
              <p className={`text-sm font-bold ${config.color}`}>{data.projectStatusLabel}</p>
            </div>
          </motion.div>

          {/* Edit Mode Toggle */}
          <button
            onClick={() => setIsEditMode(!isEditMode)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-all duration-300 ${
              isEditMode
                ? 'bg-amber-500/15 border-amber-500/30 text-amber-400 hover:bg-amber-500/25'
                : 'bg-secondary border-border text-muted-foreground hover:text-amber-400 hover:border-amber-500/30'
            }`}
          >
            <Edit3 className="w-4 h-4" />
            {isEditMode ? 'Editing...' : 'Edit Data'}
          </button>
        </div>
      </div>
    </motion.header>
  );
}
