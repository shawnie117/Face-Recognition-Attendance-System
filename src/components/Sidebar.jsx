import React from 'react';
import { Camera, Database, History } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-72 bg-[#111827] border-r border-slate-800 flex flex-col justify-between shrink-0 h-full">
      <div>
        {/* Branding header area */}
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/20 shrink-0">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-white tracking-wide text-sm leading-none">CHRONOS AI</h1>
              <p className="text-[11px] text-slate-500 font-medium mt-1">Attendance Management</p>
            </div>
          </div>
        </div>

        {/* Navigation panel */}
        <nav className="p-4 space-y-1.5">
          <button
            onClick={() => setActiveTab('take-attendance')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeTab === 'take-attendance'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/15'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>Take Attendance</span>
          </button>

          <button
            onClick={() => setActiveTab('student-database')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeTab === 'student-database'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/15'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Student Database</span>
          </button>

          <button
            onClick={() => setActiveTab('history-logs')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeTab === 'history-logs'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/15'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <History className="w-4 h-4" />
            <span>History Logs</span>
          </button>
        </nav>
      </div>

      <div className="p-4 border-t border-slate-800 bg-[#0d131f]">
        <div className="flex items-center gap-3 px-2 py-1">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs text-slate-400 font-medium">Biometric Camera Online</span>
        </div>
      </div>
    </aside>
  );
}