import { useState, useCallback } from 'react';
import type { DashboardData, KPIData, AreaData } from '@/types/dashboard';

// === KONFIGURASI GOOGLE SHEETS ===
// Ganti URL ini dengan URL Web App Google Apps Script milikmu setelah deploy
const API_BASE_URL = import.meta.env.VITE_GAS_URL || '';

export function useGoogleSheets() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all dashboard data
  const fetchDashboardData = useCallback(async (): Promise<DashboardData | null> => {
    if (!API_BASE_URL) {
      setError('API URL belum dikonfigurasi. Set VITE_GAS_URL di .env');
      return null;
    }
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}?action=getAll`, {
        method: 'GET',
      });
      const result = await response.json();
      if (result.success) {
        return result.data as DashboardData;
      } else {
        setError(result.error || 'Gagal mengambil data');
        return null;
      }
    } catch (err) {
      setError('Koneksi ke server gagal');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update Header
  const updateHeader = useCallback(async (header: Partial<DashboardData>): Promise<boolean> => {
    if (!API_BASE_URL) return false;
    setLoading(true);
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'updateHeader', data: header }),
      });
      const result = await response.json();
      return result.success;
    } catch {
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  // Add KPI
  const addKPI = useCallback(async (kpi: Omit<KPIData, 'id'>): Promise<boolean> => {
    if (!API_BASE_URL) return false;
    setLoading(true);
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'addKPI', data: kpi }),
      });
      const result = await response.json();
      return result.success;
    } catch {
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update KPI
  const updateKPI = useCallback(async (id: string, kpi: Partial<KPIData>): Promise<boolean> => {
    if (!API_BASE_URL) return false;
    setLoading(true);
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'updateKPI', id, data: kpi }),
      });
      const result = await response.json();
      return result.success;
    } catch {
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete KPI
  const deleteKPI = useCallback(async (id: string): Promise<boolean> => {
    if (!API_BASE_URL) return false;
    setLoading(true);
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'deleteKPI', id }),
      });
      const result = await response.json();
      return result.success;
    } catch {
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  // Add Area
  const addArea = useCallback(async (area: Omit<AreaData, 'id'>): Promise<boolean> => {
    if (!API_BASE_URL) return false;
    setLoading(true);
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'addArea', data: area }),
      });
      const result = await response.json();
      return result.success;
    } catch {
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update Area
  const updateArea = useCallback(async (id: string, area: Partial<AreaData>): Promise<boolean> => {
    if (!API_BASE_URL) return false;
    setLoading(true);
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'updateArea', id, data: area }),
      });
      const result = await response.json();
      return result.success;
    } catch {
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete Area
  const deleteArea = useCallback(async (id: string): Promise<boolean> => {
    if (!API_BASE_URL) return false;
    setLoading(true);
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'deleteArea', id }),
      });
      const result = await response.json();
      return result.success;
    } catch {
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  // Reset all data to default
  const resetAllData = useCallback(async (): Promise<boolean> => {
    if (!API_BASE_URL) return false;
    setLoading(true);
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'resetAll' }),
      });
      const result = await response.json();
      return result.success;
    } catch {
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    fetchDashboardData,
    updateHeader,
    addKPI,
    updateKPI,
    deleteKPI,
    addArea,
    updateArea,
    deleteArea,
    resetAllData,
  };
}
