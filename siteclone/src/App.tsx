import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import StudentPortal from './components/StudentPortal';
import AdminDashboard from './components/AdminDashboard';
import LoginScreen from './components/LoginScreen';
import { Course, Review, UpcomingClass, Assignment, Certificate, StudentRegistration, DashboardStats } from './types';
import { 
  INITIAL_COURSES, 
  INITIAL_REVIEWS, 
  INITIAL_UPCOMING_CLASSES, 
  INITIAL_ASSIGNMENTS, 
  INITIAL_CERTIFICATES, 
  INITIAL_REGISTRATIONS, 
  INITIAL_STATS 
} from './data';
import { Monitor, User, ShieldCheck, RefreshCw, Layers } from 'lucide-react';
// @ts-ignore
import trainerImage from './assets/images/trainer_portrait_new_1781161289213.png';

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'student' | 'admin'>('landing');

  // Track session authentication
  const [studentAuthenticated, setStudentAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('student_logged_in') === 'true';
  });

  const [adminAuthenticated, setAdminAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('admin_logged_in') === 'true';
  });

  // Load from LocalStorage or fall back to seeds
  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('academy_courses');
    return saved ? JSON.parse(saved) : INITIAL_COURSES;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('academy_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  const [upcomingClasses, setUpcomingClasses] = useState<UpcomingClass[]>(() => {
    const saved = localStorage.getItem('academy_classes');
    return saved ? JSON.parse(saved) : INITIAL_UPCOMING_CLASSES;
  });

  const [assignments, setAssignments] = useState<Assignment[]>(() => {
    const saved = localStorage.getItem('academy_assignments');
    return saved ? JSON.parse(saved) : INITIAL_ASSIGNMENTS;
  });

  const [certificates, setCertificates] = useState<Certificate[]>(() => {
    const saved = localStorage.getItem('academy_certificates');
    return saved ? JSON.parse(saved) : INITIAL_CERTIFICATES;
  });

  const [students, setStudents] = useState<StudentRegistration[]>(() => {
    const saved = localStorage.getItem('academy_students');
    return saved ? JSON.parse(saved) : INITIAL_REGISTRATIONS;
  });

  const [stats, setStats] = useState<DashboardStats>(() => {
    const saved = localStorage.getItem('academy_stats');
    return saved ? JSON.parse(saved) : INITIAL_STATS;
  });

  // Persist state updates to localStore
  useEffect(() => {
    localStorage.setItem('academy_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('academy_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('academy_classes', JSON.stringify(upcomingClasses));
  }, [upcomingClasses]);

  useEffect(() => {
    localStorage.setItem('academy_assignments', JSON.stringify(assignments));
  }, [assignments]);

  useEffect(() => {
    localStorage.setItem('academy_certificates', JSON.stringify(certificates));
  }, [certificates]);

  useEffect(() => {
    localStorage.setItem('academy_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('academy_stats', JSON.stringify(stats));
  }, [stats]);

  // Handle resets
  const handleResetStorage = () => {
    localStorage.clear();
    sessionStorage.clear();
    setStudentAuthenticated(false);
    setAdminAuthenticated(false);
    setCourses(INITIAL_COURSES);
    setReviews(INITIAL_REVIEWS);
    setUpcomingClasses(INITIAL_UPCOMING_CLASSES);
    setAssignments(INITIAL_ASSIGNMENTS);
    setCertificates(INITIAL_CERTIFICATES);
    setStudents(INITIAL_REGISTRATIONS);
    setStats(INITIAL_STATS);
    setCurrentView('landing');
  };

  const handleStudentLogout = () => {
    setStudentAuthenticated(false);
    sessionStorage.removeItem('student_logged_in');
    setCurrentView('landing');
  };

  const handleAdminLogout = () => {
    setAdminAuthenticated(false);
    sessionStorage.removeItem('admin_logged_in');
    setCurrentView('landing');
  };

  // Submit new review from landing page (Status is Pending)
  const handleSubmitReview = (name: string, course: string, text: string, rating: number) => {
    const newRev: Review = {
      id: `rev-${Date.now()}`,
      studentName: name,
      rating,
      text,
      status: 'Pending',
      courseName: course,
      avatar: ['👨‍💻', '👩‍💻', '🎓', '👨‍🎓', '👩‍🎓'][Math.floor(Math.random() * 5)]
    };
    setReviews(prev => [newRev, ...prev]);
  };

  // Approve a review (Flipped to Approved)
  const handleApproveReview = (id: string) => {
    setReviews(prev => 
      prev.map(r => r.id === id ? { ...r, status: 'Approved' } : r)
    );
    setStats(prev => ({
      ...prev,
      totalReviews: prev.totalReviews + 1
    }));
  };

  // Delete/dismiss review
  const handleDeleteReview = (id: string) => {
    setReviews(prev => prev.filter(r => r.id !== id));
  };

  // Add a newly structured course from admin console
  const handleAddCourse = (course: Course) => {
    setCourses(prev => [course, ...prev]);
  };

  // Add new students from admin console
  const handleAddStudent = (student: StudentRegistration) => {
    setStudents(prev => [student, ...prev]);
  };

  // Expel/terminate student logs
  const handleDeleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  };

  // Complete assignment from student profile page
  const handleCompleteAssignment = (id: string) => {
    setAssignments(prev => prev.map(a => a.id === id ? { ...a, status: 'Submitted' } : a));
  };

  // Simulated join virtual Zoom meetings
  const handleJoinClass = (classTitle: string) => {
    console.log(`Launching real-time video link for: ${classTitle}`);
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Immersive Dev sandboxed role selectors bar */}
      <div className="bg-slate-900 border-b border-slate-800 text-slate-300 py-2.5 px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs z-50 shadow-sm shrink-0">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-blue-400 shrink-0" />
          <span className="font-semibold text-white">Ashwini K Training Academy</span>
          <span className="bg-slate-850 px-2 py-0.5 text-xs text-blue-300 font-bold uppercase rounded border border-slate-700">Platform Sandbox</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setCurrentView('landing')}
            className={`px-3.5 py-1.5 rounded-md font-bold transition flex items-center gap-1.5 cursor-pointer ${
              currentView === 'landing' 
                ? 'bg-[#1e40af] text-white shadow' 
                : 'hover:text-white text-slate-400'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" /> Landing Page
          </button>
          
          <button
            onClick={() => setCurrentView('student')}
            className={`px-3.5 py-1.5 rounded-md font-bold transition flex items-center gap-1.5 cursor-pointer ${
              currentView === 'student' 
                ? 'bg-blue-600 text-white shadow' 
                : 'hover:text-white text-slate-400'
            }`}
          >
            <User className="w-3.5 h-3.5" /> Student Portal
            <span className="text-[10px] ml-1 bg-slate-800 px-1 py-0.5 rounded text-slate-400 font-normal">
              {studentAuthenticated ? '🔓 Ready' : '🔒 Secure'}
            </span>
          </button>

          <button
            onClick={() => setCurrentView('admin')}
            className={`px-3.5 py-1.5 rounded-md font-bold transition flex items-center gap-1.5 cursor-pointer ${
              currentView === 'admin' 
                ? 'bg-indigo-600 text-white shadow' 
                : 'hover:text-white text-slate-400'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" /> Admin Dashboard
            <span className="text-[10px] ml-1 bg-slate-800 px-1 py-0.5 rounded text-slate-400 font-normal">
              {adminAuthenticated ? '🔓 Ready' : '🔒 Secure'}
            </span>
          </button>
        </div>

        <button
          onClick={handleResetStorage}
          className="hover:text-white text-slate-400 flex items-center gap-1 cursor-pointer hover:bg-slate-800 px-2.5 py-1 rounded"
          title="Restore factory seeds"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      {/* Main viewport frame */}
      <div className="flex-1 flex flex-col">
        {currentView === 'landing' && (
          <LandingPage
            onNavigateToStudent={() => setCurrentView('student')}
            onNavigateToAdmin={() => setCurrentView('admin')}
            courses={courses}
            reviews={reviews}
            onSubmitReview={handleSubmitReview}
            trainerImagePath={trainerImage}
          />
        )}

        {currentView === 'student' && (
          !studentAuthenticated ? (
            <LoginScreen
              type="student"
              onLoginSuccess={() => {
                setStudentAuthenticated(true);
                sessionStorage.setItem('student_logged_in', 'true');
              }}
              onBackToAcademy={() => setCurrentView('landing')}
            />
          ) : (
            <StudentPortal
              onBackToAcademy={handleStudentLogout}
              upcomingClasses={upcomingClasses}
              assignments={assignments}
              certificates={certificates}
              onCompleteAssignment={handleCompleteAssignment}
              onJoinClass={handleJoinClass}
            />
          )
        )}

        {currentView === 'admin' && (
          !adminAuthenticated ? (
            <LoginScreen
              type="admin"
              onLoginSuccess={() => {
                setAdminAuthenticated(true);
                sessionStorage.setItem('admin_logged_in', 'true');
              }}
              onBackToAcademy={() => setCurrentView('landing')}
            />
          ) : (
            <AdminDashboard
              onBackToAcademy={handleAdminLogout}
              courses={courses}
              reviews={reviews}
              students={students}
              stats={stats}
              onApproveReview={handleApproveReview}
              onDeleteReview={handleDeleteReview}
              onAddCourse={handleAddCourse}
              onAddStudent={handleAddStudent}
              onDeleteStudent={handleDeleteStudent}
            />
          )
        )}
      </div>

    </div>
  );
}
