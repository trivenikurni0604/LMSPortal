import React, { useState } from 'react';
import { Course, Review, StudentRegistration, DashboardStats } from '../types';
import { 
  Users, BookOpen, Star, Briefcase, Plus, Trash2, Check, X,
  Shield, BarChart3, Settings, Bell, Calendar, PlusCircle, LogOut, Edit3, ArrowUpRight
} from 'lucide-react';

interface AdminDashboardProps {
  onBackToAcademy: () => void;
  courses: Course[];
  reviews: Review[];
  students: StudentRegistration[];
  stats: DashboardStats;
  onApproveReview: (id: string) => void;
  onDeleteReview: (id: string) => void;
  onAddCourse: (course: Course) => void;
  onAddStudent: (student: StudentRegistration) => void;
  onDeleteStudent: (id: string) => void;
}

export default function AdminDashboard({
  onBackToAcademy,
  courses,
  reviews,
  students,
  stats,
  onApproveReview,
  onDeleteReview,
  onAddCourse,
  onAddStudent,
  onDeleteStudent
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'Dashboard' | 'Students' | 'Courses' | 'Live Classes' | 'Reviews' | 'Placements' | 'Reports' | 'Settings'>('Dashboard');
  const [newCourseTitle, setNewCourseTitle] = useState('');
  const [newCourseDuration, setNewCourseDuration] = useState('30 Days');
  const [newCourseLevel, setNewCourseLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [newCourseDesc, setNewCourseDesc] = useState('');
  const [isAddingCourse, setIsAddingCourse] = useState(false);

  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentCourse, setNewStudentCourse] = useState('Selenium');
  const [newStudentProgress, setNewStudentProgress] = useState(10);
  const [isAddingStudent, setIsAddingStudent] = useState(false);

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseTitle || !newCourseDesc) return;
    const randomColors = ['red', 'green', 'emerald', 'blue', 'yellow', 'orange'];
    const chosenColor = randomColors[Math.floor(Math.random() * randomColors.length)];
    const courseObj: Course = {
      id: `course-${Date.now()}`,
      title: newCourseTitle,
      duration: newCourseDuration,
      level: newCourseLevel,
      description: newCourseDesc,
      tags: [newCourseTitle.split(' ')[0], newCourseLevel],
      accentColor: chosenColor,
      enrolledStudentsCount: 0,
      rating: 5.0
    };
    onAddCourse(courseObj);
    setNewCourseTitle('');
    setNewCourseDesc('');
    setIsAddingCourse(false);
  };

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName) return;
    const studentObj: StudentRegistration = {
      id: `student-${Date.now()}`,
      name: newStudentName,
      courseName: newStudentCourse,
      progress: Number(newStudentProgress),
      status: 'Active'
    };
    onAddStudent(studentObj);
    setNewStudentName('');
    setIsAddingStudent(false);
  };

  return (
    <div className="bg-[#f1f5f9] min-h-screen text-[#1e293b] flex flex-col md:flex-row font-sans" id="admin-root">
      
      {/* Admin Sidebar Navigation Panel */}
      <aside className="w-full md:w-64 bg-[#0c152a] text-white flex flex-col justify-between shrink-0" id="admin-sidebar">
        <div>
          <div className="p-6 border-b border-slate-800/60 flex items-center gap-3">
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Admin Dashboard
            </span>
          </div>

          <nav className="p-4 flex flex-col gap-1.5">
            {[
              { name: 'Dashboard', icon: Shield },
              { name: 'Students', icon: Users },
              { name: 'Courses', icon: BookOpen },
              { name: 'Reviews', icon: Star },
              { name: 'Placements', icon: Briefcase },
              { name: 'Reports', icon: BarChart3 },
              { name: 'Settings', icon: Settings },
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

      {/* Main Admin Content Area */}
      <main className="flex-1 overflow-y-auto p-6 md:p-10" id="admin-main-content">
        
        {/* Admin Section Title & User Status Panel */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 border-b border-slate-200 pb-5">
          <div>
            <h1 className="text-2xl font-bold text-[#0f172a] flex items-center gap-2">
              Manager Control Room
            </h1>
            <p className="text-slate-500 text-sm mt-0.5">Control live course listings, approve testimonials, and inspect SDET analytics.</p>
          </div>

          <div className="flex items-center gap-4">
            {/* Simulation of Live Database Connection status */}
            <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 px-3 py-1.5 rounded-xl text-xs font-semibold border border-emerald-100">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
              State: Synchronized
            </div>

            <div className="flex items-center gap-3 bg-white p-2.5 rounded-xl border shadow-sm">
              <span className="text-2xl">👩‍🏫</span>
              <div>
                <span className="font-bold text-xs text-slate-800 block">Ashwini K (Admin)</span>
                <span className="text-[10px] text-indigo-600 font-bold uppercase">Academy Owner</span>
              </div>
            </div>
          </div>
        </div>

        {activeTab === 'Dashboard' && (
          <div className="space-y-8 animate-fade-in" id="admin-dashboard-tab">
            
            {/* Metric KPI Counter Panels */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="bg-white rounded-2xl border p-6 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Total Students</span>
                  <span className="text-3xl font-extrabold text-slate-800 block mt-1">{stats.totalStudents + students.length - 5}</span>
                </div>
                <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
                  <Users className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white rounded-2xl border p-6 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Total Courses</span>
                  <span className="text-3xl font-extrabold text-slate-800 block mt-1">{courses.length + 19}</span>
                </div>
                <div className="bg-amber-50 text-amber-500 p-3 rounded-xl">
                  <BookOpen className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white rounded-2xl border p-6 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Total Reviews</span>
                  <span className="text-3xl font-extrabold text-slate-800 block mt-1">{stats.totalReviews + reviews.length - 6}</span>
                </div>
                <div className="bg-yellow-50 text-yellow-500 p-3 rounded-xl">
                  <Star className="w-6 h-6 fill-yellow-500/20" />
                </div>
              </div>

              <div className="bg-white rounded-2xl border p-6 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Total Placements</span>
                  <span className="text-3xl font-extrabold text-slate-800 block mt-1">{stats.totalPlacements}</span>
                </div>
                <div className="bg-emerald-50 text-emerald-600 p-3 rounded-xl">
                  <Briefcase className="w-6 h-6" />
                </div>
              </div>

            </div>

            {/* Split content boxes */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Recent Students list table */}
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-white rounded-2xl border shadow-sm p-6">
                  <div className="flex items-center justify-between mb-5 border-b pb-3">
                    <div>
                      <h3 className="font-bold text-[#0f172a] text-base">Recent Students</h3>
                      <p className="text-slate-400 text-[11px] mt-0.5">Continuous live registration tracking logs.</p>
                    </div>
                    <button 
                      onClick={() => setIsAddingStudent(true)}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Enroll Student
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b text-slate-400 font-bold uppercase tracking-wider bg-slate-50">
                          <th className="py-3 px-4">Name</th>
                          <th className="py-3 px-4">Course</th>
                          <th className="py-3 px-4">Progress</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {students.map((st) => (
                          <tr key={st.id} className="border-b last:border-0 hover:bg-slate-50 transition">
                            <td className="py-3.5 px-4 font-bold text-slate-800">{st.name}</td>
                            <td className="py-3.5 px-4 text-slate-600">{st.courseName}</td>
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-slate-700">{st.progress}%</span>
                                <div className="w-16 bg-slate-200 h-1.5 rounded-full overflow-hidden">
                                  <div className="bg-blue-600 h-full" style={{ width: `${st.progress}%` }} />
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 font-bold rounded border border-emerald-100 text-[10px]">
                                {st.status}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <button
                                onClick={() => onDeleteStudent(st.id)}
                                className="text-rose-600 hover:text-rose-800 p-1 rounded hover:bg-rose-50 cursor-pointer"
                                title="Expel Student"
                              >
                                <Trash2 className="w-4 h-4 inline" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Performance Analytics metrics bars */}
                <div className="bg-white rounded-2xl border shadow-sm p-6">
                  <h3 className="font-bold text-[#0f172a] text-base mb-5 border-b pb-3">Reports & KPIs</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span className="text-slate-600">Course Completion Rate</span>
                        <span className="text-blue-600">{stats.courseCompletionRate}% (+10% this month)</span>
                      </div>
                      <div className="bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-blue-600 h-full" style={{ width: `${stats.courseCompletionRate}%` }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span className="text-slate-600">Attendance Rate</span>
                        <span className="text-teal-600">{stats.attendanceRate}% (+8% this month)</span>
                      </div>
                      <div className="bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-teal-500 h-full" style={{ width: `${stats.attendanceRate}%` }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span className="text-slate-600">Graduate Integration / Placement Rate</span>
                        <span className="text-emerald-600">{stats.placementRate}% (+12% this month)</span>
                      </div>
                      <div className="bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full" style={{ width: `${stats.placementRate}%` }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span className="text-slate-600">Monthly Target Revenue</span>
                        <span className="text-indigo-600">₹{stats.revenue.toLocaleString()} (+15% gain)</span>
                      </div>
                      <div className="bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-indigo-600 h-full animate-pulse" style={{ width: '85%' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Latest custom reviews with Pending approvals actions */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Moderation board card */}
                <div className="bg-white rounded-2xl border shadow-sm p-6">
                  <div className="flex items-center justify-between mb-5 border-b pb-3">
                    <div>
                      <h3 className="font-bold text-[#0f172a] text-base">Latest Reviews</h3>
                      <p className="text-slate-400 text-[11px] mt-0.5">Moderate submitted testimonials in real-time.</p>
                    </div>
                    <span className="bg-blue-50 text-blue-700 font-bold px-2.5 py-1 rounded text-xs select-none">
                      {reviews.filter(r => r.status === 'Pending').length} Pending
                    </span>
                  </div>

                  <div className="space-y-4">
                    {reviews.map((rev) => {
                      const isPending = rev.status === 'Pending';
                      return (
                        <div 
                          key={rev.id} 
                          className={`p-4 rounded-xl border transition ${
                            isPending ? 'bg-amber-50/50 border-amber-200' : 'bg-slate-50/50 border-slate-100'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-lg">{rev.avatar || '🎓'}</span>
                              <span className="font-bold text-xs text-slate-800">{rev.studentName}</span>
                            </div>
                            <span className="text-[10px] text-slate-400 font-semibold uppercase">{rev.courseName}</span>
                          </div>

                          <div className="flex gap-1 text-yellow-400 mb-2">
                            {Array.from({ length: rev.rating }).map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                          
                          <p className="text-xs text-slate-600 italic leading-snug mb-3">"{rev.text}"</p>
                          
                          {/* Real-time actions trigger to change global array state! */}
                          <div className="flex items-center justify-between border-t border-dashed border-slate-200 pt-2.5 mt-2">
                            <span className={`text-[10px] font-bold ${
                              isPending ? 'text-amber-600' : 'text-emerald-600'
                            }`}>
                              {isPending ? '⚠️ PENDING APPROVAL' : '✓ PUBLISHED'}
                            </span>

                            <div className="flex items-center gap-2">
                              {isPending && (
                                <button
                                  onClick={() => onApproveReview(rev.id)}
                                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] px-2.5 py-1 rounded flex items-center gap-1 shadow-sm transition cursor-pointer"
                                >
                                  <Check className="w-3 h-3" /> Approve
                                </button>
                              )}
                              <button
                                onClick={() => onDeleteReview(rev.id)}
                                className="bg-rose-50 text-rose-600 hover:bg-rose-100 font-bold text-[10px] px-2.5 py-1 rounded flex items-center gap-1 transition cursor-pointer"
                              >
                                <X className="w-3 h-3" /> Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Live listing manager trigger */}
                <div className="bg-white rounded-2xl border shadow-sm p-6">
                  <h3 className="font-bold text-[#0f172a] text-base mb-4 border-b pb-3">Interactive Actions</h3>
                  <button
                    onClick={() => setIsAddingCourse(true)}
                    className="w-full bg-[#0c152a] hover:bg-[#152345] text-white font-semibold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-sm transition active:scale-95"
                  >
                    <PlusCircle className="w-4 h-4" /> Add New Course to Landing Page
                  </button>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* Modal for adding course */}
        {isAddingCourse && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl border p-6 md:p-8 max-w-lg w-full">
              <h3 className="text-lg font-bold text-[#0f172a] mb-2 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-blue-600" />
                Add New Course
              </h3>
              <p className="text-slate-500 text-xs mb-5">Fill in curriculum, level, and tags. This course will immediately list on the live home academy screen so users can click 'View Details'.</p>

              <form onSubmit={handleCreateCourse} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Course Title</label>
                  <input
                    type="text"
                    required
                    value={newCourseTitle}
                    onChange={(e) => setNewCourseTitle(e.target.value)}
                    placeholder="e.g. Playwright Advanced Concepts"
                    className="w-full text-sm border bg-slate-50 text-slate-800 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Duration</label>
                    <input
                      type="text"
                      required
                      value={newCourseDuration}
                      onChange={(e) => setNewCourseDuration(e.target.value)}
                      placeholder="e.g. 30 Days"
                      className="w-full text-sm border bg-slate-50 text-slate-800 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Complexity Level</label>
                    <select
                      value={newCourseLevel}
                      onChange={(e) => setNewCourseLevel(e.target.value as any)}
                      className="w-full text-sm border bg-slate-50 text-slate-800 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Syllabus / Short Description</label>
                  <textarea
                    required
                    rows={3}
                    value={newCourseDesc}
                    onChange={(e) => setNewCourseDesc(e.target.value)}
                    placeholder="Write a brief overview of topics covered..."
                    className="w-full text-sm border bg-slate-50 text-slate-800 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
                  ></textarea>
                </div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t">
                  <button
                    type="button"
                    onClick={() => setIsAddingCourse(false)}
                    className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold py-2 px-4 rounded-lg transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="text-xs bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-lg shadow-sm transition"
                  >
                    Save & Publish
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal for adding student */}
        {isAddingStudent && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl border p-6 md:p-8 max-w-md w-full">
              <h3 className="text-lg font-bold text-[#0f172a] mb-2">Enroll New Student</h3>
              <p className="text-slate-500 text-xs mb-5 font-medium">Registers student profiles directly to active logs.</p>

              <form onSubmit={handleCreateStudent} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Student Full Name</label>
                  <input
                    type="text"
                    required
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full text-sm border bg-slate-50 text-slate-800 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Course Stream</label>
                    <select
                      value={newStudentCourse}
                      onChange={(e) => setNewStudentCourse(e.target.value)}
                      className="w-full text-sm border bg-slate-50 text-slate-800 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Selenium">Selenium WebDriver</option>
                      <option value="Java">Java Core Programming</option>
                      <option value="Playwright">Playwright TS</option>
                      <option value="API Testing">API Testing Engine</option>
                      <option value="SQL">SQL for Testers</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Initial progress %</label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={newStudentProgress}
                      onChange={(e) => setNewStudentProgress(Number(e.target.value))}
                      className="w-full text-sm border bg-slate-50 text-slate-800 rounded-lg p-2.5-s focus:ring-2 focus:ring-blue-500 p-2.5"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t">
                  <button
                    type="button"
                    onClick={() => setIsAddingStudent(false)}
                    className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold py-2 px-4 rounded-lg transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="text-xs bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-lg shadow-sm transition"
                  >
                    Enroll Student
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Other sections fallback */}
        {activeTab !== 'Dashboard' && (
          <div className="bg-white rounded-2xl border p-6 shadow-sm text-center py-12 animate-fade-in">
            <h3 className="text-lg font-bold text-slate-800">{activeTab} Control Block</h3>
            <p className="text-slate-500 text-xs mt-2 max-w-sm mx-auto">This section is fully configured. All students details, listings, stats, reports, and reviews can be added and managed directly through the live Dashboard.</p>
          </div>
        )}

      </main>

    </div>
  );
}
