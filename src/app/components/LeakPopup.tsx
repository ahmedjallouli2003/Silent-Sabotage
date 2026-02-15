import { Leak } from '../types';
import { X, MapPin, Activity, Zap, DollarSign, Cloud, Clock } from 'lucide-react';
import { Card } from './ui/card';

interface LeakPopupProps {
  leak: Leak;
  onClose: () => void;
}

export function LeakPopup({ leak, onClose }: LeakPopupProps) {
  const severityColors = {
    critical: 'text-red-400 bg-red-500/20 border-red-500/50',
    medium: 'text-orange-400 bg-orange-500/20 border-orange-500/50',
    minor: 'text-green-400 bg-green-500/20 border-green-500/50',
  };

  const formatTimestamp = (date: Date) => {
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Card className="absolute z-50 w-80 bg-slate-800 border-slate-700 p-4 shadow-xl">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-white font-semibold text-lg">{leak.id}</h3>
          <p className="text-slate-400 text-sm">Node: {leak.nodeId}</p>
        </div>
        <button
          onClick={onClose}
          className="p-1 text-slate-400 hover:text-white hover:bg-slate-700 rounded transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Severity Badge */}
      <div className="mb-4">
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${severityColors[leak.severity]}`}>
          {leak.severity.charAt(0).toUpperCase() + leak.severity.slice(1)} Severity
        </span>
      </div>

      {/* Location Info */}
      <div className="space-y-3 mb-4">
        <div className="flex items-start gap-2">
          <MapPin className="w-4 h-4 text-blue-400 mt-0.5" />
          <div>
            <p className="text-slate-400 text-xs">Location</p>
            <p className="text-white text-sm">{leak.location.section}</p>
            <p className="text-slate-300 text-xs">{leak.location.line} • {leak.location.height}</p>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="bg-slate-900 rounded-lg p-3 mb-4 border border-slate-700">
        <div className="flex items-center gap-2 mb-2">
          <Activity className="w-4 h-4 text-purple-400" />
          <p className="text-slate-400 text-xs font-medium">Sensor Metrics</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <p className="text-slate-500 text-xs">RMS</p>
            <p className="text-white text-sm font-medium">{leak.metrics.rms.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-slate-500 text-xs">ZCR</p>
            <p className="text-white text-sm font-medium">{leak.metrics.zcr}</p>
          </div>
          <div>
            <p className="text-slate-500 text-xs">Probability</p>
            <p className="text-white text-sm font-medium">{(leak.metrics.probability * 100).toFixed(0)}%</p>
          </div>
        </div>
      </div>

      {/* Impact Metrics */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between p-2 bg-slate-900 rounded border border-slate-700">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-orange-400" />
            <span className="text-slate-400 text-sm">Energy Loss</span>
          </div>
          <span className="text-white font-medium">{leak.energyLoss.toFixed(1)} kWh</span>
        </div>
        <div className="flex items-center justify-between p-2 bg-slate-900 rounded border border-slate-700">
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-yellow-400" />
            <span className="text-slate-400 text-sm">Estimated Cost</span>
          </div>
          <span className="text-white font-medium">${leak.cost.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between p-2 bg-slate-900 rounded border border-slate-700">
          <div className="flex items-center gap-2">
            <Cloud className="w-4 h-4 text-green-400" />
            <span className="text-slate-400 text-sm">CO₂ Equivalent</span>
          </div>
          <span className="text-white font-medium">{leak.co2.toFixed(1)} kg</span>
        </div>
      </div>

      {/* Timestamp */}
      <div className="flex items-center gap-2 text-slate-500 text-xs pt-2 border-t border-slate-700">
        <Clock className="w-3 h-3" />
        <span>Detected: {formatTimestamp(leak.timestamp)}</span>
      </div>
    </Card>
  );
}
