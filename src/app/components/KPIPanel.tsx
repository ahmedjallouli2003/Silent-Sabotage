import { TrendingUp, TrendingDown, Zap, DollarSign, Cloud, AlertTriangle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from './ui/card';
import { KPIMetrics, TrendDataPoint } from '../types';

interface KPIPanelProps {
  metrics: KPIMetrics;
  trendData: TrendDataPoint[];
}

export function KPIPanel({ metrics, trendData }: KPIPanelProps) {
  const activeLeaks = metrics.totalLeaks;
  const leakTrend = trendData[trendData.length - 1]?.leaks > trendData[trendData.length - 7]?.leaks ? 'up' : 'down';

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-white text-lg font-semibold px-2">Key Performance Indicators</h2>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-3">
        {/* Total Active Leaks */}
        <Card className="bg-slate-800 border-slate-700 p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm">Total Active Leaks</p>
              <div className="flex items-baseline gap-2 mt-1">
                <h3 className="text-3xl font-bold text-white">{activeLeaks}</h3>
                <span className={`flex items-center text-xs ${leakTrend === 'up' ? 'text-red-400' : 'text-green-400'}`}>
                  {leakTrend === 'up' ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  {leakTrend === 'up' ? '+12%' : '-8%'}
                </span>
              </div>
              <div className="flex gap-2 mt-2">
                <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-red-500/20 text-red-400 border border-red-500/30">
                  2 Critical
                </span>
                <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-orange-500/20 text-orange-400 border border-orange-500/30">
                  3 Medium
                </span>
                <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-green-500/20 text-green-400 border border-green-500/30">
                  2 Minor
                </span>
              </div>
            </div>
            <div className="p-3 bg-red-500/20 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
          </div>
        </Card>

        {/* Energy Lost */}
        <Card className="bg-slate-800 border-slate-700 p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm">Energy Lost</p>
              <h3 className="text-2xl font-bold text-white mt-1">
                {metrics.energyLost.toFixed(1)} <span className="text-lg font-normal text-slate-400">kWh</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">Last 24 hours</p>
            </div>
            <div className="p-3 bg-orange-500/20 rounded-lg">
              <Zap className="w-6 h-6 text-orange-400" />
            </div>
          </div>
        </Card>

        {/* Estimated Cost */}
        <Card className="bg-slate-800 border-slate-700 p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm">Estimated Cost</p>
              <h3 className="text-2xl font-bold text-white mt-1">
                ${metrics.estimatedCost.toLocaleString()} <span className="text-lg font-normal text-slate-400">/day</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">Potential savings</p>
            </div>
            <div className="p-3 bg-yellow-500/20 rounded-lg">
              <DollarSign className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </Card>

        {/* CO₂ Emissions */}
        <Card className="bg-slate-800 border-slate-700 p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm">CO₂ Emissions</p>
              <h3 className="text-2xl font-bold text-white mt-1">
                {metrics.co2Emissions.toFixed(1)} <span className="text-lg font-normal text-slate-400">kg</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">Environmental impact</p>
            </div>
            <div className="p-3 bg-green-500/20 rounded-lg">
              <Cloud className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </Card>
      </div>

      {/* Historical Trend Graph */}
      <Card className="bg-slate-800 border-slate-700 p-4">
        <h3 className="text-white text-sm font-semibold mb-4">Leak Detection Trend (30 Days)</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis 
              dataKey="date" 
              stroke="#94a3b8" 
              style={{ fontSize: '12px' }}
              tick={{ fill: '#94a3b8' }}
            />
            <YAxis 
              stroke="#94a3b8" 
              style={{ fontSize: '12px' }}
              tick={{ fill: '#94a3b8' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '8px',
                color: '#fff',
              }}
            />
            <Line 
              type="monotone" 
              dataKey="leaks" 
              stroke="#3b82f6" 
              strokeWidth={2}
              dot={{ fill: '#3b82f6', r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
