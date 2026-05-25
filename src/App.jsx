import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TakeAttendance from './pages/TakeAttendance';
import StudentDatabase from './pages/StudentDatabase';
import HistoryLogs from './pages/HistoryLogs';

export default function App() {
  const [activeTab, setActiveTab] = useState('take-attendance');

  return (
    <div className="flex h-screen bg-[#0B0F19] text-slate-200 font-sans overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-y-auto bg-gradient-to-b from-[#0F172A] to-[#0B0F19] p-8">
        {activeTab === 'take-attendance' && <TakeAttendance />}
        {activeTab === 'student-database' && <StudentDatabase />}
        {activeTab === 'history-logs' && <HistoryLogs />}
      </main>
    </div>
  );
}