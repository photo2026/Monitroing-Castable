import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from 'recharts';
import { AlertTriangle, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useDashboard } from '@/context/DashboardContext';
import type { AreaData } from '@/types/dashboard';

const statusConfig = {
  green: {
    color: '#10b981',
    bg: 'bg-emerald-500/15',
    border: 'border-emerald-500/30',
    text: 'text-emerald-400',
    label: 'Aman',
    icon: CheckCircle2,
  },
  yellow: {
    color: '#f59e0b',
    bg: 'bg-amber-500/15',
    border: 'border-amber-500/30',
    text: 'text-amber-400',
    label: 'Waspada',
    icon: AlertTriangle,
  },
  red: {
    color: '#ef4444',
    bg: 'bg-red-500/15',
    border: 'border-red-500/30',
    text: 'text-red-400',
    label: 'Kritis',
    icon: AlertCircle,
  },
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: AreaData }>;
}

const CustomTooltip = ({ active, payload }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const config = statusConfig[data.status];
    return (
      <div className="bg-[#1a1f2e] border border-border rounded-lg p-4 shadow-xl min-w-[240px]">
        <p className="font-semibold text-foreground mb-2">{data.name}</p>
        <div className="space-y-1.5 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Target</span>
            <span className="font-medium">{data.target} Ton</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Terpasang</span>
            <span className="font-medium">{data.installed} Ton</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-bold" style={{ color: config.color }}>{data.percentage}%</span>
          </div>
          <div className="pt-1.5 mt-1.5 border-t border-border">
            <div className="flex items-center gap-1.5">
              <config.icon className="w-3.5 h-3.5" style={{ color: config.color }} />
              <span style={{ color: config.color }} className="font-medium">{data.statusLabel}</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground pt-1 italic">{data.description}</p>
        </div>
      </div>
    );
  }
  return null;
};

export default function AreaProgress() {
  const { data } = useDashboard();
  const areas = data.areas;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="w-full"
    >
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
          <Info className="w-4.5 h-4.5 text-amber-400" />
        </div>
        <div>
          <h2 className="text-lg font-bold">Progress Fisik per Area Kritis</h2>
          <p className="text-xs text-muted-foreground">Visualisasi progress instalasi berdasarkan area operasi</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
        {/* Chart */}
        <div className="xl:col-span-3 rounded-xl border border-border card-gradient p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Progress Instalasi (%)</h3>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={areas} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                unit="%"
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
              <ReferenceLine y={70} stroke="#10b981" strokeDasharray="6 4" strokeOpacity={0.5} label={{ value: 'Target 70%', fill: '#10b981', fontSize: 11, position: 'right' }} />
              <Bar dataKey="percentage" radius={[6, 6, 0, 0]} maxBarSize={70}>
                {areas.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={statusConfig[entry.status].color} fillOpacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Detail Cards */}
        <div className="xl:col-span-2 space-y-3">
          {areas.map((area, index) => {
            const config = statusConfig[area.status];
            const Icon = config.icon;
            return (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className={`rounded-xl border ${config.border} ${config.bg} p-4 transition-all duration-300 hover:scale-[1.02]`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${config.text}`} />
                    <h4 className="font-semibold text-sm">{area.name}</h4>
                  </div>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${config.bg} ${config.text}`}>
                    {area.percentage}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 bg-black/30 rounded-full mb-2.5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${area.percentage}%` }}
                    transition={{ duration: 1, delay: 0.6 + index * 0.1, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: config.color }}
                  />
                </div>

                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-muted-foreground">{area.installed} / {area.target} Ton</span>
                  <span className={`font-medium ${config.text}`}>{config.label}</span>
                </div>

                <p className="text-xs text-muted-foreground italic leading-relaxed">
                  {area.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Summary Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="mt-5 rounded-xl border border-border card-gradient overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Area Produksi</th>
                <th className="text-center px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Target (Ton)</th>
                <th className="text-center px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Terpasang (Ton)</th>
                <th className="text-center px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">% Selesai</th>
                <th className="text-center px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Status</th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider hidden lg:table-cell">Keterangan</th>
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
                    transition={{ delay: 0.9 + index * 0.05 }}
                    className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
                  >
                    <td className="px-4 py-3.5 font-medium">{area.name}</td>
                    <td className="px-4 py-3.5 text-center text-muted-foreground">{area.target}</td>
                    <td className="px-4 py-3.5 text-center font-semibold">{area.installed}</td>
                    <td className="px-4 py-3.5 text-center">
                      <span className="font-bold" style={{ color: config.color }}>{area.percentage}%</span>
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text} border ${config.border}`}>
                        <config.icon className="w-3 h-3" />
                        {area.statusLabel}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-muted-foreground hidden lg:table-cell max-w-xs">{area.description}</td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
