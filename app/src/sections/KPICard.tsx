import { motion } from 'framer-motion';
import { TrendingUp, Weight, ShieldCheck, Users, ArrowUpRight, Minus } from 'lucide-react';
import { useDashboard } from '@/context/DashboardContext';

const iconMap: Record<string, React.ElementType> = {
  progress: TrendingUp,
  weight: Weight,
  safety: ShieldCheck,
  users: Users,
};

const statusStyles: Record<string, { border: string; glow: string; iconBg: string; iconColor: string }> = {
  green: {
    border: 'border-emerald-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]',
    iconBg: 'bg-emerald-500/15',
    iconColor: 'text-emerald-400',
  },
  yellow: {
    border: 'border-amber-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]',
    iconBg: 'bg-amber-500/15',
    iconColor: 'text-amber-400',
  },
  red: {
    border: 'border-red-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(239,68,68,0.15)]',
    iconBg: 'bg-red-500/15',
    iconColor: 'text-red-400',
  },
};

interface KPICardProps {
  kpiId: string;
  index: number;
}

export default function KPICard({ kpiId, index }: KPICardProps) {
  const { data } = useDashboard();
  const kpi = data.kpis.find(k => k.id === kpiId);
  if (!kpi) return null;

  const Icon = iconMap[kpi.icon] || TrendingUp;
  const styles = statusStyles[kpi.status] || statusStyles.green;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative overflow-hidden rounded-xl border ${styles.border} ${styles.glow} card-gradient p-5 transition-all duration-300`}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-500/5 to-transparent rounded-bl-full" />
      
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-10 h-10 rounded-lg ${styles.iconBg} flex items-center justify-center`}>
            <Icon className={`w-5 h-5 ${styles.iconColor}`} />
          </div>
          {kpi.change && (
            <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-500/15 text-emerald-400 text-xs font-medium">
              <ArrowUpRight className="w-3 h-3" />
              {kpi.change}
            </div>
          )}
          {kpi.status === 'green' && !kpi.change && (
            <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-500/15 text-emerald-400 text-xs font-medium">
              <Minus className="w-3 h-3" />
              Stable
            </div>
          )}
        </div>

        <div>
          <p className="text-3xl font-bold tracking-tight metric-glow">
            {kpi.value}
          </p>
          <p className="text-sm font-medium mt-1 text-foreground/90">{kpi.title}</p>
          <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{kpi.subtitle}</p>
        </div>
      </div>
    </motion.div>
  );
}
