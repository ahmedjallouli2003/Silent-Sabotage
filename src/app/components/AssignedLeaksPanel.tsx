import { useState } from 'react';
import { Navigation, CheckCircle2, PlayCircle, ArrowUpDown, MapPin } from 'lucide-react';
import { Leak, SeverityLevel } from '../types';
import { WorkerLocation, calculateDistance } from '../maintenanceData';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface AssignedLeaksPanelProps {
  leaks: Leak[];
  workerLocation: WorkerLocation;
  onNavigate: (leak: Leak) => void;
  onUpdateStatus: (leakId: string, status: Leak['status']) => void;
}

type SortMode = 'proximity' | 'severity';

export function AssignedLeaksPanel({ leaks, workerLocation, onNavigate, onUpdateStatus }: AssignedLeaksPanelProps) {
  const [sortMode, setSortMode] = useState<SortMode>('proximity');

  const sortedLeaks = [...leaks].sort((a, b) => {
    if (sortMode === 'proximity') {
      const distanceA = calculateDistance(workerLocation.x, workerLocation.y, a.position.x, a.position.y);
      const distanceB = calculateDistance(workerLocation.x, workerLocation.y, b.position.x, b.position.y);
      return distanceA - distanceB;
    } else {
      const severityOrder = { critical: 3, medium: 2, minor: 1 };
      return severityOrder[b.severity] - severityOrder[a.severity];
    }
  });

  const getSeverityBadge = (severity: SeverityLevel) => {
    const styles = {
      critical: 'bg-red-500/20 text-red-400 border-red-500/50',
      medium: 'bg-orange-500/20 text-orange-400 border-orange-500/50',
      minor: 'bg-green-500/20 text-green-400 border-green-500/50',
    };

    return (
      <Badge variant="outline" className={`${styles[severity]} border`}>
        {severity.charAt(0).toUpperCase() + severity.slice(1)}
      </Badge>
    );
  };

  const getDistance = (leak: Leak): string => {
    const distance = calculateDistance(workerLocation.x, workerLocation.y, leak.position.x, leak.position.y);
    // Convert to approximate meters (assuming map units)
    const meters = Math.round(distance * 2);
    return meters < 100 ? `${meters}m` : `${(meters / 1000).toFixed(1)}km`;
  };

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between px-2">
        <div>
          <h2 className="text-white text-lg font-semibold">Assigned Leaks</h2>
          <p className="text-slate-400 text-sm">{leaks.length} tasks assigned</p>
        </div>
        <button
          onClick={() => setSortMode(sortMode === 'proximity' ? 'severity' : 'proximity')}
          className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 transition-colors text-sm"
        >
          <ArrowUpDown className="w-4 h-4" />
          {sortMode === 'proximity' ? 'By Distance' : 'By Severity'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3">
        {sortedLeaks.map((leak) => (
          <Card key={leak.id} className="bg-slate-800 border-slate-700 p-4">
            <div className="space-y-3">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-white font-semibold">{leak.id}</h3>
                  <p className="text-slate-400 text-sm">Node: {leak.nodeId}</p>
                </div>
                {getSeverityBadge(leak.severity)}
              </div>

              {/* Location */}
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white">{leak.location.section}</p>
                  <p className="text-slate-400 text-xs">{leak.location.line} • {leak.location.height}</p>
                </div>
              </div>

              {/* Distance */}
              <div className="flex items-center justify-between p-2 bg-slate-900 rounded border border-slate-700">
                <span className="text-slate-400 text-sm">Distance from you</span>
                <span className="text-blue-400 font-semibold">{getDistance(leak)}</span>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2 bg-slate-900 rounded border border-slate-700">
                  <p className="text-slate-500 text-xs">Energy Loss</p>
                  <p className="text-white text-sm font-medium">{leak.energyLoss.toFixed(1)} kWh</p>
                </div>
                <div className="p-2 bg-slate-900 rounded border border-slate-700">
                  <p className="text-slate-500 text-xs">Est. Cost</p>
                  <p className="text-white text-sm font-medium">${leak.cost.toFixed(0)}</p>
                </div>
              </div>

              {/* Repair Instructions */}
              <div className="p-2 bg-blue-500/10 rounded border border-blue-500/30">
                <p className="text-blue-400 text-xs font-semibold mb-1">Repair Instructions:</p>
                <p className="text-slate-300 text-xs">
                  {leak.severity === 'critical'
                    ? 'Immediate attention required. Shut down line if necessary. Replace damaged fitting.'
                    : leak.severity === 'medium'
                    ? 'Schedule repair within 24 hours. Check pipe connections and seals.'
                    : 'Routine maintenance. Tighten connections and monitor.'}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  onClick={() => onNavigate(leak)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  size="sm"
                >
                  <Navigation className="w-4 h-4 mr-2" />
                  Navigate
                </Button>
                {leak.status === 'pending' ? (
                  <Button
                    onClick={() => onUpdateStatus(leak.id, 'in-progress')}
                    variant="outline"
                    className="flex-1 border-orange-500/50 text-orange-400 hover:bg-orange-500/10"
                    size="sm"
                  >
                    <PlayCircle className="w-4 h-4 mr-2" />
                    Start Work
                  </Button>
                ) : leak.status === 'in-progress' ? (
                  <Button
                    onClick={() => onUpdateStatus(leak.id, 'resolved')}
                    variant="outline"
                    className="flex-1 border-green-500/50 text-green-400 hover:bg-green-500/10"
                    size="sm"
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Complete
                  </Button>
                ) : (
                  <Badge className="flex-1 justify-center bg-green-500/20 text-green-400 border-green-500/50">
                    <CheckCircle2 className="w-4 h-4 mr-1" />
                    Completed
                  </Badge>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
