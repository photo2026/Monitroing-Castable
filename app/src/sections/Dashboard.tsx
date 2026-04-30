import { motion } from 'framer-motion';
import { useDashboard } from '@/context/DashboardContext';
import Header from './Header';
import KPICard from './KPICard';
import AreaProgress from './AreaProgress';
import DashboardForm from './DashboardForm';

export default function Dashboard() {
  const { data, lastUpdated, isEditMode } = useDashboard();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Background Pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Header */}
        <Header />

        {/* Edit Form */}
        <DashboardForm />

        {/* KPI Section */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">
              Key Performance Indicators
            </h2>
            <div className="flex-1 h-px bg-border" />
            {isEditMode && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full"
              >
                Live Preview
              </motion.span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {data.kpis.map((kpi, index) => (
              <KPICard key={kpi.id} kpiId={kpi.id} index={index} />
            ))}
          </div>
        </section>

        {/* Area Progress Section */}
        <section>
          <AreaProgress />
        </section>

        {/* Footer */}
        <footer className="pt-4 pb-2 text-center text-xs text-muted-foreground border-t border-border/50">
          <p>Executive Dashboard - Castable Installation Project | Last updated: {lastUpdated}</p>
        </footer>
      </div>
    </div>
  );
}
