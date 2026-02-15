import { Leak } from './types';

// Additional mock data for maintenance worker view
export interface WorkerLocation {
  x: number;
  y: number;
  section: string;
}

export const mockWorkerLocation: WorkerLocation = {
  x: 300,
  y: 250,
  section: 'Assembly Line A',
};

// Assigned leaks for the maintenance worker (based on proximity)
export const mockAssignedLeaks: Leak[] = [
  {
    id: 'LK-001',
    nodeId: 'SN-0045',
    severity: 'critical',
    location: {
      section: 'Assembly Line A',
      line: 'Main Distribution 1',
      height: '3.5m',
    },
    position: { x: 250, y: 180 },
    metrics: {
      rms: 0.89,
      zcr: 1250,
      probability: 0.94,
    },
    energyLoss: 145.2,
    cost: 2178.5,
    co2: 72.6,
    status: 'pending',
    timestamp: new Date('2026-02-14T08:23:00'),
  },
  {
    id: 'LK-003',
    nodeId: 'SN-0078',
    severity: 'medium',
    location: {
      section: 'Paint Shop C',
      line: 'Secondary Loop 2',
      height: '4.2m',
    },
    position: { x: 420, y: 240 },
    metrics: {
      rms: 0.67,
      zcr: 890,
      probability: 0.78,
    },
    energyLoss: 89.3,
    cost: 1339.5,
    co2: 44.7,
    status: 'pending',
    timestamp: new Date('2026-02-14T09:12:00'),
  },
  {
    id: 'LK-004',
    nodeId: 'SN-0234',
    severity: 'medium',
    location: {
      section: 'Assembly Line A',
      line: 'Branch Line 4',
      height: '1.9m',
    },
    position: { x: 320, y: 400 },
    metrics: {
      rms: 0.71,
      zcr: 920,
      probability: 0.81,
    },
    energyLoss: 95.7,
    cost: 1435.5,
    co2: 47.9,
    status: 'pending',
    timestamp: new Date('2026-02-13T14:20:00'),
  },
];

// Calculate distance between two points
export function calculateDistance(x1: number, y1: number, x2: number, y2: number): number {
  return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
}

// Sort leaks by proximity to worker
export function sortLeaksByProximity(leaks: Leak[], workerLocation: WorkerLocation): Leak[] {
  return [...leaks].sort((a, b) => {
    const distanceA = calculateDistance(workerLocation.x, workerLocation.y, a.position.x, a.position.y);
    const distanceB = calculateDistance(workerLocation.x, workerLocation.y, b.position.x, b.position.y);
    return distanceA - distanceB;
  });
}
