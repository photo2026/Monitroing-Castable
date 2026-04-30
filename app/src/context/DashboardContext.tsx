import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { DashboardData, KPIData, AreaData } from '@/types/dashboard';

const defaultData: DashboardData = {
  period: '28 April 2026',
  shift: 'Pagi',
  shiftTime: '08:00 - 16:00',
  projectStatus: 'green',
  projectStatusLabel: 'ON TRACK',
  kpis: [
    {
      id: 'kpi-1',
      title: 'Overall Progress',
      value: '67.2%',
      subtitle: 'Plan: 65.5% | Actual: 67.2% (+1.7% Ahead)',
      status: 'green',
      icon: 'progress',
      change: '+1.7%',
    },
    {
      id: 'kpi-2',
      title: 'Total Tonnage',
      value: '450 / 680',
      subtitle: 'Ton Terpasang dari Target (66% Complete)',
      status: 'green',
      icon: 'weight',
    },
    {
      id: 'kpi-3',
      title: 'Safety Incident (LTI)',
      value: '0',
      subtitle: 'Zero Accident - 15 Hari Kerja Aman',
      status: 'green',
      icon: 'safety',
    },
    {
      id: 'kpi-4',
      title: 'Manpower On-Site',
      value: '124',
      subtitle: 'Pekerja | Fit for Duty: 100%',
      status: 'green',
      icon: 'users',
    },
  ],
  areas: [
    {
      id: 'area-1',
      name: 'Preheater (Cyclone & Calciner)',
      target: 250,
      installed: 180,
      percentage: 72,
      status: 'green',
      statusLabel: 'Aman',
      description: 'Casting di Cyclone 4; Demolition selesai.',
    },
    {
      id: 'area-2',
      name: 'Tertiary Air Duct (TAD)',
      target: 120,
      installed: 100,
      percentage: 83,
      status: 'green',
      statusLabel: 'Aman',
      description: 'Proses curing segmen tengah.',
    },
    {
      id: 'area-3',
      name: 'Kiln Hood & Nose Ring',
      target: 80,
      installed: 45,
      percentage: 56,
      status: 'yellow',
      statusLabel: 'Waspada',
      description: 'Pemasangan anchor dan bekisting (formwork).',
    },
    {
      id: 'area-4',
      name: 'Clinker Cooler',
      target: 230,
      installed: 125,
      percentage: 54,
      status: 'red',
      statusLabel: 'Kritis',
      description: 'Menunggu suplai material castable tipe SiC.',
    },
  ],
};

interface DashboardContextType {
  data: DashboardData;
  isEditMode: boolean;
  setIsEditMode: (v: boolean) => void;
  updateHeader: (header: Partial<DashboardData>) => void;
  updateKPI: (id: string, kpi: Partial<KPIData>) => void;
  updateArea: (id: string, area: Partial<AreaData>) => void;
  addArea: (area: Omit<AreaData, 'id' | 'percentage'> & { percentage?: number }) => void;
  removeArea: (id: string) => void;
  addKPI: (kpi: Omit<KPIData, 'id'>) => void;
  removeKPI: (id: string) => void;
  resetData: () => void;
  lastUpdated: string;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<DashboardData>(() => {
    const saved = localStorage.getItem('dashboardData');
    return saved ? JSON.parse(saved) : defaultData;
  });
  const [isEditMode, setIsEditMode] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(() => {
    return localStorage.getItem('lastUpdated') || '28 April 2026, 16:00 WIB';
  });

  useEffect(() => {
    localStorage.setItem('dashboardData', JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    localStorage.setItem('lastUpdated', lastUpdated);
  }, [lastUpdated]);

  const updateHeader = useCallback((header: Partial<DashboardData>) => {
    setData(prev => ({ ...prev, ...header }));
    setLastUpdated(new Date().toLocaleString('id-ID'));
  }, []);

  const updateKPI = useCallback((id: string, kpi: Partial<KPIData>) => {
    setData(prev => ({
      ...prev,
      kpis: prev.kpis.map(k => k.id === id ? { ...k, ...kpi } : k),
    }));
    setLastUpdated(new Date().toLocaleString('id-ID'));
  }, []);

  const updateArea = useCallback((id: string, area: Partial<AreaData>) => {
    setData(prev => ({
      ...prev,
      areas: prev.areas.map(a => {
        if (a.id === id) {
          const updated = { ...a, ...area };
          if (area.target !== undefined || area.installed !== undefined) {
            updated.percentage = Math.round((updated.installed / updated.target) * 100);
          }
          return updated;
        }
        return a;
      }),
    }));
    setLastUpdated(new Date().toLocaleString('id-ID'));
  }, []);

  const addArea = useCallback((area: Omit<AreaData, 'id' | 'percentage'> & { percentage?: number }) => {
    const newArea: AreaData = {
      ...area,
      id: `area-${Date.now()}`,
      percentage: Math.round((area.installed / area.target) * 100),
    };
    setData(prev => ({ ...prev, areas: [...prev.areas, newArea] }));
    setLastUpdated(new Date().toLocaleString('id-ID'));
  }, []);

  const removeArea = useCallback((id: string) => {
    setData(prev => ({ ...prev, areas: prev.areas.filter(a => a.id !== id) }));
    setLastUpdated(new Date().toLocaleString('id-ID'));
  }, []);

  const addKPI = useCallback((kpi: Omit<KPIData, 'id'>) => {
    const newKPI: KPIData = {
      ...kpi,
      id: `kpi-${Date.now()}`,
    };
    setData(prev => ({ ...prev, kpis: [...prev.kpis, newKPI] }));
    setLastUpdated(new Date().toLocaleString('id-ID'));
  }, []);

  const removeKPI = useCallback((id: string) => {
    setData(prev => ({ ...prev, kpis: prev.kpis.filter(k => k.id !== id) }));
    setLastUpdated(new Date().toLocaleString('id-ID'));
  }, []);

  const resetData = useCallback(() => {
    setData(defaultData);
    setLastUpdated(new Date().toLocaleString('id-ID'));
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        data,
        isEditMode,
        setIsEditMode,
        updateHeader,
        updateKPI,
        updateArea,
        addArea,
        removeArea,
        addKPI,
        removeKPI,
        resetData,
        lastUpdated,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) throw new Error('useDashboard must be used within DashboardProvider');
  return context;
}