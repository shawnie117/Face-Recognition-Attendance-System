import React, { useState, useRef, useEffect } from 'react';
import { Camera, ArrowRight, RefreshCw, CheckCircle, ShieldCheck } from 'lucide-react';

// Mock relational database matrix for your college structure
const collegeDatabase = {
  departments: {
    "Computer Science": {
      classes: ["BCA Sem - 3", "BCA Sem - 5", "MSc CS Sem - 1"],
      faculty: {
        "BCA Sem - 3": ["Prof. KT Thomas", "Dr. Savitri", "Dr. Vijayalakshmi"],
        "BCA Sem - 5": ["Prof. Alwin Joseph", "Dr. Savitri"],
        "MSc CS Sem - 1": ["Prof. KT Thomas", "Dr. Vijayalakshmi"]
      }
    },
    "Management Studies": {
      classes: ["BBA Sem - 1", "BBA Sem - 3"],
      faculty: {
        "BBA Sem - 1": ["Prof. Alwin Joseph", "Dr. Rajesh Anand"],
        "BBA Sem - 3": ["Prof. Alwin Joseph", "Prof. KT Thomas"]
      }
    }
  }
};

export default function TakeAttendance() {
  // Navigation & workflow states
  const [isInitialized, setIsInitialized] = useState(false);
  const [isCaptured, setIsCaptured] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Dropdown form selection tracking state
  const [selection, setSelection] = useState({
    department: '',
    classProgram: '',
    facultyName: '',
    subjectTitle: ''
  });

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const canvasRef = useRef(null);
  const [capturedImage, setCapturedImage] = useState(null);

  // Handle cascading dropdown state resets
  const handleDeptChange = (e) => {
    setSelection({
      department: e.target.value,
      classProgram: '',
      facultyName: '',
      subjectTitle: selection.subjectTitle
    });
  };

  const handleClassChange = (e) => {
    setSelection({
      ...selection,
      classProgram: e.target.value,
      facultyName: ''
    });
  };

  // Hardware Web Camera lifecycle hook
  useEffect(() => {
    if (isInitialized && !isCaptured && videoRef.current) {
      navigator.mediaDevices.getUserMedia({ video: { width: 1280, height: 720 } })
        .then((stream) => {
          videoRef.current.srcObject = stream;
          streamRef.current = stream;
        })
        .catch((err) => {
          console.error("Camera access failed:", err);
        });
    }

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [isInitialized, isCaptured]);

  // Handle taking the actual photo frame layout
  const handleCapturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const context = canvas.getContext('2d');
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      const dataUrl = canvas.toDataURL('image/png');
      setCapturedImage(dataUrl);
      setIsCaptured(true);
      
      // Stop the hardware stream immediately after taking picture
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }

      // Simulate the backend Face Recognition analysis loading engine
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
      }, 2500);
    }
  };

  const handleResetSession = () => {
    setIsInitialized(false);
    setIsCaptured(false);
    setCapturedImage(null);
  };

  const handleRetakePhoto = () => {
    setIsCaptured(false);
    setCapturedImage(null);
  };

  // Safe data extraction variables based on choices
  const availableClasses = selection.department ? collegeDatabase.departments[selection.department].classes : [];
  const availableFaculty = (selection.department && selection.classProgram) 
    ? collegeDatabase.departments[selection.department].faculty[selection.classProgram] || [] 
    : [];

  return (
    <div className="max-w-5xl mx-auto h-full flex flex-col justify-center">
      <canvas ref={canvasRef} className="hidden" />

      {!isInitialized ? (
        /* SCREEN 1: SMART CASCADE DROPDOWN CONSOLE SETUP */
        <div className="bg-[#111827] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden grid grid-cols-5 min-h-[520px]">
          <div className="col-span-2 bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 p-10 flex flex-col justify-between relative overflow-hidden">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-200 bg-blue-600/30 px-3 py-1 rounded-full">v3.0 Relational Matrix</span>
              <h2 className="text-3xl font-bold text-white mt-8 leading-tight">Facilitate<br />Classroom<br />Presence.<br />Fast.</h2>
            </div>
            <p className="text-xs text-blue-200/80 leading-relaxed border-t border-blue-400/20 pt-6">
              Connected directly to the core student database register. Dropdowns dynamically update based on relational mapping rules.
            </p>
          </div>

          <form className="col-span-3 p-10 flex flex-col justify-center space-y-4" onSubmit={(e) => { e.preventDefault(); setIsInitialized(true); }}>
            <h3 className="text-2xl font-bold text-white mb-1">Welcome Faculty Member</h3>
            <p className="text-xs text-slate-400 mb-4">Select relational mapping criteria parameters to lock active node configurations.</p>
            
            {/* 1. DEPARTMENT SELECTION */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Select Department</label>
              <select value={selection.department} onChange={handleDeptChange} className="w-full bg-[#1F2937] border border-slate-700/60 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500 cursor-pointer" required>
                <option value="" disabled hidden>-- Select Department --</option>
                {Object.keys(collegeDatabase.departments).map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* 2. CLASS SELECTION (Depends on Department) */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Select Class / Program</label>
                <select value={selection.classProgram} onChange={handleClassChange} disabled={!selection.department} className="w-full bg-[#1F2937] border border-slate-700/60 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer" required>
                  <option value="" disabled hidden>-- Select Class --</option>
                  {availableClasses.map(cls => (
                    <option key={cls} value={cls}>{cls}</option>
                  ))}
                </select>
              </div>

              {/* 3. FACULTY SELECTION (Depends on Department + Class) */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Assign Faculty</label>
                <select value={selection.facultyName} onChange={e => setSelection({...selection, facultyName: e.target.value})} disabled={!selection.classProgram} className="w-full bg-[#1F2937] border border-slate-700/60 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer" required>
                  <option value="" disabled hidden>-- Select Teacher --</option>
                  {availableFaculty.map(fac => (
                    <option key={fac} value={fac}>{fac}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* 4. SUBJECT TITLE INPUT */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Subject / Course Title</label>
              <input type="text" placeholder="e.g., Computer Routing Networks" value={selection.subjectTitle} onChange={e => setSelection({...selection, subjectTitle: e.target.value})} className="w-full bg-[#1F2937] border border-slate-700/60 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500" required />
            </div>

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 group transition-all mt-2">
              <span>Initialize Attendance Session</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      ) : (
        /* SCREEN 2 & 3: INTERACTIVE CAMERA PIPELINE FRAME VIEWPORT */
        <div className="bg-[#111827] border border-slate-800 rounded-2xl shadow-2xl p-6 flex flex-col items-center justify-between min-h-[550px]">
          <div className="w-full flex justify-between items-center mb-4">
            <div>
              <h3 className="text-lg font-bold text-white">Take Classroom Attendance</h3>
              <p className="text-xs text-blue-400 mt-0.5 font-medium">
                Session: {selection.subjectTitle} | {selection.classProgram} | Instructor: {selection.facultyName}
              </p>
            </div>
            <button onClick={handleResetSession} className="text-xs text-slate-400 hover:text-white bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 transition-colors">
              Reset Session Form
            </button>
          </div>

          {/* Central Rendering Engine Block for Active Media State */}
          <div className="w-full flex-1 rounded-xl border border-slate-800 bg-black flex flex-col items-center justify-center relative overflow-hidden min-h-[380px]">
            {!isCaptured ? (
              /* Sub-view A: Active Hardware Streaming Mode */
              <>
                <video ref={videoRef} autoPlay playsInline className="absolute inset-0 w-full h-full object-cover" />
                
                {/* Tech Crosshair Graphic HUD Elements Layer */}
                <div className="absolute inset-0 pointer-events-none border border-slate-800 rounded-xl">
                  <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-blue-500 rounded-tl-sm"></div>
                  <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-blue-500 rounded-tr-sm"></div>
                  <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-blue-500 rounded-bl-sm"></div>
                  <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-blue-500 rounded-tr-sm"></div>
                  <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent absolute top-0 animate-[bounce_3s_ease-in-out_infinite]" />
                </div>
              </>
            ) : (
              /* Sub-view B: Frozen Still-Capture Frame Mock Machine Analysis */
              <>
                <img src={capturedImage} alt="Captured Student Layout" className="absolute inset-0 w-full h-full object-cover" />
                
                {isAnalyzing ? (
                  /* Face Vector Mapping Analysis Overlay */
                  <div className="absolute inset-0 bg-blue-950/40 backdrop-blur-[2px] flex flex-col items-center justify-center space-y-4">
                    <RefreshCw className="w-10 h-10 text-blue-400 animate-spin" />
                    <div className="text-center">
                      <p className="text-sm font-semibold text-white tracking-wider uppercase">Running Neural Face Extraction...</p>
                      <p className="text-xs text-slate-300 mt-1">Comparing geometric structural matrices to catalog registration ids.</p>
                    </div>
                    {/* Simulated scanning bounding tracking box matrix effect */}
                    <div className="border border-cyan-400/60 w-36 h-36 absolute rounded animate-pulse bg-cyan-400/5" style={{top: '30%', left: '40%'}} />
                  </div>
                ) : (
                  /* Verification Success Stamp Screen Overlay */
                  <div className="absolute inset-0 bg-emerald-950/40 backdrop-blur-[1px] flex flex-col items-center justify-center space-y-3">
                    <div className="h-14 w-14 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400 shadow-xl shadow-emerald-500/10">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    <div className="text-center">
                      <p className="text-base font-bold text-white tracking-wide">Attendance Scanned & Logged Successfully!</p>
                      <p className="text-xs text-emerald-300 mt-0.5">Roster updated across Student Database and History Trace Records.</p>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Dynamic Workflow Action Buttons Footer bar */}
          <div className="w-full mt-6">
            {!isCaptured ? (
              <button onClick={handleCapturePhoto} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm py-4 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-blue-600/10 active:scale-[0.995] transition-transform">
                <Camera className="w-4 h-4" />
                <span>Take Photo & Log Attendance</span>
              </button>
            ) : (
              <button onClick={handleRetakePhoto} disabled={isAnalyzing} className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-semibold text-sm py-4 px-4 rounded-xl flex items-center justify-center gap-2 disabled:opacity-40 transition-colors">
                <RefreshCw className="w-4 h-4" />
                <span>Retake Photo / Scan Another Layout</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}