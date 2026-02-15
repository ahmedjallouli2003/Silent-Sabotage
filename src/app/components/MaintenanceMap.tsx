import { useState } from 'react';
import { ZoomIn, ZoomOut, Maximize2, Navigation } from 'lucide-react';
import { Leak, SeverityLevel } from '../types';
import { WorkerLocation } from '../maintenanceData';
import { LeakPopup } from './LeakPopup';
import { Card } from './ui/card';

interface MaintenanceMapProps {
  assignedLeaks: Leak[];
  workerLocation: WorkerLocation;
  onLeakClick?: (leak: Leak) => void;
}

export function MaintenanceMap({ assignedLeaks, workerLocation, onLeakClick }: MaintenanceMapProps) {
  const [selectedLeak, setSelectedLeak] = useState<Leak | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 0) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.2, 2));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.2, 0.5));
  };

  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const getSeverityColor = (severity: SeverityLevel) => {
    switch (severity) {
      case 'critical':
        return '#ef4444';
      case 'medium':
        return '#f97316';
      case 'minor':
        return '#22c55e';
    }
  };

  const handleLeakClick = (leak: Leak) => {
    setSelectedLeak(leak);
    onLeakClick?.(leak);
  };

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between px-2">
        <div>
          <h2 className="text-white text-lg font-semibold">Factory Floor - Assigned Leaks</h2>
          <p className="text-slate-400 text-sm">Your current location: {workerLocation.section}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleZoomOut}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 transition-colors"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={handleZoomIn}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 transition-colors"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={handleReset}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 transition-colors"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <Card className="bg-slate-800 border-slate-700 flex-1 relative overflow-hidden cursor-move">
        <div
          className="w-full h-full relative"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <svg
            className="w-full h-full"
            viewBox="0 0 800 600"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: 'center center',
              transition: isDragging ? 'none' : 'transform 0.2s ease-out',
            }}
          >
            {/* Background grid */}
            <defs>
              <pattern id="maintenance-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#334155" strokeWidth="0.5" />
              </pattern>
              
              {/* Gradient for worker location */}
              <radialGradient id="worker-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="800" height="600" fill="#1e293b" />
            <rect width="800" height="600" fill="url(#maintenance-grid)" />

            {/* Factory sections */}
            <rect x="50" y="50" width="300" height="200" fill="#0f172a" stroke="#475569" strokeWidth="2" />
            <text x="200" y="80" fill="#94a3b8" fontSize="14" textAnchor="middle">Assembly Line A</text>

            <rect x="400" y="50" width="350" height="200" fill="#0f172a" stroke="#475569" strokeWidth="2" />
            <text x="575" y="80" fill="#94a3b8" fontSize="14" textAnchor="middle">Welding Station B</text>

            <rect x="50" y="300" width="300" height="250" fill="#0f172a" stroke="#475569" strokeWidth="2" />
            <text x="200" y="330" fill="#94a3b8" fontSize="14" textAnchor="middle">Paint Shop C</text>

            <rect x="400" y="300" width="350" height="250" fill="#0f172a" stroke="#475569" strokeWidth="2" />
            <text x="575" y="330" fill="#94a3b8" fontSize="14" textAnchor="middle">Packaging Area E</text>

            {/* Pipeline network */}
            <g stroke="#64748b" strokeWidth="3" fill="none">
              <path d="M 100 150 L 350 150" strokeDasharray="5,5" />
              <path d="M 450 150 L 700 150" strokeDasharray="5,5" />
              <path d="M 100 425 L 350 425" strokeDasharray="5,5" />
              <path d="M 450 425 L 700 425" strokeDasharray="5,5" />
              <path d="M 200 150 L 200 425" strokeDasharray="5,5" />
              <path d="M 575 150 L 575 425" strokeDasharray="5,5" />
              <path d="M 200 200 L 300 200" strokeDasharray="3,3" />
              <path d="M 575 200 L 650 200" strokeDasharray="3,3" />
              <path d="M 200 375 L 300 375" strokeDasharray="3,3" />
              <path d="M 475 375 L 575 375" strokeDasharray="3,3" />
            </g>

            {/* Worker location with glow effect */}
            <g>
              {/* Glow background */}
              <circle
                cx={workerLocation.x}
                cy={workerLocation.y}
                r="40"
                fill="url(#worker-glow)"
              />
              {/* Pulsing ring */}
              <circle
                cx={workerLocation.x}
                cy={workerLocation.y}
                r="25"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2"
                opacity="0.5"
                className="animate-ping"
                style={{ animationDuration: '2s' }}
              />
              {/* Worker marker */}
              <circle
                cx={workerLocation.x}
                cy={workerLocation.y}
                r="15"
                fill="#3b82f6"
                stroke="#ffffff"
                strokeWidth="3"
              />
              {/* Navigation icon */}
              <g transform={`translate(${workerLocation.x - 6}, ${workerLocation.y - 6})`}>
                <Navigation className="w-3 h-3 text-white" fill="white" />
              </g>
              {/* Worker label */}
              <text
                x={workerLocation.x}
                y={workerLocation.y + 35}
                fill="#3b82f6"
                fontSize="12"
                fontWeight="600"
                textAnchor="middle"
              >
                YOU
              </text>
            </g>

            {/* Assigned leak markers */}
            {assignedLeaks.map((leak) => (
              <g key={leak.id}>
                {/* Distance line from worker to leak */}
                <line
                  x1={workerLocation.x}
                  y1={workerLocation.y}
                  x2={leak.position.x}
                  y2={leak.position.y}
                  stroke="#475569"
                  strokeWidth="1"
                  strokeDasharray="4,4"
                  opacity="0.5"
                />
                
                {/* Pulsing circle effect */}
                <circle
                  cx={leak.position.x}
                  cy={leak.position.y}
                  r="20"
                  fill={getSeverityColor(leak.severity)}
                  opacity="0.2"
                  className="animate-ping"
                  style={{ animationDuration: '2s' }}
                />
                
                {/* Main marker */}
                <circle
                  cx={leak.position.x}
                  cy={leak.position.y}
                  r="12"
                  fill={getSeverityColor(leak.severity)}
                  stroke="#ffffff"
                  strokeWidth="2"
                  className="cursor-pointer hover:r-14 transition-all"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLeakClick(leak);
                  }}
                />
                
                {/* Warning icon */}
                <text
                  x={leak.position.x}
                  y={leak.position.y + 5}
                  fill="#ffffff"
                  fontSize="12"
                  fontWeight="bold"
                  textAnchor="middle"
                  className="pointer-events-none"
                >
                  !
                </text>
                
                {/* Leak ID label */}
                <text
                  x={leak.position.x}
                  y={leak.position.y - 20}
                  fill={getSeverityColor(leak.severity)}
                  fontSize="10"
                  fontWeight="600"
                  textAnchor="middle"
                  className="pointer-events-none"
                >
                  {leak.id}
                </text>
              </g>
            ))}
          </svg>

          {/* Leak popup */}
          {selectedLeak && (
            <div
              style={{
                position: 'absolute',
                left: `${50 + (selectedLeak.position.x / 800) * 100}%`,
                top: `${20 + (selectedLeak.position.y / 600) * 80}%`,
                transform: 'translate(-50%, -100%)',
              }}
            >
              <LeakPopup leak={selectedLeak} onClose={() => setSelectedLeak(null)} />
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-slate-900/90 border border-slate-700 rounded-lg p-3">
          <p className="text-slate-300 text-xs font-semibold mb-2">Legend</p>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500 border-2 border-white"></div>
              <span className="text-slate-400 text-xs">Your Location</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-slate-400 text-xs">Critical Leak</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span className="text-slate-400 text-xs">Medium Leak</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-slate-400 text-xs">Minor Leak</span>
            </div>
          </div>
        </div>

        {/* Zoom indicator */}
        <div className="absolute top-4 right-4 bg-slate-900/90 border border-slate-700 rounded-lg px-3 py-1">
          <span className="text-slate-400 text-xs">Zoom: {(zoom * 100).toFixed(0)}%</span>
        </div>
      </Card>
    </div>
  );
}
