import React, { useState } from 'react';
import { Course, Review } from '../types';
import { BookOpen, Award, Star, Users, Briefcase, Plus, ArrowRight, Video, ChevronRight, MessageSquare, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface LandingPageProps {
  onNavigateToStudent: () => void;
  onNavigateToAdmin: () => void;
  courses: Course[];
  reviews: Review[];
  onSubmitReview: (name: string, course: string, text: string, rating: number) => void;
  trainerImagePath: string;
}

export default function LandingPage({
  onNavigateToStudent,
  onNavigateToAdmin,
  courses,
  reviews,
  onSubmitReview,
  trainerImagePath
}: LandingPageProps) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [reviewName, setReviewName] = useState('');
  const [reviewCourse, setReviewCourse] = useState('Selenium WebDriver');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [showSubmitSuccess, setShowSubmitSuccess] = useState(false);

  // Filter approved reviews for display
  const approvedReviews = reviews.filter(r => r.status === 'Approved');

  // Core automation skills
  const coreSkills = [
    'Java', 'Selenium', 'Playwright', 'API Testing', 'Python',
    'SQL', 'Manual Testing', 'Docker', 'Kubernetes'
  ];

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewText) return;
    onSubmitReview(reviewName, reviewCourse, reviewText, reviewRating);
    setReviewName('');
    setReviewText('');
    setShowSubmitSuccess(true);
    setTimeout(() => {
      setShowSubmitSuccess(false);
    }, 4000);
  };

  return (
    <div className="bg-[#f8fafc] text-[#0f172a] min-h-screen font-sans" id="landing-root">
      
      {/* Academy Navigation Header */}
      <header className="bg-[#0b1329] text-white py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 z-50 shadow-md" id="landing-header">
        <div className="flex items-center gap-3">
          <div className="bg-[#1e40af] text-white p-2 rounded-lg font-bold text-lg flex items-center justify-center h-10 w-10">
            AK
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight block leading-none">Ashwini K</span>
            <span className="text-xs text-blue-400 font-medium tracking-wider uppercase">Training Academy</span>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#home" className="text-white hover:text-blue-400 font-semibold border-b-2 border-blue-500 pb-1">Home</a>
          <a href="#courses" className="hover:text-white transition">Courses</a>
          <a href="#reviews" className="hover:text-white transition">Reviews</a>
          <a href="#placements" className="hover:text-white transition">Placements</a>
          <a href="#about" className="hover:text-white transition">About Me</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
          <button 
            onClick={onNavigateToAdmin}
            className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1 rounded border border-slate-700 transition"
          >
            Admin Dashboard
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={onNavigateToStudent}
            id="student-portal-btn"
            className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium text-sm px-5 py-2.5 rounded-lg flex items-center gap-2 shadow-lg hover:shadow-blue-500/20 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <Users className="w-4 h-4" />
            Student Portal
          </button>
        </div>
      </header>

      {/* Hero Section with dark corporate theme */}
      <section id="home" className="relative bg-gradient-to-br from-[#070d19] via-[#0b152d] to-[#010510] text-white pt-16 pb-24 px-6 md:px-12 overflow-hidden">
        
        {/* Abstract background ambient glows */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-900/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-20 w-[450px] h-[450px] bg-indigo-950/25 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-blue-400 font-semibold tracking-wider text-sm md:text-base uppercase">Hi, I'm</span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
              <span className="block text-white">ASHWINI K</span>
              <span className="block mt-2 bg-gradient-to-r from-blue-400 to-[#38bdf8] bg-clip-text text-transparent">
                Automation Testing Trainer
              </span>
            </h1>

            <p className="text-slate-300 text-lg md:text-xl font-normal max-w-2xl leading-relaxed">
              Transforming Beginners into Automation Testers 🚀. Dedicated mentoring, comprehensive curriculum, and real-time practical building.
            </p>

            {/* Core automation tags */}
            <div className="flex flex-wrap gap-2.5 mt-2">
              {coreSkills.map((skill) => (
                <span
                  key={skill}
                  onClick={() => setSelectedTag(selectedTag === skill ? null : skill)}
                  className={`text-xs md:text-sm px-4 py-2 rounded-full font-medium transition duration-200 cursor-pointer ${
                    selectedTag === skill
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                      : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-800'
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-4 mt-6">
              <a
                href="#courses"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-lg text-base font-semibold shadow-lg hover:shadow-blue-500/20 flex items-center gap-2 group transition-all duration-200"
              >
                Explore Courses
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#about"
                className="bg-transparent hover:bg-white/5 text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 px-8 py-3.5 rounded-lg text-base font-semibold flex items-center gap-2 transition"
              >
                About Me
                <Users className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Hero Right Content with elegant rounded-3xl profile card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-80 md:w-96 aspect-[4/5] rounded-3xl bg-slate-950/60 p-4 border border-slate-800/80 shadow-2xl flex flex-col overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10" />
              
              {/* Profile Image Frame */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-900 flex items-center justify-center">
                {trainerImagePath ? (
                  <img
                    src={trainerImagePath}
                    alt="Ashwini K - Automation Testing Trainer"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="text-center text-slate-500">
                    <Users className="w-16 h-16 mx-auto mb-2 opacity-50" />
                    <span>Ashwini K Portrait</span>
                  </div>
                )}
              </div>

              {/* Bio Indicator */}
              <div className="absolute bottom-6 left-6 right-6 z-20">
                <div className="bg-blue-600/90 backdrop-blur-md text-xs font-semibold px-3 py-1 rounded-md inline-block mb-2 text-white">
                  Corporate Trainer & Consultant
                </div>
                <h3 className="text-xl font-bold text-white leading-tight">Ashwini K</h3>
                <p className="text-slate-300 text-xs mt-1">Ex-Senior SDET Trainer | Selenium & Playwright Expert</p>
              </div>
            </div>
          </div>

        </div>

        {/* Stats counter overlay overlapping the bottom */}
        <div className="max-w-7xl mx-auto mt-24 translate-y-6 md:translate-y-12">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 md:p-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="flex items-center gap-4 text-left border-r border-slate-100 last:border-0 pr-4">
              <div className="bg-blue-50 text-blue-600 p-4 rounded-xl">
                <Users className="w-7 h-7" />
              </div>
              <div>
                <span className="text-2xl md:text-3xl font-extrabold text-[#0f172a] block">1000+</span>
                <span className="text-xs md:text-sm text-slate-500 font-medium whitespace-nowrap">Happy Students</span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-left border-r border-slate-100 last:border-0 pr-4">
              <div className="bg-[#eff6ff] text-[#2563eb] p-4 rounded-xl">
                <BookOpen className="w-7 h-7" />
              </div>
              <div>
                <span className="text-2xl md:text-3xl font-extrabold text-[#0f172a] block">25+</span>
                <span className="text-xs md:text-sm text-slate-500 font-medium">Courses</span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-left border-r border-slate-100 last:border-0 pr-4">
              <div className="bg-[#f0fdf4] text-[#16a34a] p-4 rounded-xl">
                <Briefcase className="w-7 h-7" />
              </div>
              <div>
                <span className="text-2xl md:text-3xl font-extrabold text-[#0f172a] block">500+</span>
                <span className="text-xs md:text-sm text-slate-500 font-medium">Successful Placements</span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-left">
              <div className="bg-amber-50 text-amber-500 p-4 rounded-xl">
                <Star className="w-7 h-7 fill-amber-500" />
              </div>
              <div>
                <span className="text-2xl md:text-3xl font-extrabold text-[#0f172a] block">4.9/5</span>
                <span className="text-xs md:text-sm text-slate-500 font-medium">Average Rating</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section id="courses" className="pt-24 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10 border-b border-slate-100 pb-5">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0f172a]">Featured Courses</h2>
            <p className="text-slate-500 text-sm mt-1">Industry-standard curriculum built to secure high-paying roles.</p>
          </div>
          <a href="#all-courses" className="text-blue-600 hover:text-blue-800 text-sm font-semibold flex items-center gap-1 group">
            View All Courses
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => {
            const isMatch = !selectedTag || course.title.toLowerCase().includes(selectedTag.toLowerCase()) || course.tags.some(t => t.toLowerCase() === selectedTag.toLowerCase());
            
            return (
              <div
                key={course.id}
                id={`course-${course.id}`}
                className={`bg-white rounded-2xl border p-6 flex flex-col justify-between transition-all duration-300 shadow-sm ${
                  isMatch ? 'opacity-100 scale-100 shadow-md border-blue-100' : 'opacity-65 scale-95 border-slate-100'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    {/* Course Tech Icon representation */}
                    <div className={`p-4 rounded-2xl text-white ${
                      course.accentColor === 'red' ? 'bg-[#ef4444]' :
                      course.accentColor === 'green' ? 'bg-[#16a34a]' :
                      course.accentColor === 'emerald' ? 'bg-[#10b981]' :
                      course.accentColor === 'blue' ? 'bg-[#3b82f6]' :
                      course.accentColor === 'yellow' ? 'bg-[#eab308]' : 'bg-[#f97316]'
                    } font-bold text-lg h-14 w-14 flex items-center justify-center shadow-md`}>
                      {course.title.includes('Java') ? '☕' :
                       course.title.includes('Selenium') ? 'Se' :
                       course.title.includes('Playwright') ? 'Pw' :
                       course.title.includes('API') ? 'API' :
                       course.title.includes('Python') ? 'Py' : 'SQL'}
                    </div>
                    <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
                      {course.duration}
                    </span>
                  </div>

                  <span className={`text-xs font-bold uppercase tracking-wider ${
                    course.level === 'Advanced' ? 'text-amber-500' :
                    course.level === 'Intermediate' ? 'text-blue-500' : 'text-slate-500'
                  }`}>
                    {course.level}
                  </span>

                  <h3 className="text-xl font-bold text-[#0f172a] mt-1 mb-2">{course.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">{course.description}</p>
                  
                  {/* Detailed features of each course */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {course.tags.map(tag => (
                      <span key={tag} className="bg-slate-50 text-slate-600 text-[10px] uppercase tracking-wide font-semibold px-2.5 py-0.5 rounded border border-slate-100">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                  <span className="text-xs text-slate-400 font-medium">Instructor: Ashwini K</span>
                  <button 
                    onClick={onNavigateToStudent}
                    className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold py-2 px-4 rounded-lg shadow-sm transition active:scale-95 cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Student Reviews / Feedback Section */}
      <section id="reviews" className="bg-[#f1f5f9] py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12 border-b border-slate-200 pb-5">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0f172a]">Student Reviews</h2>
              <p className="text-slate-500 text-sm mt-1">Honest words from automation testing graduates now placed in tech.</p>
            </div>
            <a href="#submit-review-form" className="text-blue-600 hover:text-blue-800 text-sm font-semibold flex items-center gap-1">
              Write a Review
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {approvedReviews.map((review) => (
              <div key={review.id} className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition duration-200">
                <div>
                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-4 text-amber-400">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 text-sm italic leading-relaxed mb-6">"{review.text}"</p>
                </div>

                <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
                  <div className="bg-blue-50 text-xl border border-blue-100 border-dashed rounded-full h-10 w-10 flex items-center justify-center">
                    {review.avatar || '🎓'}
                  </div>
                  <div>
                    <span className="font-bold text-sm text-slate-800 block">{review.studentName}</span>
                    <span className="text-[11px] text-slate-400 font-semibold">{review.courseName || 'Alumni'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Review Creation Feature (connecting Landing Page to Admin approval state!) */}
          <div id="submit-review-form" className="bg-white rounded-2xl border shadow-md p-8 max-w-2xl mx-auto">
            <h3 className="text-lg font-bold text-[#0f172a] mb-2 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-600" />
              Share Your Training Experience
            </h3>
            <p className="text-slate-500 text-xs mb-5">Your review will be submitted and queued for moderation by Ashwini K in the Admin panel before publishing.</p>

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full text-sm border bg-slate-50 hover:bg-white text-slate-800 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Course You Took</label>
                  <select
                    value={reviewCourse}
                    onChange={(e) => setReviewCourse(e.target.value)}
                    className="w-full text-sm border bg-slate-50 text-slate-800 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {courses.map(c => (
                      <option key={c.id} value={c.title}>{c.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Star Rating</label>
                <div className="flex gap-1.5 mt-1">
                  {[1, 2, 3, 4, 5].map((starVal) => (
                    <button
                      type="button"
                      key={starVal}
                      onClick={() => setReviewRating(starVal)}
                      className="focus:outline-none"
                    >
                      <Star className={`w-7 h-7 cursor-pointer transition ${
                        starVal <= reviewRating ? 'fill-amber-400 text-amber-500' : 'text-slate-300 hover:text-slate-400'
                      }`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Written Review</label>
                <textarea
                  required
                  rows={3}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Tell potential students about the framework building, live classes, real projects..."
                  className="w-full text-sm border bg-slate-50 hover:bg-white text-slate-800 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>

              {showSubmitSuccess && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-lg p-3 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Review Submitted Successfully!</p>
                    <p>It is now pending review on the <strong>Admin Dashboard</strong>. Toggle view/sign in as Admin to approve it!</p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="bg-[#0b1329] hover:bg-[#1a2e5c] text-white font-medium text-xs rounded-lg py-2.5 px-5 transition active:scale-95 cursor-pointer flex items-center gap-1"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Professional Trainer Bio Section */}
      <section id="about" className="py-20 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 flex justify-center">
          <div className="bg-gradient-to-tr from-blue-700 to-indigo-900 p-1 rounded-3xl overflow-hidden shadow-xl max-w-sm w-full">
            <div className="bg-slate-900 rounded-[22px] overflow-hidden p-6 text-center text-white">
              <div className="h-56 w-56 rounded-full overflow-hidden bg-slate-800 mx-auto border-4 border-blue-500 mb-6">
                {trainerImagePath ? (
                  <img
                    src={trainerImagePath}
                    alt="Ashwini K Bio Portrait"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Users className="w-20 h-20 text-slate-500 mx-auto mt-16" />
                )}
              </div>
              <h3 className="text-2xl font-bold">Ashwini K</h3>
              <p className="text-blue-400 text-sm font-semibold mb-2">Automation Testing Expert</p>
              <div className="h-0.5 w-16 bg-blue-500 mx-auto my-4" />
              <p className="text-slate-400 text-xs leading-relaxed max-w-xs mx-auto">
                "My mission is simple: to build high-quality SDET professionals. I walk away from standard dry explanations and focus heavily on direct code frameworks."
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6">
          <span className="text-xs bg-blue-100 text-blue-700 font-bold uppercase tracking-wider px-3.5 py-1 rounded-full self-start">
            About the Trainer
          </span>
          <h2 className="text-3xl font-extrabold text-[#0f172a] tracking-tight">Transforming Beginners into Elite Quality Leads</h2>
          <p className="text-slate-600 leading-relaxed md:text-lg">
            Ashwini K is a renowned SDET and Test Automation architect with over 8 years of corporate training and engineering leadership experience. Having coached over a thousand candidates directly into major tech and consulting firms.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div className="flex gap-3">
              <span className="text-blue-600 font-bold text-xl">✓</span>
              <div>
                <h4 className="font-bold text-[#0f172a] text-sm">Framework Architecture First</h4>
                <p className="text-slate-500 text-xs">Students build robust Maven, Jenkins, page object model patterns from scratch.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-blue-600 font-bold text-xl">✓</span>
              <div>
                <h4 className="font-bold text-[#0f172a] text-sm">Complete DevOps Integration</h4>
                <p className="text-slate-500 text-xs">Learn Docker, Kubernetes setup, and end-to-end GitLab CI integrations.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-blue-600 font-bold text-xl">✓</span>
              <div>
                <h4 className="font-bold text-[#0f172a] text-sm">Mock Interview Support</h4>
                <p className="text-slate-500 text-xs">Rigorous 1-on-1 calls, resume review service, and company-specific target advice.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-blue-600 font-bold text-xl">✓</span>
              <div>
                <h4 className="font-bold text-[#0f172a] text-sm">Post Placement Counsel</h4>
                <p className="text-slate-500 text-xs">On-the-job Slack channel and technical consulting once hired.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academy Footer */}
      <footer id="contact" className="bg-[#0b1329] text-white pt-16 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-[#1e40af] text-white p-2 rounded-lg font-bold text-base flex items-center justify-center">AK</div>
              <span className="font-bold text-lg">Ashwini K Training</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Industrial grade learning hubs specializing in automated quality engineering, Playwright systems, and live mentoring.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-sm text-slate-200 uppercase tracking-widest mb-4">Courses</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-slate-400">
              <li><a href="#courses" className="hover:text-blue-400">Selenium WebDriver</a></li>
              <li><a href="#courses" className="hover:text-blue-400">Playwright with TS</a></li>
              <li><a href="#courses" className="hover:text-blue-400">API Test Engine</a></li>
              <li><a href="#courses" className="hover:text-blue-400">Java Programming Core</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm text-slate-200 uppercase tracking-widest mb-4">Connect</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-slate-400">
              <li>Email: ashwinik.hp@gmail.com</li>
              <li>WhatsApp/Phone: +91 99643 21884</li>
              <li>Office: Bengaluru Technical Hub, India</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm text-slate-200 uppercase tracking-widest mb-4">Portals</h4>
            <div className="flex flex-col gap-2">
              <button onClick={onNavigateToStudent} className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-2 px-4 rounded w-full transition">
                Student Access
              </button>
              <button onClick={onNavigateToAdmin} className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold py-2 px-4 rounded w-full border border-slate-700 transition">
                Admin Control Room
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 flex flex-col md:flex-row items-center justify-between text-slate-500 text-xs">
          <span>© 2026 Ashwini K Training Academy. All Rights Reserved.</span>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span className="hover:text-slate-300">Privacy Policy</span>
            <span className="hover:text-slate-300">Terms of Use</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
