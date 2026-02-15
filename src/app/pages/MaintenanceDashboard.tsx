import { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { MaintenanceMap } from '../components/MaintenanceMap';
import { AssignedLeaksPanel } from '../components/AssignedLeaksPanel';
import { WorkerStatusBar } from '../components/WorkerStatusBar';
import { Footer } from '../components/Footer';
import { mockAssignedLeaks, mockWorkerLocation, sortLeaksByProximity } from '../maintenanceData';
import { Leak } from '../types';
import { toast } from 'sonner';
import { AlertCircle, CheckCircle2, Info, Eye } from 'lucide-react';
import { Button } from '../components/ui/button';

export function MaintenanceDashboard() {
  const [assignedLeaks, setAssignedLeaks] = useState(mockAssignedLeaks);
  const [workerLocation] = useState(mockWorkerLocation);

  // Simulate real-time notifications for nearby leaks
  useEffect(() => {
    // Show welcome notification
    toast.success('Welcome back!', {
      description: 'You have 3 assigned leaks in your area.',
      icon: <Info className="w-5 h-5" />,
    });

    // Simulate a new leak notification after 5 seconds
    const timer = setTimeout(() => {
      const criticalLeak = assignedLeaks.find(leak => leak.severity === 'critical');
      if (criticalLeak) {
        toast.error('Critical Leak Nearby!', {
          description: `${criticalLeak.id} detected at ${criticalLeak.location.section}. Immediate attention required.`,
          icon: <AlertCircle className="w-5 h-5" />,
          duration: 10000,
        });
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [assignedLeaks]);

  const handleNavigate = (leak: Leak) => {
    toast.info('Navigation Started', {
      description: `Navigating to ${leak.id} at ${leak.location.section}`,
      icon: <Info className="w-5 h-5" />,
    });
  };

  const handleUpdateStatus = (leakId: string, status: Leak['status']) => {
    setAssignedLeaks(prev =>
      prev.map(leak =>
        leak.id === leakId ? { ...leak, status } : leak
      )
    );

    const leak = assignedLeaks.find(l => l.id === leakId);
    if (leak) {
      if (status === 'in-progress') {
        toast.info('Work Started', {
          description: `You are now working on ${leakId}`,
          icon: <Info className="w-5 h-5" />,
        });
      } else if (status === 'resolved') {
        toast.success('Leak Resolved!', {
          description: `${leakId} has been marked as completed. Great work!`,
          icon: <CheckCircle2 className="w-5 h-5" />,
        });
      }
    }
  };

  const handleLeakClick = (leak: Leak) => {
    // This could trigger additional actions when clicking on map
    console.log('Leak clicked:', leak);
  };

  const handleARMode = () => {
    toast.info('AR Mode', {
      description: 'AR visualization mode will be available soon. Connect your AR device to view leaks in 3D space.',
      icon: <Eye className="w-5 h-5" />,
      duration: 5000,
    });
  };

  const sortedLeaks = sortLeaksByProximity(assignedLeaks, workerLocation);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Header />
      
      <main className="flex-1 p-6 overflow-hidden">
        <div className="h-full flex flex-col gap-6">
          {/* Status Bar */}
          <WorkerStatusBar 
            assignedLeaks={assignedLeaks}
            currentLocation={workerLocation.section}
          />

          {/* AR Mode Button */}
          <div className="flex justify-end">
            <Button
              onClick={handleARMode}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
            >
              <Eye className="w-4 h-4 mr-2" />
              Launch AR Visualization
            </Button>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex gap-6 min-h-0">
            {/* Main Map Area - Takes most of the space */}
            <div className="flex-1">
              <MaintenanceMap 
                assignedLeaks={assignedLeaks}
                workerLocation={workerLocation}
                onLeakClick={handleLeakClick}
              />
            </div>

            {/* Right Sidebar - Assigned Leaks Panel */}
            <div className="w-96 overflow-hidden">
              <AssignedLeaksPanel 
                leaks={sortedLeaks}
                workerLocation={workerLocation}
                onNavigate={handleNavigate}
                onUpdateStatus={handleUpdateStatus}
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}