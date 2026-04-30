export type StatusType = 'green' | 'yellow' | 'red';

export interface KPIData {
  id: string;
  title: string;
  value: string;
  subtitle: string;
  status: StatusType;
  icon: string;
  change?: string;
}

export interface AreaData {
  id: string;
  name: string;
  target: number;
  installed: number;
  percentage: number;
  status: StatusType;
  statusLabel: string;
  description: string;
}

export interface DashboardData {
  period: string;
  shift: string;
  shiftTime: string;
  projectStatus: StatusType;
  projectStatusLabel: string;
  kpis: KPIData[];
  areas: AreaData[];
}

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};
