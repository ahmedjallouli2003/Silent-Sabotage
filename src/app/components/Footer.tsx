export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-700 px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <p className="text-slate-400 text-sm">
            © 2026 AirWatch Pro. All rights reserved.
          </p>
          <p className="text-slate-500 text-xs">
            Version 2.4.1
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-slate-400 text-sm">System Online</span>
          </div>
          <div className="h-4 w-px bg-slate-700"></div>
          <div className="text-slate-400 text-sm">
            Connected Sensors: <span className="text-white font-medium">247</span>
          </div>
          <div className="h-4 w-px bg-slate-700"></div>
          <div className="text-slate-400 text-sm">
            Last Update: <span className="text-white font-medium">2 sec ago</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
