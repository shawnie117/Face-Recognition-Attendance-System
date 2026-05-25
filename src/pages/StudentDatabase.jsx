import React from 'react';
import { Search, Filter } from 'lucide-react';

export default function StudentDatabase() {
  const students = [
    { id: 1, name: 'Alex Mercer', class: 'BCA Sem - 3', regNo: '24112501', status: 'Present' },
    { id: 2, name: 'Ananya Rao', class: 'BCA Sem - 3', regNo: '24112502', status: 'Present' },
    { id: 3, name: 'David Miller', class: 'BCA Sem - 3', regNo: '24112503', status: 'Absent' },
    { id: 4, name: 'Jane Doe', class: 'BCA Sem - 3', regNo: '24112510', status: 'Present' },
    { id: 5, name: 'John Smith', class: 'BBA Sem - 3', regNo: '24112604', status: 'Absent' },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Student Database Management</h2>
          <p className="text-xs text-slate-400 mt-1">Review authenticated system rosters, check registration status, and verify metadata.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input type="text" placeholder="Search Name, RegNo..." className="bg-[#111827] border border-slate-800 text-xs rounded-xl pl-10 pr-4 py-2.5 w-64 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500" />
          </div>
        </div>
      </div>

      <div className="bg-[#111827] border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-[#161F30]/30 text-[11px] font-bold tracking-wider uppercase text-slate-400">
              <th className="py-4 px-6 w-28">Photo</th>
              <th className="py-4 px-6">Student Name</th>
              <th className="py-4 px-6">Class</th>
              <th className="py-4 px-6">RegNo</th>
              <th className="py-4 px-6 w-44">Attendance Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {students.map((student) => (
              <tr key={student.id} className="text-sm text-slate-300 hover:bg-slate-800/20 transition-colors">
                <td className="py-4 px-6">
                  <div className="h-9 w-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-semibold text-slate-300">
                    {student.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </td>
                <td className="py-4 px-6 font-medium text-slate-100">{student.name}</td>
                <td className="py-4 px-6 text-xs text-slate-400">{student.class}</td>
                <td className="py-4 px-6 font-mono text-xs text-slate-400">{student.regNo}</td>
                <td className="py-4 px-6">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${student.status === 'Present' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}>
                    {student.status}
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