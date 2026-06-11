import React, { useState } from 'react';
import { Course, UpcomingClass, Assignment, Certificate } from '../types';
import { 
  LayoutDashboard, BookOpen, FileText, Video, Calendar, 
  MessageSquare, Award, CheckSquare, Download, User, LogOut, 
  Bell, ChevronRight, Play, CheckCircle2, Clock, Globe, AwardIcon
} from 'lucide-react';

interface StudentPortalProps {
  onBackToAcademy: () => void;
  upcomingClasses: UpcomingClass[];
  assignments: Assignment[];
  certificates: Certificate[];
  onCompleteAssignment: (id: string) => void;
  onJoinClass: (classTitle: string) => void;
}

export default function StudentPortal({
  onBackToAcademy,
  upcomingClasses,
  assignments,
  certificates,
  onCompleteAssignment,
  onJoinClass
}: StudentPortalProps) {
  const [activeTab, setActiveTab] = useState<'Dashboard' | 'My Courses' | 'Assignments' | 'Live Classes' | 'Reviews' | 'Certificates' | 'Profile'>('Dashboard');
  const [openClassUrl, setOpenClassUrl] = useState<string | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);

  // Karthik's specific mocked progress
  const initialMyCourses = [
    { title: 'Selenium WebDriver', progress: 100 },
    { title: 'Playwright with TS', progress: 65 },
    { title: 'API Testing', progress: 40 },
    { title: 'Java Programming', progress: 100 },
    { title: 'SQL for Testers', progress: 60 }
  ];

  const [activeCourseProgress, setActiveCourseProgress] = useState(initialMyCourses);

  const raiseCourseProgress = (index: number) => {
    setActiveCourseProgress(prev => {
      const copy = [...prev];
      if (copy[index].progress < 100) {
        copy[index].progress = Math.min(100, copy[index].progress + 10);
      }
      return copy;
    });
  };

  return (
    <div className="bg-[#f0f2f5] min-h-screen text-[#1e293b] flex flex-col md:flex-row font-sans" id="student-root">
      
      {/* Student Sidebar Panel - Clean slate modern styling */}
      <aside className="w-full md:w-64 bg-[#0c152a] text-white flex flex-col justify-between shrink-0" id="student-sidebar">
        <div>
          {/* Sidebar Brand header */}
          <div className="p-6 border-b border-slate-800/60 flex items-center gap-3">
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Student Portal
            </span>
          </div>

          {/* Navigation Items */}
          <nav className="p-4 flex flex-col gap-1.5">
            {[
              { name: 'Dashboard', icon: LayoutDashboard },
              { name: 'My Courses', icon: BookOpen },
              { name: 'Assignments', icon: FileText },
              { name: 'Live Classes', icon: Video },
              { name: 'Reviews', icon: MessageSquare },
              { name: 'Certificates', icon: Award },
              { name: 'Profile', icon: User },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => setActiveTab(item.name as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' 
                      : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Action Bottom Section of Sidebar */}
        <div className="p-4 border-t border-slate-800/60">
          <button
            onClick={onBackToAcademy}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold text-slate-400 hover:bg-slate-800/50 hover:text-white transition cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
            Back to Academy
          </button>
        </div>
      </aside>

      {/* Main Student Portal Content Window */}
      <main className="flex-1 overflow-y-auto p-6 md:p-10" id="student-main-content">
        
        {/* Dynamic Nav Header block with user details */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 border-b border-slate-200 pb-5">
          <div>
            <h1 className="text-2xl font-bold text-[#0f172a] flex items-center gap-2">
              Welcome back, Karthik! 👋
            </h1>
            <p className="text-slate-500 text-sm mt-0.5">Keep learning and keep growing your test framework pipeline.</p>
          </div>

          <div className="flex items-center gap-4">
            {/* Notification trigger */}
            <button className="relative bg-white border p-2 rounded-xl hover:bg-slate-50 text-slate-600 shadow-sm">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
            </button>

            {/* Avatar block */}
            <div className="flex items-center gap-3 bg-white p-2.5 rounded-xl border shadow-sm">
              <span className="text-2xl">👨‍💻</span>
              <div>
                <span className="font-bold text-xs text-slate-800 block">Karthik Nadar</span>
                <span className="text-[10px] text-blue-600 font-bold uppercase">Enrolled Student</span>
              </div>
            </div>
          </div>
        </div>

        {activeTab === 'Dashboard' && (
          <div className="space-y-8 animate-fade-in" id="dashboard-tab">
            
            {/* Student statistics counters */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="bg-white rounded-2xl border p-6 shadow-sm">
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Total Courses</span>
                <span className="text-3xl font-extrabold text-slate-800 block mt-1">5</span>
                <div className="h-1.5 w-12 bg-blue-500 rounded-full mt-3" />
              </div>

              <div className="bg-white rounded-2xl border p-6 shadow-sm">
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Completed</span>
                <span className="text-3xl font-extrabold text-slate-800 block mt-1">3</span>
                <div className="h-1.5 w-12 bg-emerald-500 rounded-full mt-3" />
              </div>

              <div className="bg-white rounded-2xl border p-6 shadow-sm">
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">In Progress</span>
                <span className="text-3xl font-extrabold text-slate-800 block mt-1">2</span>
                <div className="h-1.5 w-12 bg-amber-500 rounded-full mt-3" />
              </div>

              {/* Progress counter circular representation */}
              <div className="bg-white rounded-2xl border p-6 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Progress</span>
                  <span className="text-3xl font-extrabold text-slate-800 block mt-1">70%</span>
                </div>
                {/* Visual circular/progress gauge */}
                <div className="relative h-14 w-14">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-slate-100"
                      strokeWidth="3.5"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className="text-blue-600 transition-all duration-500"
                      strokeDasharray="70, 100"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-slate-700">70%</span>
                </div>
              </div>

            </div>

            {/* Split dashboard cards row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: My Courses and Upcoming sessions */}
              <div className="lg:col-span-7 space-y-8">
                
                {/* Courses progress cards */}
                <div className="bg-white rounded-2xl border shadow-sm p-6">
                  <div className="flex items-center justify-between mb-5 border-b pb-3">
                    <h3 className="font-bold text-[#0f172a] text-base">My Courses</h3>
                    <button onClick={() => setActiveTab('My Courses')} className="text-blue-600 hover:text-blue-800 text-xs font-bold leading-none">View All</button>
                  </div>
                  
                  <div className="space-y-4">
                    {activeCourseProgress.map((cp, idx) => (
                      <div key={cp.title} className="bg-slate-50 rounded-xl p-4 border flex flex-col justify-between hover:bg-slate-100/55 transition">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-bold text-sm text-slate-800">{cp.title}</span>
                          <span className="text-xs font-extrabold text-blue-600 block">{cp.progress}%</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 bg-slate-200 h-2 rounded-full overflow-hidden">
                            <div className="bg-blue-600 h-full transition-all duration-300" style={{ width: `${cp.progress}%` }} />
                          </div>
                          {cp.progress < 100 && (
                            <button
                              onClick={() => raiseCourseProgress(idx)}
                              className="text-[10px] bg-white border font-bold text-blue-600 hover:bg-blue-50 px-2 py-1 rounded shadow-sm shrink-0 uppercase tracking-tight"
                            >
                              + Progress
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live Stream Panel/Schedules */}
                <div className="bg-white rounded-2xl border shadow-sm p-6">
                  <div className="flex items-center justify-between mb-5 border-b pb-3">
                    <h3 className="font-bold text-[#0f172a] text-base">Upcoming Classes</h3>
                    <button onClick={() => setActiveTab('Live Classes')} className="text-blue-600 hover:text-blue-800 text-xs font-bold leading-none">View All</button>
                  </div>

                  <div className="space-y-3.5">
                    {upcomingClasses.map((cl, index) => (
                      <div key={cl.id} className="border rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:border-slate-300 transition">
                        <div className="flex items-center gap-3">
                          <div className="bg-blue-50 text-blue-600 p-2.5 rounded-lg shrink-0">
                            <Video className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="font-bold text-sm text-slate-800 block">{cl.title}</span>
                            <div className="flex items-center gap-3 text-xs text-slate-400 font-medium mt-1">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5" />
                                {cl.date}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                {cl.time}
                              </span>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            onJoinClass(cl.title);
                            setOpenClassUrl(cl.title);
                          }}
                          className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-2 px-4 rounded-lg shadow-sm transition active:scale-95 flex items-center gap-1.5 cursor-pointer self-stretch sm:self-auto justify-center"
                        >
                          <Play className="w-3.5 h-3.5 fill-white" />
                          Join Class
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column: Assignments & Certificates */}
              <div className="lg:col-span-5 space-y-8">
                
                {/* Recent Assignments widget */}
                <div className="bg-white rounded-2xl border shadow-sm p-6">
                  <div className="flex items-center justify-between mb-5 border-b pb-3">
                    <h3 className="font-bold text-[#0f172a] text-base">Recent Assignments</h3>
                    <button onClick={() => setActiveTab('Assignments')} className="text-blue-600 hover:text-blue-800 text-xs font-bold leading-none">View All</button>
                  </div>

                  <div className="space-y-3.5">
                    {assignments.map((asm) => (
                      <div key={asm.id} className="border rounded-xl p-3.5 hover:border-slate-300 transition">
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <span className="font-bold text-xs text-slate-800 block">{asm.title}</span>
                          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                            asm.status === 'Pending' 
                              ? 'bg-rose-50 text-rose-600 border border-rose-100' 
                              : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                          }`}>
                            {asm.status === 'Pending' ? 'Pending' : 'Submitted'}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 font-semibold mb-3">Course: {asm.courseTitle}</p>
                        
                        <div className="flex items-center justify-between border-t border-slate-50 pt-2 text-[11px] text-slate-400">
                          <span>Due: {asm.dueDate}</span>
                          {asm.status === 'Pending' && (
                            <button
                              onClick={() => onCompleteAssignment(asm.id)}
                              className="text-blue-600 hover:text-blue-800 font-bold uppercase tracking-wide cursor-pointer"
                            >
                              Submit Code
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Certificates widget */}
                <div className="bg-white rounded-2xl border shadow-sm p-6">
                  <div className="flex items-center justify-between mb-5 border-b pb-3">
                    <h3 className="font-bold text-[#0f172a] text-base">My Certificates</h3>
                    <button onClick={() => setActiveTab('Certificates')} className="text-blue-600 hover:text-blue-800 text-xs font-bold leading-none">View All</button>
                  </div>

                  <div className="space-y-3">
                    {certificates.map((cert) => (
                      <div key={cert.id} className="border rounded-xl p-3.5 flex items-center justify-between hover:border-slate-300 transition">
                        <div className="flex items-center gap-3">
                          <div className="bg-amber-50 text-amber-500 p-2 rounded-lg">
                            <Award className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="font-bold text-xs text-slate-800 block">{cert.title}</span>
                            <span className="text-[10px] text-slate-400">Issued on {cert.issueDate}</span>
                          </div>
                        </div>

                        <button 
                          onClick={() => setSelectedCertificate(cert)}
                          className="text-blue-600 hover:text-blue-800 p-2 hover:bg-slate-50 rounded"
                          title="Download Certificate File"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* Dynamic Join Room Modal */}
        {openClassUrl && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-950 text-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-2xl w-full border border-slate-800 relative">
              <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent mb-1">
                Virtual Live Classroom
              </h3>
              <p className="text-slate-400 text-xs mb-6">Topic: <span className="font-bold text-slate-200">{openClassUrl}</span> | Streaming Live from Bengaluru Training Academy</p>
              
              {/* Simulated video playback container */}
              <div className="bg-slate-900 aspect-video rounded-xl overflow-hidden border border-slate-800 flex flex-col items-center justify-center gap-4 relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-950/20 to-transparent pointer-events-none" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="bg-red-600 text-white font-bold text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded animate-pulse">Live</span>
                  <span className="text-slate-400 text-[10px] font-mono">1.2k Students Watching</span>
                </div>
                <div className="bg-blue-600/10 border border-blue-500/20 rounded-full p-6 animate-pulse">
                  <Video className="w-10 h-10 text-blue-500" />
                </div>
                <p className="font-bold text-sm text-slate-200">Ashwini K is setting up the Selenium Framework Code Stage...</p>
                <p className="text-slate-500 text-xs max-w-sm text-center">Interactive code runner will be initialized once Ashwini opens class submissions.</p>
              </div>

              <div className="flex items-center justify-end gap-3 mt-6 border-t border-slate-900 pt-4">
                <button
                  onClick={() => setOpenClassUrl(null)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs py-2 px-5 rounded-lg transition"
                >
                  Leave Class
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Certificate preview modal */}
        {selectedCertificate && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-xl border overflow-hidden max-w-xl w-full relative">
              
              {/* Golden frame decorative header */}
              <div className="bg-gradient-to-r from-amber-500 to-amber-700 py-6 px-6 text-white text-center">
                <AwardIcon className="w-12 h-12 mx-auto mb-2 text-white fill-white/10" />
                <h3 className="text-lg font-bold">Certificate of Completion</h3>
                <p className="text-amber-100 text-xs">Granted for excellence in Test Automation</p>
              </div>

              <div className="p-8 text-center bg-[#fafaf6] space-y-4">
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">This is to certify that</p>
                <h4 className="text-2xl font-serif font-black text-slate-800 tracking-tight">Karthik Nadar</h4>
                <p className="text-slate-500 text-sm max-w-sm mx-auto leading-relaxed">
                  has successfully finished the extensive practical and mock program on <span className="font-bold text-slate-800">{selectedCertificate.title}</span> headed by certified trainer Ashwini K.
                </p>
                
                <div className="h-px bg-slate-200 w-32 mx-auto" />
                <p className="text-[10px] text-slate-400 font-mono">ID: CERT-2024-{selectedCertificate.id.toUpperCase()} | ISSUED: {selectedCertificate.issueDate}</p>
                
                <div className="pt-4 flex items-center justify-between text-left text-xs bg-white p-3.5 rounded-xl border">
                  <div>
                    <span className="font-bold text-slate-700 block">Ashwini K</span>
                    <span className="text-[10px] text-slate-400">Director, Training Academy</span>
                  </div>
                  <span className="font-serif italic text-blue-600 text-sm">AshwiniK</span>
                </div>
              </div>

              <div className="bg-slate-50 py-4 px-6 flex items-center justify-end gap-3 border-t">
                <button
                  onClick={() => setSelectedCertificate(null)}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold py-2 px-4 rounded-lg transition"
                >
                  Close
                </button>
                <button
                  onClick={() => alert('Certificate downloaded format saved to disk!')}
                  className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold py-2 px-4 rounded-lg transition flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  Save PDF
                </button>
              </div>

            </div>
          </div>
        )}

        {/* Live Classes Content view */}
        {activeTab === 'Live Classes' && (
          <div className="bg-white rounded-2xl border p-6 shadow-sm animate-fade-in">
            <h3 className="text-lg font-bold text-slate-800 mb-2">Live Virtual Classroom</h3>
            <p className="text-slate-500 text-xs mb-6">Connect live with Ashwini K to troubleshoot, review pipelines, or prepare for mocks.</p>
            
            <div className="space-y-4">
              {upcomingClasses.map((cl) => (
                <div key={cl.id} className="border rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                      <Video className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="font-bold text-base text-slate-800 block">{cl.title}</span>
                      <span className="text-xs text-slate-500 block mt-0.5">Duration: 90 Minutes | Platform: Internal Live Room</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
                    <span className="bg-slate-100 px-3 py-1.5 rounded">{cl.date}</span>
                    <span className="bg-slate-100 px-3 py-1.5 rounded">{cl.time}</span>
                    <button
                      onClick={() => setOpenClassUrl(cl.title)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
                    >
                      Enter Room
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* My Courses view with curriculum outline */}
        {activeTab === 'My Courses' && (
          <div className="bg-white rounded-2xl border p-6 shadow-sm animate-fade-in">
            <h3 className="text-lg font-bold text-slate-800 mb-3">Enrolled Academics</h3>
            <p className="text-slate-500 text-xs mb-6">Review your curriculum progress, download codes, and trigger pipeline testing.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeCourseProgress.map((cp, idx) => (
                <div key={cp.title} className="bg-slate-50 rounded-xl border p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-base text-slate-800">{cp.title}</span>
                      <span className="text-xs bg-blue-50 text-blue-700 font-bold px-2.5 py-0.5 rounded-full">{cp.progress}% complete</span>
                    </div>
                    
                    <div className="bg-slate-200 h-2 rounded-full overflow-hidden my-3">
                      <div className="bg-blue-600 h-full" style={{ width: `${cp.progress}%` }} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t mt-4 text-xs text-slate-500">
                    <span>Includes: 15 Labs, 3 Real Mocks</span>
                    <button 
                      onClick={() => raiseCourseProgress(idx)}
                      className="text-blue-600 hover:text-blue-800 font-semibold"
                    >
                      Simulate Progress
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Assignments Detailed Tab */}
        {activeTab === 'Assignments' && (
          <div className="bg-white rounded-2xl border p-6 shadow-sm animate-fade-in">
            <h3 className="text-lg font-bold text-slate-800 mb-2">Lab Assignments & Challenges</h3>
            <p className="text-slate-500 text-xs mb-6">Upload your target Java/JS automation scripts to let Ashwini execute standard assertions.</p>

            <div className="space-y-4">
              {assignments.map((asm) => (
                <div key={asm.id} className="border rounded-xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <div>
                    <span className="font-bold text-sm text-slate-800">{asm.title}</span>
                    <p className="text-xs text-slate-400 mt-1">Course: {asm.courseTitle} | Due Date: {asm.dueDate}</p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-semibold px-3 py-1 rounded ${
                      asm.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {asm.status}
                    </span>
                    {asm.status === 'Pending' && (
                      <button
                        onClick={() => onCompleteAssignment(asm.id)}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium py-1.5 px-4 rounded shadow-sm transition"
                      >
                        Submit Target Code
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certificates detailed tab */}
        {activeTab === 'Certificates' && (
          <div className="bg-white rounded-2xl border p-6 shadow-sm animate-fade-in">
            <h3 className="text-lg font-bold text-slate-800 mb-2">Graduation Certificates</h3>
            <p className="text-slate-500 text-xs mb-6">Certificates are unlocked automatically once 100% course completions are reached.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificates.map((cert) => (
                <div key={cert.id} className="border rounded-2xl p-5 flex items-center justify-between hover:border-blue-200 transition">
                  <div className="flex items-center gap-4">
                    <div className="bg-amber-100 text-amber-600 p-3 rounded-2xl">
                      <Award className="w-8 h-8" />
                    </div>
                    <div>
                      <span className="font-bold text-base text-slate-800 block">{cert.title}</span>
                      <span className="text-xs text-slate-400 block mt-0.5">Issued: {cert.issueDate}</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => setSelectedCertificate(cert)}
                    className="bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-600 p-3 rounded-xl transition"
                    title="View Certificate"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Other fallbacks */}
        {['Reviews', 'Profile'].includes(activeTab) && (
          <div className="bg-white rounded-2xl border p-6 shadow-sm text-center py-12">
            <div className="bg-blue-50 text-blue-600 p-4 rounded-full inline-block mb-4">
              <User className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">{activeTab} Section</h3>
            <p className="text-slate-500 text-xs max-w-sm mx-auto mt-2">This is fully configured block. Student Karthik credentials and submitted data can be checked directly from the default Dashboard view.</p>
          </div>
        )}

      </main>

    </div>
  );
}
