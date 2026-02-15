import { useState } from 'react';
import { ArrowUpDown, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { Leak, SeverityLevel } from '../types';
import { Card } from './ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Badge } from './ui/badge';

interface LeaksTableProps {
  leaks: Leak[];
  selectedSeverity: SeverityLevel | 'all';
}

type SortField = 'id' | 'severity' | 'energyLoss' | 'timestamp';
type SortOrder = 'asc' | 'desc';

export function LeaksTable({ leaks, selectedSeverity }: LeaksTableProps) {
  const [sortField, setSortField] = useState<SortField>('severity');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const filteredLeaks = selectedSeverity === 'all' 
    ? leaks 
    : leaks.filter(leak => leak.severity === selectedSeverity);

  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const getSeverityOrder = (severity: SeverityLevel): number => {
    switch (severity) {
      case 'critical': return 3;
      case 'medium': return 2;
      case 'minor': return 1;
    }
  };

  const sortedLeaks = [...filteredLeaks].sort((a, b) => {
    let comparison = 0;
    
    switch (sortField) {
      case 'id':
        comparison = a.id.localeCompare(b.id);
        break;
      case 'severity':
        comparison = getSeverityOrder(a.severity) - getSeverityOrder(b.severity);
        break;
      case 'energyLoss':
        comparison = a.energyLoss - b.energyLoss;
        break;
      case 'timestamp':
        comparison = a.timestamp.getTime() - b.timestamp.getTime();
        break;
    }

    return sortOrder === 'asc' ? comparison : -comparison;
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

  const getStatusIcon = (status: Leak['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-slate-400" />;
      case 'in-progress':
        return <AlertCircle className="w-4 h-4 text-blue-400" />;
      case 'resolved':
        return <CheckCircle2 className="w-4 h-4 text-green-400" />;
    }
  };

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between px-2">
        <div>
          <h2 className="text-white text-lg font-semibold">Active Leaks</h2>
          <p className="text-slate-400 text-sm">{filteredLeaks.length} detected</p>
        </div>
      </div>

      <Card className="bg-slate-800 border-slate-700 flex-1 overflow-hidden flex flex-col">
        <div className="overflow-auto flex-1">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-700 hover:bg-slate-800">
                <TableHead 
                  className="text-slate-400 cursor-pointer hover:text-white"
                  onClick={() => handleSort('id')}
                >
                  <div className="flex items-center gap-1">
                    Leak ID
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
                <TableHead className="text-slate-400">Node</TableHead>
                <TableHead 
                  className="text-slate-400 cursor-pointer hover:text-white"
                  onClick={() => handleSort('severity')}
                >
                  <div className="flex items-center gap-1">
                    Severity
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
                <TableHead className="text-slate-400">Location</TableHead>
                <TableHead 
                  className="text-slate-400 cursor-pointer hover:text-white"
                  onClick={() => handleSort('energyLoss')}
                >
                  <div className="flex items-center gap-1">
                    Energy
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
                <TableHead className="text-slate-400">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedLeaks.map((leak) => (
                <TableRow 
                  key={leak.id} 
                  className={`border-slate-700 hover:bg-slate-700/50 cursor-pointer ${
                    leak.severity === 'critical' ? 'bg-red-500/5' : ''
                  }`}
                >
                  <TableCell className="font-medium text-white">
                    {leak.id}
                  </TableCell>
                  <TableCell className="text-slate-300 text-sm">
                    {leak.nodeId}
                  </TableCell>
                  <TableCell>
                    {getSeverityBadge(leak.severity)}
                  </TableCell>
                  <TableCell className="text-slate-300 text-sm">
                    <div>
                      <div>{leak.location.section}</div>
                      <div className="text-xs text-slate-500">{leak.location.line}</div>
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-300 text-sm">
                    {leak.energyLoss.toFixed(1)} kWh
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(leak.status)}
                      <span className="text-slate-300 text-sm capitalize">
                        {leak.status.replace('-', ' ')}
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
