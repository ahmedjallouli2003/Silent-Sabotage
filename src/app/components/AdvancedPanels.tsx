import { TrendingUp, Battery, Wifi, Clock, Eye } from 'lucide-react';
import { Card } from './ui/card';
import { Node } from '../types';

interface AdvancedPanelsProps {
  nodes: Node[];
}

export function AdvancedPanels({ nodes }: AdvancedPanelsProps) {
  const criticalNodes = nodes.filter(node => node.battery < 50 || node.status === 'offline');

  const formatHeartbeat = (date: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
  };

  return (
    <div className="grid grid-cols-2 gap-6">
      {/* Predictive Leak Analysis */}
      <Card className="bg-slate-800 border-slate-700 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <TrendingUp className="w-5 h-5 text-purple-400" />
            </div>
            <h3 className="text-white font-semibold">Predictive Analysis</h3>
          </div>
        </div>

        <div className="space-y-3">
          <div className="p-3 bg-slate-900 rounded-lg border border-purple-500/30">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-white text-sm font-medium">High Risk Zone Detected</p>
                <p className="text-slate-400 text-xs">Assembly Line A - Section 3</p>
              </div>
              <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded border border-purple-500/30">
                85% Prob.
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Clock className="w-3 h-3" />
              <span>Predicted in next 48 hours</span>
            </div>
          </div>

          <div className="p-3 bg-slate-900 rounded-lg border border-purple-500/30">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-white text-sm font-medium">Potential Weak Point</p>
                <p className="text-slate-400 text-xs">Welding Station B - Main Line</p>
              </div>
              <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded border border-purple-500/30">
                72% Prob.
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Clock className="w-3 h-3" />
              <span>Predicted in next 5 days</span>
            </div>
          </div>

          <div className="p-3 bg-slate-900 rounded-lg border border-blue-500/30">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-white text-sm font-medium">Increasing Pressure Pattern</p>
                <p className="text-slate-400 text-xs">Paint Shop C - Loop 2</p>
              </div>
              <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded border border-blue-500/30">
                64% Prob.
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Clock className="w-3 h-3" />
              <span>Predicted in next 7 days</span>
            </div>
          </div>
        </div>

        {/* AR/VR Guidance Placeholder */}
        <div className="mt-4 p-3 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg border border-blue-500/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-blue-400" />
              <span className="text-white text-sm font-medium">AR/VR Maintenance Mode</span>
            </div>
            <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded transition-colors">
              Launch
            </button>
          </div>
          <p className="text-slate-400 text-xs mt-1">Visualize leak locations in 3D space</p>
        </div>
      </Card>

      {/* Node Health Monitoring */}
      <Card className="bg-slate-800 border-slate-700 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <Wifi className="w-5 h-5 text-green-400" />
            </div>
            <h3 className="text-white font-semibold">Node Health Status</h3>
          </div>
          <span className="text-slate-400 text-xs">{nodes.length} Active Nodes</span>
        </div>

        <div className="space-y-2 max-h-[300px] overflow-y-auto">
          {/* Show critical nodes first */}
          {criticalNodes.length > 0 && (
            <>
              <p className="text-slate-400 text-xs font-semibold mb-2">⚠️ Attention Required</p>
              {criticalNodes.map((node) => (
                <div key={node.id} className="p-3 bg-slate-900 rounded-lg border border-orange-500/30">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        node.status === 'online' ? 'bg-green-500' : 
                        node.status === 'warning' ? 'bg-orange-500' : 'bg-red-500'
                      }`}></div>
                      <span className="text-white text-sm font-medium">{node.id}</span>
                    </div>
                    <span className="text-slate-400 text-xs">{formatHeartbeat(node.lastHeartbeat)}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <Battery className={`w-4 h-4 ${
                      node.battery > 50 ? 'text-green-400' : 
                      node.battery > 20 ? 'text-orange-400' : 'text-red-400'
                    }`} />
                    <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all ${
                          node.battery > 50 ? 'bg-green-500' : 
                          node.battery > 20 ? 'bg-orange-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${node.battery}%` }}
                      />
                    </div>
                    <span className="text-slate-400 text-xs w-10 text-right">{node.battery}%</span>
                  </div>
                  {node.battery < 50 && (
                    <p className="text-orange-400 text-xs mt-1">⚠️ Low battery - Replace soon</p>
                  )}
                </div>
              ))}
            </>
          )}

          {/* Healthy nodes */}
          {nodes.filter(node => node.battery >= 50 && node.status === 'online').length > 0 && (
            <>
              <p className="text-slate-400 text-xs font-semibold mb-2 mt-3">✓ Healthy Nodes</p>
              {nodes
                .filter(node => node.battery >= 50 && node.status === 'online')
                .slice(0, 3)
                .map((node) => (
                  <div key={node.id} className="p-3 bg-slate-900 rounded-lg border border-slate-700">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="text-white text-sm font-medium">{node.id}</span>
                      </div>
                      <span className="text-slate-400 text-xs">{formatHeartbeat(node.lastHeartbeat)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Battery className="w-4 h-4 text-green-400" />
                      <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-500 transition-all"
                          style={{ width: `${node.battery}%` }}
                        />
                      </div>
                      <span className="text-slate-400 text-xs w-10 text-right">{node.battery}%</span>
                    </div>
                  </div>
              ))}
            </>
          )}
        </div>
      </Card>
    </div>
  );
}