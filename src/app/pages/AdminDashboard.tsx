import { useState, useMemo } from 'react';
import { Header } from '../components/Header';
import { KPIPanel } from '../components/KPIPanel';
import { MapArea } from '../components/MapArea';
import { LeaksTable } from '../components/LeaksTable';
import { FiltersControls } from '../components/FiltersControls';
import { AdvancedPanels } from '../components/AdvancedPanels';
import { Footer } from '../components/Footer';
import { mockLeaks, mockTrendData, mockNodes } from '../mockData';
import { SeverityLevel, KPIMetrics } from '../types';

export function AdminDashboard() {
  const [selectedSection, setSelectedSection] = useState('all');
  const [selectedSeverity, setSelectedSeverity] = useState<SeverityLevel | 'all'>('all');
  const [selectedTimeline, setSelectedTimeline] = useState('30d');

  // Calculate KPI metrics from leak data
  const kpiMetrics: KPIMetrics = useMemo(() => {
    const activeLeaks = mockLeaks.filter(leak => leak.status !== 'resolved');
    return {
      totalLeaks: activeLeaks.length,
      energyLost: activeLeaks.reduce((sum, leak) => sum + leak.energyLoss, 0),
      estimatedCost: activeLeaks.reduce((sum, leak) => sum + leak.cost, 0),
      co2Emissions: activeLeaks.reduce((sum, leak) => sum + leak.co2, 0),
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Header />
      
      <main className="flex-1 p-6 overflow-hidden">
        <div className="h-full flex flex-col gap-6">
          {/* Main Dashboard Grid */}
          <div className="flex-1 grid grid-cols-12 gap-6 min-h-0">
            {/* Left - KPI Panel */}
            <div className="col-span-3 overflow-y-auto">
              <KPIPanel metrics={kpiMetrics} trendData={mockTrendData} />
            </div>

            {/* Center - Map Area */}
            <div className="col-span-6">
              <MapArea 
                leaks={mockLeaks.filter(leak => leak.status !== 'resolved')} 
                nodes={mockNodes}
                selectedSeverity={selectedSeverity}
              />
            </div>

            {/* Right - Leaks Table */}
            <div className="col-span-3 overflow-hidden">
              <LeaksTable 
                leaks={mockLeaks.filter(leak => leak.status !== 'resolved')} 
                selectedSeverity={selectedSeverity}
              />
            </div>
          </div>

          {/* Filters and Controls */}
          <div>
            <FiltersControls
              selectedSection={selectedSection}
              onSectionChange={setSelectedSection}
              selectedSeverity={selectedSeverity}
              onSeverityChange={setSelectedSeverity}
              selectedTimeline={selectedTimeline}
              onTimelineChange={setSelectedTimeline}
            />
          </div>

          {/* Advanced Panels */}
          <div>
            <AdvancedPanels nodes={mockNodes} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
