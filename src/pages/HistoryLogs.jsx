import React from 'react';
import { Search } from 'lucide-react';

export default function HistoryLogs() {
  const logs = [
    { timestamp: 'May 17, 2026 - 10:15 AM', faculty: 'Prof. KT Thomas', activity: 'BCA Sem - 3 | Captures 19/25 students successfully verified.', status: 'Success', statusColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
    { timestamp: 'May 15, 2026 - 9:15 AM', faculty: 'Dr. Savitri', activity: 'Changed Status of Reg no- 24112510 from Absent (Red) to Present (Green)', status: 'Modified', statusColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    { timestamp: 'May 10, 2026 - 14:45 PM', faculty: 'Dr. Vijayalakshmi', activity: 'Manual review required for low-confidence face matches.', status: 'Review Required', statusColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
    { timestamp: 'May 6, 2026 - 13:30 PM', faculty: 'Prof. Alwin Joseph', activity: 'Failed to Push attendance of BBA Sem-3', status: 'Critical Error', statusColor: 'bg-rose-500/10 text-rose-400 border-rose-500/20' }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Attendance Audit History</h2>
          <p className="text-xs text-slate-400 mt-1">System trace records cataloging multi-faculty biometric verifications.</p>
        </div>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Search by Faculty..." className="bg-[#111827] border border-slate-800 text-xs rounded-xl pl-10 pr-4 py-2.5 w-64 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500" />
        </div>
      </div>

      <div className="bg-[#111827] border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-[#161F30]/30 text-[11px] font-bold tracking-wider uppercase text-slate-400">
              <th className="py-4 px-6 w-1/4">Timestamps</th>
              <th className="py-4 px-6 w-1/5">Faculty</th>
              <th className="py-4 px-6 w-2/5">Activity Status</th>
              <th className="py-4 px-6 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {logs.map((log, index) => (
              <tr key={index} className="text-xs text-slate-300 hover:bg-slate-800/20 transition-colors">
                <td className="py-4 px-6 text-slate-400 font-mono">{log.timestamp}</td>
                <td className="py-4 px-6 font-medium text-slate-200">{log.faculty}</td>
                <td className="py-4 px-6 text-slate-400 max-w-sm">{log.activity}</td>
                <td className="py-4 px-6 text-right">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium border ${log.statusColor}`}>
                    {log.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}