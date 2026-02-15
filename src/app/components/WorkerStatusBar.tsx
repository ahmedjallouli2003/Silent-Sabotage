import { Activity, MapPin, CheckCircle2, Clock } from 'lucide-react';
import { Leak } from '../types';
import { Card } from './ui/card';

interface WorkerStatusBarProps {
  assignedLeaks: Leak[];
  currentLocation: string;
}

export function WorkerStatusBar({ assignedLeaks, currentLocation }: WorkerStatusBarProps) {
  const pending = assignedLeaks.filter(leak => leak.status === 'pending').length;
  const inProgress = assignedLeaks.filter(leak => leak.status === 'in-progress').length;
  const completed = assignedLeaks.filter(leak => leak.status === 'resolved').length;

  return (
    <Card className="bg-slate-800 border-slate-700 p-4 mb-6">
      <div className="grid grid-cols-4 gap-4">
        {/* Current Location */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <MapPin className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <p className="text-slate-400 text-xs">Current Location</p>
            <p className="text-white text-sm font-medium">{currentLocation}</p>
          </div>
        </div>

        {/* Pending */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-orange-500/20 rounded-lg">
            <Clock className="w-5 h-5 text-orange-400" />
          </div>
          <div>
            <p className="text-slate-400 text-xs">Pending</p>
            <p className="text-white text-2xl font-bold">{pending}</p>
          </div>
        </div>

        {/* In Progress */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <Activity className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <p className="text-slate-400 text-xs">In Progress</p>
            <p className="text-white text-2xl font-bold">{inProgress}</p>
          </div>
        </div>

        {/* Completed Today */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-500/20 rounded-lg">
            <CheckCircle2 className="w-5 h-5 text-green-400" />
          </div>
          <div>
            <p className="text-slate-400 text-xs">Completed Today</p>
            <p className="text-white text-2xl font-bold">{completed}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
