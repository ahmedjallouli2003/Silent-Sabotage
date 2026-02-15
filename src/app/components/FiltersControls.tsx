import { FileDown, FileText, Filter, Calendar } from 'lucide-react';
import { SeverityLevel } from '../types';
import { Button } from './ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Card } from './ui/card';

interface FiltersControlsProps {
  selectedSection: string;
  onSectionChange: (section: string) => void;
  selectedSeverity: SeverityLevel | 'all';
  onSeverityChange: (severity: SeverityLevel | 'all') => void;
  selectedTimeline: string;
  onTimelineChange: (timeline: string) => void;
}

export function FiltersControls({
  selectedSection,
  onSectionChange,
  selectedSeverity,
  onSeverityChange,
  selectedTimeline,
  onTimelineChange,
}: FiltersControlsProps) {
  const severityButtons: Array<{ value: SeverityLevel | 'all'; label: string; color: string }> = [
    { value: 'all', label: 'All Leaks', color: 'bg-slate-600 hover:bg-slate-500 text-white' },
    { value: 'critical', label: 'Critical', color: 'bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/50' },
    { value: 'medium', label: 'Medium', color: 'bg-orange-500/20 hover:bg-orange-500/30 text-orange-400 border border-orange-500/50' },
    { value: 'minor', label: 'Minor', color: 'bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/50' },
  ];

  const handleExportPDF = () => {
    // Mock export functionality
    alert('Exporting report as PDF...');
  };

  const handleGenerateReport = () => {
    // Mock report generation
    alert('Generating comprehensive report...');
  };

  return (
    <Card className="bg-slate-800 border-slate-700 p-4">
      <div className="flex flex-wrap items-center gap-4">
        {/* Factory/Section Selector */}
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <Select value={selectedSection} onValueChange={onSectionChange}>
            <SelectTrigger className="w-48 bg-slate-900 border-slate-700 text-white">
              <SelectValue placeholder="Select section" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-slate-700">
              <SelectItem value="all" className="text-white focus:bg-slate-800">
                All Sections
              </SelectItem>
              <SelectItem value="assembly-a" className="text-white focus:bg-slate-800">
                Assembly Line A
              </SelectItem>
              <SelectItem value="welding-b" className="text-white focus:bg-slate-800">
                Welding Station B
              </SelectItem>
              <SelectItem value="paint-c" className="text-white focus:bg-slate-800">
                Paint Shop C
              </SelectItem>
              <SelectItem value="quality-d" className="text-white focus:bg-slate-800">
                Quality Control D
              </SelectItem>
              <SelectItem value="packaging-e" className="text-white focus:bg-slate-800">
                Packaging Area E
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Severity Filter Buttons */}
        <div className="flex items-center gap-2">
          {severityButtons.map((btn) => (
            <button
              key={btn.value}
              onClick={() => onSeverityChange(btn.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${btn.color} ${
                selectedSeverity === btn.value ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-slate-900' : ''
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Timeline Selector */}
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-slate-400" />
          <Select value={selectedTimeline} onValueChange={onTimelineChange}>
            <SelectTrigger className="w-40 bg-slate-900 border-slate-700 text-white">
              <SelectValue placeholder="Timeline" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-slate-700">
              <SelectItem value="24h" className="text-white focus:bg-slate-800">
                Last 24 Hours
              </SelectItem>
              <SelectItem value="7d" className="text-white focus:bg-slate-800">
                Last 7 Days
              </SelectItem>
              <SelectItem value="30d" className="text-white focus:bg-slate-800">
                Last 30 Days
              </SelectItem>
              <SelectItem value="90d" className="text-white focus:bg-slate-800">
                Last 90 Days
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1"></div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={handleExportPDF}
            className="bg-slate-900 hover:bg-slate-700 text-white border-slate-700"
          >
            <FileDown className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          <Button
            onClick={handleGenerateReport}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <FileText className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>
    </Card>
  );
}
