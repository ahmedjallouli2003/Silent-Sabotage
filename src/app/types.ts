export type SeverityLevel = 'critical' | 'medium' | 'minor';

export interface Leak {
  id: string;
  nodeId: string;
  severity: SeverityLevel;
  location: {
    section: string;
    line: string;
    height: string;
  };
  position: {
    x: number;
    y: number;
  };
  metrics: {
    rms: number;
    zcr: number;
    probability: number;
  };
  energyLoss: number; // kWh
  cost: number; // USD
  co2: number; // kg
  status: 'pending' | 'in-progress' | 'resolved';
  timestamp: Date;
}

export interface KPIMetrics {
  totalLeaks: number;
  energyLost: number;
  estimatedCost: number;
  co2Emissions: number;
}

export interface TrendDataPoint {
  date: string;
  leaks: number;
}

export interface Node {
  id: string;
  position: { x: number; y: number };
  status: 'online' | 'offline' | 'warning';
  battery: number; // percentage
  lastHeartbeat: Date;
}
