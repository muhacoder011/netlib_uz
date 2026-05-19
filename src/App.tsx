import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  School, 
  User as UserIcon, 
  Lock, 
  LogOut, 
  LayoutDashboard, 
  GraduationCap, 
  Calendar, 
  Settings,
  ChevronRight,
  Trophy,
  BookOpen,
  Users,
  Plus,
  Trash2,
  Save,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  AlertCircle,
  Timer,
  Maximize2,
  Minimize2,
  Check,
  X,
  Eye,
  Search,
  Calculator,
  FileText,
  Edit,
  Book
} from 'lucide-react';
import { User, UserRole, ScheduleItem, SchoolExam, AttendanceRecord, LessonTopic, TeacherMockResult, SchoolRegistration } from './types';
import { SCHOOL_NAME, MOCK_RESULTS, DIRECTOR_CREDENTIALS, DEPUTY_CREDENTIALS, PREMIUM_TEACHER_CREDENTIALS, GRADES, COMMON_SUBJECTS, SCHOOL_EXAMS, MOCK_STUDENTS, MOCK_SCHEDULE, MOCK_STUDENT, SUPER_ADMIN_CREDENTIALS, MOCK_TEXTBOOKS } from './constants';
import ReactMarkdown from 'react-markdown';

const AppLogo = ({ className = "w-16 h-16" }: { className?: string }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={className} 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Dark Blue Circular Background */}
    <circle cx="50" cy="50" r="48" fill="#1e3a8a" className="fill-blue-900" />
    
    {/* Long Shadow Effect (Subtle) */}
    <path d="M50 50L98 98H70L30 58V50H50Z" fill="black" fillOpacity="0.1" />

    {/* Rising Bars with Cyan/Teal Gradient Look */}
    <rect x="30" y="62" width="9" height="13" rx="4.5" fill="#2dd4bf" />
    <rect x="43" y="52" width="9" height="23" rx="4.5" fill="#2dd4bf" />
    <rect x="56" y="42" width="9" height="33" rx="4.5" fill="#14b8a6" />
    <rect x="69" y="32" width="9" height="43" rx="4.5" fill="#0d9488" />

    {/* Upward Arrow */}
    <path 
      d="M32 58L55 38L57 44M55 38L49 36" 
      stroke="#2dd4bf" 
      strokeWidth="4" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    />
  </svg>
);

function AIAnalyticsSection({ results, userName }: { results: any[], userName: string }) {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState('Computer Science');

  const subjects = [
    'Computer Science',
    'Medicine',
    'Business & Economics',
    'Law',
    'Architecture',
    'Diplomacy & Politics',
    'Engineering',
    'Arts & Humanities',
    'Natural Sciences'
  ];

  const generateAnalysis = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/ai/analyze-results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ results, userName, subject: selectedSubject })
      });
      const data = await response.json();
      setAnalysis(data.analysis);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl border border-indigo-100 p-6 mt-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-indigo-600 text-white rounded-lg">
          <BookOpen size={20} />
        </div>
        <h3 className="font-display font-bold text-slate-800">AI Universitet Analitikasi</h3>
      </div>
      
      {!analysis ? (
        <div className="space-y-4">
          <div className="bg-white/50 p-4 rounded-xl border border-indigo-100/50">
            <label className="block text-xs font-bold text-indigo-600 uppercase tracking-wider mb-2">Yo'nalishni tanlang</label>
            <select 
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full bg-white border border-indigo-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-600/20 transition-all font-semibold text-slate-700"
            >
              {subjects.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="text-center py-2">
            <p className="text-sm text-slate-500 mb-4">Natijalaringiz va tanlangan yo'nalishingiz asosida sizga mos universitetlarni aniqlash.</p>
            <button 
              onClick={generateAnalysis}
              disabled={loading}
              className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-indigo-900/20 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 mx-auto disabled:opacity-50"
            >
              {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Trophy size={16} /> Tahlil qilish</>}
            </button>
          </div>
        </div>
      ) : (
        <div className="markdown-body prose prose-sm max-w-none text-slate-700 bg-white p-6 rounded-xl border border-indigo-100 shadow-sm max-h-[400px] overflow-y-auto">
          <ReactMarkdown>{analysis}</ReactMarkdown>
          <button 
            onClick={() => setAnalysis(null)}
            className="mt-4 text-xs font-bold text-slate-400 hover:text-slate-600 underline"
          >
            Yopish
          </button>
        </div>
      )}
    </div>
  );
}

function AIRoadmapSection({ studentName }: { studentName: string }) {
  const [goal, setGoal] = useState('');
  const [roadmap, setRoadmap] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generateRoadmap = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal) return;
    setLoading(true);
    try {
      const response = await fetch('/api/ai/generate-roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal, studentName })
      });
      const data = await response.json();
      setRoadmap(data.roadmap);
    } catch (error) {
      console.error('Roadmap failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-100 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-green-600 text-white rounded-lg">
          <Calendar size={20} />
        </div>
        <h3 className="font-display font-bold text-slate-800">O'quvchi uchun AI Yo'l xaritasi</h3>
      </div>
      
      {!roadmap ? (
        <form onSubmit={generateRoadmap} className="space-y-4">
          <p className="text-xs text-slate-500 mb-2">O'quvchining maqsadini kiriting (masalan: "IELTS 7.5 olish" yoki "SAT 1500+")</p>
          <div className="flex gap-2">
            <input 
              type="text" 
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="Maqsadni kiriting..."
              className="flex-1 px-4 py-2 bg-white border border-green-200 rounded-xl outline-none focus:ring-2 focus:ring-green-600/20"
              required
            />
            <button 
              type="submit"
              disabled={loading || !goal}
              className="bg-green-600 text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg shadow-green-900/20 hover:bg-green-700 transition-all disabled:opacity-50"
            >
              {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Tuzish'}
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="markdown-body prose prose-sm max-w-none text-slate-700 bg-white p-6 rounded-xl border border-green-100 shadow-sm max-h-[500px] overflow-y-auto">
            <ReactMarkdown>{roadmap}</ReactMarkdown>
          </div>
          <button 
            onClick={() => setRoadmap(null)}
            className="text-xs font-bold text-slate-400 hover:text-slate-600 underline"
          >
            Yangi roadmap tuzish
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>('student');
  const [loginUsername, setLoginUsername] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedGrade, setSelectedGrade] = useState(MOCK_STUDENT.grade || '11-A');
  
  // Local state for persistence during session
  const [dynamicStudents, setDynamicStudents] = useState<User[]>([]);
  const [dynamicSchedules, setDynamicSchedules] = useState<ScheduleItem[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [dynamicExams, setDynamicExams] = useState<SchoolExam[]>([]);
  const [dynamicTeachers, setDynamicTeachers] = useState<User[]>([]);
  const [gradeTeachers, setGradeTeachers] = useState<Record<string, string>>({});
  const [subjectTeachers, setSubjectTeachers] = useState<Record<string, Record<string, string>>>({});
  const [lessonTopics, setLessonTopics] = useState<LessonTopic[]>([]);
  const [teacherMockResults, setTeacherMockResults] = useState<TeacherMockResult[]>([]);
  const [studentResults, setStudentResults] = useState<TeacherMockResult[]>([]);
  const [kioskConfig, setKioskConfig] = useState({ enabled: true, start: 8, end: 16 });
  const [isKioskLocked, setIsKioskLocked] = useState(false);
  const [showKioskAlert, setShowKioskAlert] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  
  // Registration States
  const [registrations, setRegistrations] = useState<SchoolRegistration[]>([]);
  const [isRegistering, setIsRegistering] = useState(false);
  const [regForm, setRegForm] = useState({ schoolName: '', directorName: '', phone: '', email: '' });

  // Initial data population
  useEffect(() => {
    if (dynamicStudents.length === 0) {
      const regions = ["Toshkent sh.", "Andijon", "Samarqand", "Buxoro", "Xorazm", "Namangan", "Farg'ona", "Navoiy"];
      const schools = [
        "Prezident maktabi", "Al-Xorazmiy maktabi", "Mirzo Ulug'bek ixtisoslashtirilgan maktabi", 
        "Netlib Academy", "Temurbeklar maktabi", "1-IDUM", "2-maktab", "Xalqaro maktab"
      ];
      
      const initialStudents: User[] = Array.from({ length: 80 }).map((_, i) => {
        const region = regions[i % regions.length];
        const school = schools[i % schools.length];
        const avgGrade = 3.8 + Math.random() * 1.2;
        return {
          id: `st-${i}`,
          name: `O'quvchi ${i + 1}`,
          role: 'student',
          grade: `${9 + (i % 3)}-A`,
          studentIdNumber: `${9 + (i % 3)}-A-${String(i).padStart(3, '0')}`,
          schoolName: school,
          region: region,
          stats: {
            avgGrade: Number(avgGrade.toFixed(2)),
            attendanceRate: 85 + Math.floor(Math.random() * 15),
            ielts: avgGrade > 4.6 ? (6.0 + Math.floor(Math.random() * 6) * 0.5) : undefined,
            sat: avgGrade > 4.8 ? (1300 + Math.floor(Math.random() * 280)) : undefined,
          }
        };
      });
      setDynamicStudents(initialStudents);
    }
  }, []);

  // Fullscreen logic
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Kiosk Mode Toggle Logic
  useEffect(() => {
    const checkKiosk = () => {
      const now = new Date();
      const hour = now.getHours();
      
      const shouldLock = kioskConfig.enabled && hour >= kioskConfig.start && hour < kioskConfig.end && user !== null && user.role === 'student';
      setIsKioskLocked(shouldLock);
    };

    const interval = setInterval(checkKiosk, 10000);
    checkKiosk();
    return () => clearInterval(interval);
  }, [user, kioskConfig]);

  const toggleKioskAlert = () => {
    setShowKioskAlert(true);
    setTimeout(() => setShowKioskAlert(false), 3000);
  };

  // Registration logic
  const handleRegistrationSchool = (e: React.FormEvent) => {
    e.preventDefault();
    const newReg: SchoolRegistration = {
      id: Math.random().toString(36).substr(2, 9),
      ...regForm,
      status: 'pending',
      submittedAt: new Date().toISOString()
    };
    setRegistrations(prev => [...prev, newReg]);
    setIsRegistering(false);
    setRegForm({ schoolName: '', directorName: '', phone: '', email: '' });
    alert('So\'rov yuborildi! Admin panelda ko\'rib chiqilgach siz bilan bog\'lanishadi.');
  };

  // Simple login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError(null);
    
    // Simulate API call
    setTimeout(() => {
      let foundUser: User | null = null;

      // Check Super Admin
      if (loginUsername === SUPER_ADMIN_CREDENTIALS.username && password === SUPER_ADMIN_CREDENTIALS.password) {
        foundUser = { id: 'super1', name: 'Biloliddin Akramov', role: 'super_admin' };
        setActiveTab('super_admin');
      } else if (loginUsername === DIRECTOR_CREDENTIALS.username && password === DIRECTOR_CREDENTIALS.password) {
        foundUser = { id: 'dir1', name: 'Hayotbek Hoshimov', role: 'director' };
        setActiveTab('management');
      } else if (loginUsername === DEPUTY_CREDENTIALS.username && password === DEPUTY_CREDENTIALS.password) {
        foundUser = { id: 'dep1', name: 'Mamurjon Botayev', role: 'deputy_director' };
        setActiveTab('management');
      } else if (loginUsername === PREMIUM_TEACHER_CREDENTIALS.username && password === PREMIUM_TEACHER_CREDENTIALS.password) {
        foundUser = { id: 'pt1', name: 'Premium Ustoz', role: 'teacher', isPremium: true };
        setActiveTab('teacher_journal');
      } else {
        // Check dynamic approvals
        const approved = registrations.find(r => r.status === 'approved' && r.approvedCredentials?.username === loginUsername && r.approvedCredentials?.password === password);
        if (approved) {
           foundUser = { id: approved.id, name: approved.directorName, role: 'director' };
           setActiveTab('management');
        } else if (userRole === 'student') {
          foundUser = dynamicStudents.find(s => s.name.toLowerCase() === loginUsername.toLowerCase());
        } else if (userRole === 'teacher') {
          foundUser = dynamicTeachers.find(t => t.name.toLowerCase() === loginUsername.toLowerCase());
        }
      }

      if (foundUser) {
        setUser(foundUser);
        setIsLoggingIn(false);
        setPassword('');
        setLoginUsername('');
      } else {
        setLoginError('Foydalanuvchi tizimda topilmadi yoki parol xato!');
        setIsLoggingIn(false);
      }
    }, 1000);
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('dashboard');
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4 font-sans">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200"
          id="login-card"
        >
          <div className="bg-school-blue p-8 text-white text-center">
            <div className="flex justify-center mb-4">
              <div className="p-2 bg-white rounded-2xl shadow-sm border border-slate-100">
                <AppLogo className="w-16 h-16" />
              </div>
            </div>
            <h1 className="text-2xl font-display font-bold tracking-tight">
              {SCHOOL_NAME}
            </h1>
            <p className="text-blue-100/80 mt-2 text-sm">Axborot tizimiga xush kelibsiz</p>
          </div>

          <div className="p-8">
            <div className="flex bg-slate-100 p-1 rounded-lg mb-8">
              <button 
                onClick={() => setUserRole('student')}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${userRole === 'student' ? 'bg-white shadow-sm text-school-blue font-bold shadow-slate-200' : 'text-slate-500 hover:text-slate-700'}`}
                id="student-role-btn"
              >
                O'quvchi
              </button>
              <button 
                onClick={() => setUserRole('teacher')}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${userRole === 'teacher' ? 'bg-white shadow-sm text-school-blue font-bold shadow-slate-200' : 'text-slate-500 hover:text-slate-700'}`}
                id="teacher-role-btn"
              >
                O'qituvchi
              </button>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <AnimatePresence>
                {loginError && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-red-50 text-red-600 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border border-red-100 mb-4"
                  >
                    <AlertCircle size={14} />
                    {loginError}
                  </motion.div>
                )}
              </AnimatePresence>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Foydalanuvchi nomi</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    placeholder="Loginni kiriting"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-school-blue focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Parol</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Parolni kiriting"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-school-blue focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={isLoggingIn}
                className="w-full bg-[#1e3a8a] text-white py-3 rounded-xl font-semibold hover:bg-blue-900 transition-colors shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 disabled:opacity-70"
                id="login-submit-btn"
              >
                {isLoggingIn ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Kirish <ChevronRight size={18} /></>
                )}
              </button>

              <button 
                type="button"
                onClick={() => {
                  setUser({ id: 'guest', name: 'Mehmon Foydalanuvchi', role: 'student' });
                  setActiveTab('dashboard');
                }}
                className="w-full bg-slate-100 text-slate-600 py-3 rounded-xl font-semibold hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 mt-2"
              >
                <Eye size={18} /> Mehmon sifatida kirish
              </button>
            </form>

            {isRegistering ? (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-6 pt-6 border-t border-slate-100 space-y-4"
              >
                <h3 className="text-sm font-bold text-slate-800">Maktabni ro'yxatdan o'tkazish</h3>
                <form onSubmit={handleRegistrationSchool} className="space-y-3">
                  <input 
                    type="text" 
                    placeholder="Maktab nomi"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none"
                    value={regForm.schoolName}
                    onChange={(e) => setRegForm({...regForm, schoolName: e.target.value})}
                    required
                  />
                  <input 
                    type="text" 
                    placeholder="Direktor ismi"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none"
                    value={regForm.directorName}
                    onChange={(e) => setRegForm({...regForm, directorName: e.target.value})}
                    required
                  />
                  <input 
                    type="tel" 
                    placeholder="Telefon"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none"
                    value={regForm.phone}
                    onChange={(e) => setRegForm({...regForm, phone: e.target.value})}
                    required
                  />
                  <input 
                    type="email" 
                    placeholder="Email"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none"
                    value={regForm.email}
                    onChange={(e) => setRegForm({...regForm, email: e.target.value})}
                    required
                  />
                  <div className="flex gap-2">
                    <button 
                      type="submit"
                      className="flex-1 bg-green-600 text-white py-2 rounded-xl text-sm font-bold shadow-lg shadow-green-900/10"
                    >
                      Yuborish
                    </button>
                    <button 
                      onClick={() => setIsRegistering(false)}
                      type="button"
                      className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl text-sm font-bold"
                    >
                      Bekor qilish
                    </button>
                  </div>
                </form>
              </motion.div>
            ) : (
              <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                <p className="text-xs text-slate-500 mb-4">Sizning maktabingiz hali ro'yxatdan o'tmaganmi?</p>
                <button 
                  onClick={() => setIsRegistering(true)}
                  className="text-school-blue font-bold text-sm hover:underline flex items-center justify-center gap-1 mx-auto"
                >
                  <Plus size={16} /> Maktabni ro'yxatdan o'tkazish
                </button>
              </div>
            )}
            
            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
              <p className="text-[10px] text-slate-300 uppercase tracking-[0.2em] font-bold leading-relaxed mb-1">
                Powered by
              </p>
              <p className="text-[11px] text-slate-400 font-bold tracking-tight">
                TOSHLOQ IT PARK AND VERTEX TEAM
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#1e3a8a] text-white flex-shrink-0 md:h-screen sticky top-0 z-50">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-1 bg-white/20 rounded-lg">
              <AppLogo className="w-8 h-8" />
            </div>
            <span className="font-display font-bold text-lg leading-tight uppercase tracking-tight">Netlib Portal</span>
          </div>

          <nav className="space-y-1">
            <SidebarItem 
              icon={<LayoutDashboard size={20} />} 
              label="Bosh sahifa" 
              active={activeTab === 'dashboard'} 
              onClick={() => setActiveTab('dashboard')} 
            />
            {user.id !== 'guest' && (
              <SidebarItem 
                icon={<Trophy size={20} />} 
                label="Reyting" 
                active={activeTab === 'leaderboard'} 
                onClick={() => setActiveTab('leaderboard')} 
              />
            )}
            {user.role === 'student' && user.id !== 'guest' && (
              <>
                <SidebarItem 
                  icon={<Trophy size={20} />} 
                  label="Natijalar" 
                  active={activeTab === 'results'} 
                  onClick={() => setActiveTab('results')} 
                />
                <SidebarItem 
                  icon={<Calendar size={20} />} 
                  label="Dars jadvali" 
                  active={activeTab === 'schedule'} 
                  onClick={() => setActiveTab('schedule')} 
                />
                <SidebarItem 
                  icon={<BookOpen size={20} />} 
                  label="Darsliklar" 
                  active={activeTab === 'textbooks'} 
                  onClick={() => setActiveTab('textbooks')} 
                />
                <SidebarItem 
                  icon={<Book size={20} />} 
                  label="Daftar" 
                  active={activeTab === 'notebook'} 
                  onClick={() => setActiveTab('notebook')} 
                />
              </>
            )}
            {(user.role === 'director' || user.role === 'deputy_director' || (user.role === 'teacher' && user.isPremium)) && (
              <SidebarItem 
                icon={<Settings size={20} />} 
                label="Boshqaruv" 
                active={activeTab === 'management'} 
                onClick={() => setActiveTab('management')} 
              />
            )}
            {(user.role === 'teacher' || user.role === 'director' || user.role === 'deputy_director') && (
              <>
                <SidebarItem 
                  icon={<BookOpen size={20} />} 
                  label="O'qituvchi jurnali" 
                  active={activeTab === 'teacher_journal'} 
                  onClick={() => setActiveTab('teacher_journal')} 
                />
                <SidebarItem 
                  icon={<BookOpen size={20} />} 
                  label="Darsliklar" 
                  active={activeTab === 'textbooks'} 
                  onClick={() => setActiveTab('textbooks')} 
                />
                <SidebarItem 
                  icon={<Book size={20} />} 
                  label="Daftar" 
                  active={activeTab === 'notebook'} 
                  onClick={() => setActiveTab('notebook')} 
                />
              </>
            )}
            {user.id !== 'guest' && (
              <>
                <div className="pt-4 pb-2 px-6">
                  <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Asboblar</p>
                </div>
                <SidebarItem 
                  icon={<Calculator size={20} />} 
                  label="Kalkulyator" 
                  active={activeTab === 'calculator'} 
                  onClick={() => setActiveTab('calculator')} 
                />
                <SidebarItem 
                  icon={<FileText size={20} />} 
                  label="Eslatmalar" 
                  active={activeTab === 'notes'} 
                  onClick={() => setActiveTab('notes')} 
                />
              </>
            )}
            {user.id !== 'guest' && (
              <SidebarItem 
                icon={<UserIcon size={20} />} 
                label="Profil" 
                active={activeTab === 'profile'} 
                onClick={() => setActiveTab('profile')} 
              />
            )}
            {user.role === 'super_admin' && (
              <SidebarItem 
                icon={<Settings size={20} />} 
                label="Admin Panel" 
                active={activeTab === 'super_admin'} 
                onClick={() => setActiveTab('super_admin')} 
              />
            )}
          </nav>
        </div>

        <div className="mt-auto p-6 md:absolute md:bottom-0 md:w-full">
          <div className="p-4 bg-white/5 rounded-xl border border-white/10 mb-4">
            <p className="text-xs text-blue-200/60 uppercase tracking-widest mb-1">Kirilgan profil</p>
            <p className="text-sm font-semibold truncate">{user.name}</p>
            <p className="text-[10px] text-blue-200/80 uppercase mt-1">
              {user.id === 'guest' ? 'Tizim mehmoni' :
               user.role === 'student' ? user.grade + ' o\'quvchisi' : 
               user.role === 'director' ? 'Maktab direktori' :
               user.role === 'deputy_director' ? 'Direktor o\'rinbosari' :
               user.role === 'super_admin' ? 'Tizim Bosh Admini' : 'O\'qituvchi'}
            </p>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-300 hover:bg-white/10 rounded-xl transition-all"
            id="logout-btn"
          >
            <LogOut size={18} />
            <span>Chiqish</span>
          </button>
          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <p className="text-[9px] text-blue-200/40 uppercase tracking-[0.2em] font-bold leading-relaxed">
              Powered by<br />
              <span className="text-blue-100">TOSHLOQ IT PARK AND VERTEX TEAM</span>
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-10 overflow-y-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-display font-bold text-slate-800">
              {user.id === 'guest' && 'Portal Mehmoni 👋'}
              {activeTab === 'dashboard' && user.id !== 'guest' && 'Xayrli kun! 👋'}
              {activeTab === 'results' && 'Imtihon natijalari'}
              {activeTab === 'super_admin' && 'Tizim Boshqaruvi'}
              {activeTab === 'schedule' && 'Haftalik dars jadvali'}
              {activeTab === 'profile' && 'Shaxsiy ma\'lumotlar'}
              {activeTab === 'management' && 'Boshqaruv paneli'}
              {activeTab === 'teacher_journal' && 'O\'qituvchi jurnali'}
            </h2>
            <div className="flex items-center gap-3 mt-1">
              <p className="text-slate-500 text-sm">Bugun: {new Date().toLocaleDateString('uz-UZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <button 
                onClick={toggleFullscreen}
                className="p-1.5 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-school-blue hover:border-school-blue transition-all shadow-sm flex items-center justify-center"
                title="To'liq ekran"
              >
                {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              </button>
            </div>
          </div>

          {(activeTab === 'schedule' || (activeTab === 'management')) && (
            <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-slate-200 shadow-sm">
              <span className="text-xs font-semibold px-3 text-slate-500">Sinf:</span>
              <select 
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="text-sm font-bold text-[#1e3a8a] outline-none py-1 pr-8 bg-transparent"
              >
                {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
          )}
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'dashboard' && (
              user.id === 'guest' ? (
                <VisitorDashboard students={dynamicStudents} mockResults={teacherMockResults} />
              ) : (
                <DashboardView user={user} schedules={dynamicSchedules} attendance={attendance} setAttendance={setAttendance} exams={dynamicExams} gradeTeachers={gradeTeachers} lessonTopics={lessonTopics} />
              )
            )}
            {activeTab === 'results' && <ResultsView user={user} studentId={user.id} teacherMockResults={teacherMockResults} studentResults={studentResults} setStudentResults={setStudentResults} />}
            {activeTab === 'leaderboard' && <LeaderboardView students={dynamicStudents} />}
            {activeTab === 'schedule' && <ScheduleView grade={selectedGrade} schedules={dynamicSchedules} />}
            {activeTab === 'profile' && <ProfileView user={user} gradeTeachers={gradeTeachers} />}
            {activeTab === 'textbooks' && <TextbooksView user={user} />}
            {activeTab === 'notebook' && <NotebookView />}
            {activeTab === 'calculator' && <CalculatorView />}
            {activeTab === 'notes' && <NotesView />}
            {activeTab === 'super_admin' && (
              <SuperAdminView 
                registrations={registrations} 
                setRegistrations={setRegistrations} 
              />
            )}
            {activeTab === 'teacher_journal' && (
              <TeacherJournalView 
                grade={selectedGrade}
                user={user}
                students={dynamicStudents}
                lessonTopics={lessonTopics}
                setLessonTopics={setLessonTopics}
                mockResults={teacherMockResults}
                setMockResults={setTeacherMockResults}
                attendance={attendance}
                setAttendance={setAttendance}
              />
            )}
            {activeTab === 'management' && (
              <ManagementView 
                grade={selectedGrade} 
                students={dynamicStudents} 
                setStudents={setDynamicStudents}
                schedules={dynamicSchedules}
                setSchedules={setDynamicSchedules}
                attendance={attendance}
                exams={dynamicExams}
                setExams={setDynamicExams}
                teachers={dynamicTeachers}
                setTeachers={setDynamicTeachers}
                gradeTeachers={gradeTeachers}
                setGradeTeachers={setGradeTeachers}
                subjectTeachers={subjectTeachers}
                setSubjectTeachers={setSubjectTeachers}
                kioskConfig={kioskConfig}
                setKioskConfig={setKioskConfig}
                user={user}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Kiosk Mode Alert */}
        <AnimatePresence>
          {showKioskAlert && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-md flex items-center justify-center p-6"
            >
              <div className="bg-white rounded-3xl p-10 max-w-sm w-full text-center shadow-2xl border-4 border-school-blue">
                <div className="flex justify-center mb-6">
                  <div className="p-4 bg-red-100 text-red-600 rounded-full">
                    <AlertCircle size={48} />
                  </div>
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-800 mb-2 font-display">DIREKTOR RUXSATI!</h3>
                <p className="text-slate-500 mb-8">Dars vaqti ({kioskConfig.start}:00 - {kioskConfig.end}:00) ilovadan chiqish cheklangan.</p>
                <button 
                  onClick={() => setShowKioskAlert(false)}
                  className="w-full bg-school-blue text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-900/20"
                >
                  Tushundim
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {isKioskLocked && (
          <div 
            className="fixed bottom-4 right-4 z-[9998] cursor-pointer"
            onClick={toggleKioskAlert}
          >
            <div className="bg-[#fbbf24] text-slate-900 p-3 rounded-2xl shadow-xl flex items-center gap-2 animate-pulse">
              <Lock size={18} />
              <span className="text-xs font-bold uppercase">Kiosk Rejimi Yoqilgan</span>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function SuperAdminView({ registrations, setRegistrations }: { registrations: SchoolRegistration[], setRegistrations: React.Dispatch<React.SetStateAction<SchoolRegistration[]>> }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [creds, setCreds] = useState({ username: '', password: '' });

  const handleApprove = (id: string) => {
    setRegistrations(prev => prev.map(r => r.id === id ? { ...r, status: 'approved', approvedCredentials: { ...creds } } : r));
    setEditingId(null);
    setCreds({ username: '', password: '' });
  };

  const handleReject = (id: string) => {
    setRegistrations(prev => prev.map(r => r.id === id ? { ...r, status: 'rejected' } : r));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-100">
           <h3 className="font-display font-bold text-slate-800">Maktablarni ro'yxatdan o'tkazish so'rovlari</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/80 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Maktab</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Direktor / Kontakt</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Sana</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Holat</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Harakatlar</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((reg) => (
                <tr key={reg.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-slate-800">{reg.schoolName}</span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-slate-700">{reg.directorName}</p>
                    <p className="text-xs text-slate-400">{reg.phone} | {reg.email}</p>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-500">
                    {new Date(reg.submittedAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${reg.status === 'approved' ? 'bg-green-100 text-green-700' : reg.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                      {reg.status === 'pending' ? 'Kutilmoqda' : reg.status === 'approved' ? 'Tasdiqlangan' : 'Rad etilgan'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {reg.status === 'pending' && (
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setEditingId(reg.id)}
                          className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"
                          title="Tasdiqlash"
                        >
                          <Check size={16} />
                        </button>
                        <button 
                          onClick={() => handleReject(reg.id)}
                          className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                          title="Rad etish"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    )}
                    {reg.status === 'approved' && (
                      <div className="text-[10px] font-mono text-slate-400">
                        L: {reg.approvedCredentials?.username}<br/>
                        P: {reg.approvedCredentials?.password}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {registrations.length === 0 && (
                <tr>
                   <td colSpan={5} className="px-6 py-10 text-center text-slate-400 italic">Hozircha so'rovlar yo'q</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {editingId && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl border border-slate-200">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Kirish ma'lumotlarini o'rnating</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Login</label>
                  <input 
                    type="text" 
                    value={creds.username}
                    onChange={(e) => setCreds({...creds, username: e.target.value})}
                    placeholder="Masalan: DIR_SCHOOL1"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Parol</label>
                  <input 
                    type="text" 
                    value={creds.password}
                    onChange={(e) => setCreds({...creds, password: e.target.value})}
                    placeholder="Masalan: Pa$$w0rd"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button 
                    onClick={() => handleApprove(editingId)}
                    className="flex-1 bg-green-600 text-white py-2 rounded-xl font-bold shadow-lg shadow-green-900/10"
                  >
                    Tasdiqlash
                  </button>
                  <button 
                    onClick={() => setEditingId(null)}
                    className="flex-1 bg-slate-100 text-slate-600 py-2 rounded-xl font-bold"
                  >
                    Yopish
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LeaderboardView({ students }: { students: User[] }) {
  const [activeBoard, setActiveBoard] = useState<'students' | 'grades'>('students');
  const sortedStudents = [...students].sort((a, b) => (b.stats?.avgGrade || 0) - (a.stats?.avgGrade || 0));

  // Calculate grade ratings
  const gradeStats = GRADES.map(grade => {
    const gradeStudents = students.filter(s => s.grade === grade);
    if (gradeStudents.length === 0) return { grade, avgGPA: 0, avgAttendance: 0, score: 0 };
    
    const avgGPA = gradeStudents.reduce((acc, s) => acc + (s.stats?.avgGrade || 0), 0) / gradeStudents.length;
    const avgAttendance = gradeStudents.reduce((acc, s) => acc + (s.stats?.attendanceRate || 0), 0) / gradeStudents.length;
    // Simple score calculation: GPA * 20 + Attendance (max 100+100=200)
    const score = (avgGPA * 20) + avgAttendance;
    
    return { grade, avgGPA, avgAttendance, score };
  }).sort((a, b) => b.score - a.score);

  return (
    <div className="space-y-6">
      <div className="flex bg-white p-1 rounded-2xl border border-slate-200 w-fit mb-4">
        <button 
          onClick={() => setActiveBoard('students')}
          className={`px-8 py-2.5 rounded-xl font-bold text-sm transition-all ${activeBoard === 'students' ? 'bg-school-blue text-white shadow-lg shadow-blue-900/20' : 'text-slate-500 hover:text-slate-800'}`}
        >
          O'quvchilar
        </button>
        <button 
          onClick={() => setActiveBoard('grades')}
          className={`px-8 py-2.5 rounded-xl font-bold text-sm transition-all ${activeBoard === 'grades' ? 'bg-school-blue text-white shadow-lg shadow-blue-900/20' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Sinfalr reytingi
        </button>
      </div>

      {activeBoard === 'students' ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sortedStudents.slice(0, 3).map((student, idx) => (
              <div key={student.id} className={`p-6 rounded-3xl border shadow-sm relative overflow-hidden transition-transform hover:scale-[1.02] ${idx === 0 ? 'bg-amber-50 border-amber-200' : 'bg-white border-slate-200'}`}>
                <div className="absolute -top-4 -right-4 text-slate-200 transform rotate-12">
                   <Trophy size={80} className={idx === 0 ? 'text-amber-200' : 'text-slate-100'} />
                </div>
                <div className="relative z-10">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold mb-4 ${idx === 0 ? 'bg-amber-500' : 'bg-slate-400'}`}>
                    {idx + 1}
                  </div>
                  <h4 className="font-display font-bold text-slate-800">{student.name}</h4>
                  <p className="text-xs text-slate-500 mb-4">{student.grade} sinf</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                       <p className="text-[10px] uppercase font-bold text-slate-400">GPA</p>
                       <p className="text-lg font-bold text-school-blue">{student.stats?.avgGrade?.toFixed(1)}</p>
                      <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1 overflow-hidden">
                        <div 
                          className="bg-school-blue h-full shadow-[0_0_8px_rgba(30,58,138,0.3)]" 
                          style={{ width: `${((student.stats?.avgGrade || 0) / 5) * 100}%` }} 
                        />
                      </div>
                    </div>
                    <div>
                       <p className="text-[10px] uppercase font-bold text-slate-400">IELTS</p>
                       <p className="text-lg font-bold text-amber-600">{student.stats?.ielts || 'N/A'}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
               <h4 className="font-display font-bold text-slate-800">Umumiy reyting</h4>
               <div className="flex gap-2">
                  <span className="text-[10px] px-2 py-1 bg-white border border-slate-200 rounded font-bold uppercase">SAT</span>
                  <span className="text-[10px] px-2 py-1 bg-white border border-slate-200 rounded font-bold uppercase">Milliy Sertifikat</span>
               </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                    <th className="px-6 py-4">O'rin</th>
                    <th className="px-6 py-4">O'quvchi</th>
                    <th className="px-6 py-4">GPA</th>
                    <th className="px-6 py-4">IELTS/SAT</th>
                    <th className="px-6 py-4 text-center">Davomat</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedStudents.map((s, idx) => (
                    <tr key={s.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-bold text-slate-400">{idx + 1}</td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-bold text-slate-800">{s.name}</p>
                        <p className="text-[10px] text-slate-500">{s.grade}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          <span className="font-bold text-school-blue">{s.stats?.avgGrade?.toFixed(1)}</span>
                          <div className="w-16 bg-slate-100 h-1 rounded-full overflow-hidden">
                            <div className="bg-school-blue h-full" style={{ width: `${((s.stats?.avgGrade || 0) / 5) * 100}%` }} />
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                           <span className="text-xs font-semibold px-2 py-0.5 bg-red-50 text-red-600 rounded">I: {s.stats?.ielts || '-'}</span>
                           <span className="text-xs font-semibold px-2 py-0.5 bg-blue-50 text-blue-600 rounded">S: {s.stats?.sat || '-'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden max-w-[100px] mx-auto">
                           <div className="bg-green-500 h-full" style={{ width: `${s.stats?.attendanceRate}%` }} />
                        </div>
                        <p className="text-[10px] text-center mt-1 font-bold text-slate-500">{s.stats?.attendanceRate}%</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
             <h4 className="font-display font-bold text-slate-800">Sinfalr reytingi (Akademik + Davomat)</h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                  <th className="px-6 py-4 w-20">O'rin</th>
                  <th className="px-6 py-4">Sinf</th>
                  <th className="px-6 py-4">O'rtacha GPA</th>
                  <th className="px-6 py-4">O'rtacha Davomat</th>
                  <th className="px-6 py-4 text-right">Reyting Balli</th>
                </tr>
              </thead>
              <tbody>
                {gradeStats.map((g, idx) => (
                  <tr key={g.grade} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${idx === 0 ? 'bg-amber-500 text-white' : idx === 1 ? 'bg-slate-300 text-slate-700' : idx === 2 ? 'bg-amber-700 text-white' : 'bg-slate-100 text-slate-400'}`}>
                        {idx + 1}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-800">{g.grade}</td>
                    <td className="px-6 py-4 font-semibold text-school-blue">{g.avgGPA.toFixed(2)}</td>
                    <td className="px-6 py-4 font-semibold text-green-600">{g.avgAttendance.toFixed(1)}%</td>
                    <td className="px-6 py-4 text-right">
                       <span className="bg-slate-100 px-3 py-1 rounded-full text-xs font-bold text-slate-600 border border-slate-200">
                          {g.score.toFixed(1)}
                       </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function SidebarItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${active ? 'bg-[#fbbf24] text-slate-900 shadow-lg shadow-amber-400/20 font-semibold text-left' : 'text-blue-100 hover:bg-white/10 text-left'}`}
    >
      {icon}
      <span className="text-sm">{label}</span>
    </button>
  );
}

function VisitorDashboard({ students, mockResults }: { students: User[], mockResults: TeacherMockResult[] }) {
  const [searchId, setSearchId] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedSchool, setSelectedSchool] = useState('');
  const [foundStudent, setFoundStudent] = useState<User | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = students.find(s => 
      s.studentIdNumber?.toLowerCase() === searchId.toLowerCase() && 
      (!selectedRegion || s.region?.toLowerCase().includes(selectedRegion.toLowerCase())) &&
      (!selectedSchool || s.schoolName?.toLowerCase().includes(selectedSchool.toLowerCase()))
    );
    setFoundStudent(found || null);
    setSearched(true);
  };

  const studentResults = foundStudent ? mockResults.filter(r => r.studentId === foundStudent.id) : [];

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm transition-all hover:border-school-blue/30">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 bg-school-blue/10 text-school-blue rounded-2xl">
            <Eye size={24} />
          </div>
          <div>
            <h3 className="text-xl font-display font-bold text-slate-800">Qidiruv xizmati</h3>
            <p className="text-sm text-slate-500">Viloyat, maktab va ID orqali o'quvchi ma'lumotlarini toping.</p>
          </div>
        </div>
        
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Viloyat nomi</label>
              <input 
                type="text"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                placeholder="Masalan: Toshkent sh., Andijon..."
                className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-school-blue/20 font-semibold text-slate-700"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Maktab nomi / raqami</label>
              <input 
                type="text"
                value={selectedSchool}
                onChange={(e) => setSelectedSchool(e.target.value)}
                placeholder="Masalan: Prezident maktabi, 1-IDUM..."
                className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-school-blue/20 font-semibold text-slate-700"
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <input 
              type="text" 
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="Student ID (masalan: 9-A-000)..."
              className="flex-1 px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-school-blue/20 font-semibold text-slate-700"
              required
            />
            <button 
              type="submit"
              className="bg-school-blue text-white px-10 py-4 rounded-2xl font-bold shadow-lg shadow-blue-900/20 hover:bg-blue-900 transition-all flex items-center justify-center gap-2 min-w-[200px]"
            >
              <Search size={18} /> Qidirish
            </button>
          </div>
        </form>
      </div>

      {searched && !foundStudent && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }}
          className="bg-red-50 border border-red-100 p-10 rounded-3xl text-center"
        >
          <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="text-red-500" size={32} />
          </div>
          <h4 className="text-xl font-bold text-red-800">O'quvchi topilmadi</h4>
        </motion.div>
      )}

      {foundStudent && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                <UserIcon size={40} />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-[10px] font-bold uppercase tracking-wider">{foundStudent.region}</span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold uppercase tracking-wider">{foundStudent.schoolName}</span>
                  <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-[10px] font-bold uppercase tracking-wider">{foundStudent.grade} sinf</span>
                </div>
                <h3 className="text-3xl font-display font-bold text-slate-800">{foundStudent.name}</h3>
                <p className="text-slate-400 text-sm mt-1 font-mono uppercase tracking-widest">Student ID: {foundStudent.studentIdNumber}</p>
              </div>
            </div>
            <div className="flex gap-4 w-full md:w-auto">
               <div className="flex-1 md:flex-none text-center bg-slate-50 px-8 py-4 rounded-2xl border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-widest">GPA</p>
                  <p className="text-3xl font-black text-school-blue">{foundStudent.stats?.avgGrade?.toFixed(2) || '0.00'}</p>
               </div>
               <div className="flex-1 md:flex-none text-center bg-slate-50 px-8 py-4 rounded-2xl border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-widest">Davomat</p>
                  <p className="text-3xl font-black text-green-600">{foundStudent.stats?.attendanceRate || 0}%</p>
               </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h4 className="font-display font-bold text-slate-800 mb-6 underline decoration-school-blue/30">Akademik Portfoliio</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Sertifikatlar</p>
                <div className="space-y-3">
                  {foundStudent.stats?.ielts && (
                    <div className="flex justify-between items-center p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
                      <span className="font-bold text-slate-700">IELTS</span>
                      <span className="text-lg font-black text-amber-600">{foundStudent.stats.ielts}</span>
                    </div>
                  )}
                  {foundStudent.stats?.sat && (
                    <div className="flex justify-between items-center p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
                      <span className="font-bold text-slate-700">SAT</span>
                      <span className="text-lg font-black text-blue-600">{foundStudent.stats.sat}</span>
                    </div>
                  )}
                  {!foundStudent.stats?.ielts && !foundStudent.stats?.sat && (
                    <p className="text-xs text-slate-400 italic">Sertifikatlar topilmadi</p>
                  )}
                </div>
              </div>
              <div className="bg-white">
                <AIAnalyticsSection results={studentResults} userName={foundStudent.name} />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

function DashboardView({ user, schedules, attendance, setAttendance, exams, gradeTeachers, lessonTopics }: { user: User, schedules: ScheduleItem[], attendance: AttendanceRecord[], setAttendance: (a: AttendanceRecord[]) => void, exams: SchoolExam[], gradeTeachers: Record<string, string>, lessonTopics: LessonTopic[] }) {
  const firstName = user.name.split(' ')[1] || user.name.split(' ')[0];
  const today = new Date().toLocaleDateString('uz-UZ', { weekday: 'long' });
  const todayDate = new Date().toISOString().split('T')[0];
  const todayLessons = schedules.find(s => s.day.toLowerCase() === today.toLowerCase() && s.grade === user.grade)?.lessons || [];
  const todayTopicList = lessonTopics.filter(t => t.grade === user.grade && t.date === todayDate);
  const todayTopic = todayTopicList[todayTopicList.length - 1]; // Get latest
  const classTeacher = user.grade ? gradeTeachers[user.grade] : null;

  const hasAttended = attendance.some(a => a.studentId === user.id && a.date === todayDate);

  const handleAttendance = () => {
    if (!hasAttended && user.id) {
       setAttendance([...attendance, { studentId: user.id, date: todayDate, status: 'present' }]);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <section className="bg-gradient-to-br from-[#1e3a8a] to-blue-900 rounded-3xl p-10 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-display font-bold mb-3">Xush kelibsiz, {firstName}!</h3>
            <p className="text-blue-100/80 text-sm max-w-md leading-relaxed">O'zlashtirish ko'rsatkichlaringizni kuzatib boring, dars jadvalini ko'ring va natijalaringizni tahlil qiling.</p>
            
            <div className="flex flex-wrap gap-4 mt-8">
              <div className="px-6 py-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/10 flex items-center gap-2">
                <Users size={16} className="text-amber-400" />
                <span className="text-xs font-bold">{user.grade} sinf</span>
              </div>
              <div className="px-6 py-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/10 flex items-center gap-2">
                <CheckCircle2 size={16} className="text-green-400" />
                <span className="text-xs font-bold">Davomat: {user.stats?.attendanceRate || 0}%</span>
              </div>
              {!hasAttended && user.role === 'student' && (
                <button 
                  onClick={handleAttendance}
                  className="px-6 py-3 bg-[#fbbf24] text-slate-900 rounded-2xl font-bold text-xs hover:scale-105 transition-transform flex items-center gap-2"
                >
                  <Plus size={16} /> Keldim deb belgilash
                </button>
              )}
              {hasAttended && (
                 <div className="px-6 py-3 bg-green-500/20 text-green-300 rounded-2xl font-bold text-xs border border-green-500/30 flex items-center gap-2">
                  <CheckCircle2 size={16} /> Bugun keldiz
                </div>
              )}
            </div>
          </div>
          <div className="absolute right-0 top-0 opacity-10 transform scale-150 p-4">
             <School size={300} />
          </div>
        </section>

        <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display font-bold text-slate-800 flex items-center gap-2">
              <Trophy size={18} className="text-[#fbbf24]" />
              Milliy sertifikat imtihonlari
            </h3>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Yaqinlashayotgan</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {exams.map(exam => (
              <div key={exam.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-bold text-slate-800">{exam.subject}</p>
                    {exam.isMock && <span className="text-[8px] bg-amber-100 text-amber-700 px-1 rounded font-bold uppercase tracking-tighter">Mock</span>}
                  </div>
                  <p className="text-[10px] text-slate-500 flex items-center gap-1 mt-1">
                    <Clock size={10} /> Sana: {exam.date}
                  </p>
                </div>
                <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center">
                   <Timer size={14} className="text-school-blue" />
                   <span className="text-[10px] font-bold mt-1 uppercase">{exam.type}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="space-y-6">
        <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="font-display font-bold text-slate-800 flex items-center gap-2 mb-4">
            <Calendar size={18} className="text-[#1e3a8a]" />
            Bugungi darslar
          </h3>
          <div className="space-y-4">
            {todayTopic && (
               <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100/50 mb-2">
                  <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-1">Eng so'nggi kiritilgan mavzu:</p>
                  <p className="text-sm font-bold text-slate-800 leading-tight">{todayTopic.topic}</p>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase font-mono">{todayTopic.subject}</p>
               </div>
            )}
            {todayLessons.length > 0 ? todayLessons.map((lesson, idx) => (
              <div key={idx} className="relative pl-4 border-l-2 border-slate-100 pb-2 last:pb-0">
                <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-[#1e3a8a]" />
                <p className="text-[10px] text-slate-400 font-semibold">{lesson.time}</p>
                <p className="text-sm font-bold text-slate-800">{lesson.subject}</p>
                <p className="text-xs text-slate-500">{lesson.teacher} ({lesson.room}-xona)</p>
              </div>
            )) : (
              <p className="text-xs text-slate-400 italic">Bugun darslar mavjud emas</p>
            )}
          </div>
        </section>

        <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="font-display font-bold text-slate-800 flex items-center gap-2 mb-4 text-sm uppercase tracking-wider opacity-60">
            E'lonlar
          </h3>
          <div className="space-y-3">
            {classTeacher && (
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                <p className="text-xs font-bold text-blue-800">Sinf rahbari</p>
                <p className="text-sm text-blue-700 font-semibold mt-1">{classTeacher}</p>
              </div>
            )}
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
              <p className="text-xs font-bold text-amber-800">Chet tillarini o'rganish markazi</p>
              <p className="text-[10px] text-amber-700/80 mt-1">Dushanba kunidan boshlab IELTS kurslariga qabul boshlanadi.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function ResultsView({ user, studentId, teacherMockResults, studentResults, setStudentResults }: { user: User, studentId?: string, teacherMockResults: TeacherMockResult[], studentResults: TeacherMockResult[], setStudentResults: React.Dispatch<React.SetStateAction<TeacherMockResult[]>> }) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [examCategory, setExamCategory] = useState<'IELTS' | 'SAT' | 'DTM' | 'Certificate' | ''>('');
  const [scores, setScores] = useState({
    ieltsL: '', ieltsR: '', ieltsW: '', ieltsS: '',
    satMath: '', satEnglish: '',
    dtmTotal: '',
    certName: '', certDetails: '', certLink: ''
  });
  const [resultDate, setResultDate] = useState(new Date().toISOString().split('T')[0]);

  const calculateOverall = () => {
    if (examCategory === 'IELTS') {
      const vals = [parseFloat(scores.ieltsL), parseFloat(scores.ieltsR), parseFloat(scores.ieltsW), parseFloat(scores.ieltsS)].filter(v => !isNaN(v));
      if (vals.length === 4) {
        const avg = vals.reduce((a, b) => a + b, 0) / 4;
        return (Math.round(avg * 2) / 2).toFixed(1);
      }
    } else if (examCategory === 'SAT') {
      const total = (parseInt(scores.satMath) || 0) + (parseInt(scores.satEnglish) || 0);
      return total ? total.toString() : '';
    } else if (examCategory === 'DTM') {
      return scores.dtmTotal;
    } else if (examCategory === 'Certificate') {
      return 'Sertifikatlangan';
    }
    return '';
  };

  const handleAddResult = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId || !examCategory) return;

    const finalScore = calculateOverall();
    let detailStr = '';
    if (examCategory === 'IELTS') detailStr = ` (L:${scores.ieltsL}, R:${scores.ieltsR}, W:${scores.ieltsW}, S:${scores.ieltsS})`;
    if (examCategory === 'SAT') detailStr = ` (M:${scores.satMath}, E:${scores.satEnglish})`;
    if (examCategory === 'Certificate') detailStr = `: ${scores.certName} (${scores.certDetails})${scores.certLink ? ` [Havola:${scores.certLink}]` : ''}`;

    const result: TeacherMockResult = {
      id: Math.random().toString(36).substr(2, 9),
      studentId: studentId,
      studentName: user.name, // Added studentName
      grade: user.grade || 'N/A', 
      subject: examCategory === 'Certificate' ? `Sertifikat: ${scores.certName}` : examCategory,
      score: `${finalScore}${detailStr}`,
      date: resultDate
    };
    
    setStudentResults(prev => [result, ...prev]);
    setScores({ ieltsL: '', ieltsR: '', ieltsW: '', ieltsS: '', satMath: '', satEnglish: '', dtmTotal: '', certName: '', certDetails: '', certLink: '' });
    setExamCategory('');
    setShowAddForm(false);
  };

  const allResults = [
    ...MOCK_RESULTS.map(r => ({ ...r, source: 'official', type: 'official' })),
    ...teacherMockResults.filter(r => r.studentId === studentId).map(r => ({
      id: r.id,
      examType: r.subject,
      date: r.date,
      score: r.score,
      details: 'Ustoz tomonidan kiritilgan',
      source: 'teacher',
      type: 'teacher'
    })),
    ...studentResults.filter(r => r.studentId === studentId).map(r => ({
      id: r.id,
      examType: r.subject,
      date: r.date,
      score: r.score,
      details: 'O\'quvchi tomonidan kiritilgan',
      source: 'student',
      type: 'student'
    }))
  ].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="space-y-6">
      {user.role === 'student' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="font-display font-bold text-slate-800">Mening yutuqlarim</h3>
              <p className="text-slate-500 text-xs mt-1">Erishilgan natija yoki sertifikatlaringizni qo'shing</p>
            </div>
            <button 
              onClick={() => setShowAddForm(!showAddForm)}
              className="flex items-center gap-2 bg-school-blue text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-900 transition-all shadow-lg shadow-blue-900/20"
            >
              <Plus size={18} />
              {showAddForm ? 'Yopish' : 'Natija qo\'shish'}
            </button>
          </div>

          <AnimatePresence>
            {showAddForm && (
              <motion.form 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleAddResult}
                className="space-y-6 overflow-hidden pt-4 border-t border-slate-100"
              >
                {!examCategory ? (
                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                     {['IELTS', 'SAT', 'DTM', 'Certificate'].map(cat => (
                        <button 
                          key={cat}
                          type="button"
                          onClick={() => setExamCategory(cat as any)}
                          className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-center hover:border-school-blue hover:text-school-blue transition-all group"
                        >
                           <Trophy size={24} className="mx-auto mb-2 text-slate-300 group-hover:text-school-blue" />
                           <span className="text-xs font-bold block">{cat === 'Certificate' ? 'Sertifikat' : cat}</span>
                        </button>
                     ))}
                   </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                       <span className="text-xs font-bold text-school-blue uppercase">{examCategory} ma'lumotlari</span>
                       <button type="button" onClick={() => setExamCategory('')} className="text-[10px] text-slate-400 font-bold hover:text-slate-600 underline">Kategoriyani o'zgartirish</button>
                    </div>

                    {examCategory === 'IELTS' && (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                         {(['ieltsL', 'ieltsR', 'ieltsW', 'ieltsS'] as const).map(k => (
                           <div key={k}>
                             <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{k.charAt(5)}</label>
                             <input 
                              type="number" step="0.5" min="0" max="9" 
                              value={scores[k]}
                              onChange={(e) => setScores({...scores, [k]: e.target.value})}
                              placeholder="0-9"
                              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-school-blue/20"
                             />
                           </div>
                         ))}
                      </div>
                    )}

                    {examCategory === 'SAT' && (
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                           <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Math</label>
                           <input 
                            type="number" max="800"
                            value={scores.satMath}
                            onChange={(e) => setScores({...scores, satMath: e.target.value})}
                            placeholder="Maks 800"
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                           />
                        </div>
                        <div>
                           <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">English</label>
                           <input 
                            type="number" max="800"
                            value={scores.satEnglish}
                            onChange={(e) => setScores({...scores, satEnglish: e.target.value})}
                            placeholder="Maks 800"
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                           />
                        </div>
                      </div>
                    )}

                    {examCategory === 'DTM' && (
                       <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">To'plangan ball (Masalan 189 gacha)</label>
                          <input 
                            type="number" step="0.1" 
                            value={scores.dtmTotal}
                            onChange={(e) => setScores({...scores, dtmTotal: e.target.value})}
                            placeholder="Masalan: 156.4"
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-school-blue/20"
                          />
                          <p className="text-[10px] text-slate-400 mt-2 italic">O'zbekiston oliy ta'lim tizimidagi maksimal 189 ballik shkala asosida.</p>
                       </div>
                    )}

                    {examCategory === 'Certificate' && (
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                           <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sertifikat nomi</label>
                           <input 
                            type="text" 
                            value={scores.certName}
                            onChange={(e) => setScores({...scores, certName: e.target.value})}
                            placeholder="Masalan: CEFR, IT Specialist, Go-Web"
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                           />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                           <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Darajasi / Izoh</label>
                           <input 
                            type="text" 
                            value={scores.certDetails}
                            onChange={(e) => setScores({...scores, certDetails: e.target.value})}
                            placeholder="Masalan: B2 daraja, Oltin medal"
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                           />
                        </div>
                        <div className="col-span-2">
                           <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sertifikat havolasi (Drive, Dropbox va h.k.) - Ixtiyoriy</label>
                           <input 
                            type="url" 
                            value={scores.certLink}
                            onChange={(e) => setScores({...scores, certLink: e.target.value})}
                            placeholder="https://example.com/my-cert"
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                           />
                        </div>
                      </div>
                    )}

                    <div className="flex gap-4">
                       <div className="flex-1">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Olingan sana</label>
                          <input 
                            type="date" 
                            value={resultDate}
                            onChange={(e) => setResultDate(e.target.value)}
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                          />
                       </div>
                       <div className="flex items-end">
                          <button 
                            type="submit"
                            className="bg-green-600 text-white px-8 py-2 rounded-xl font-bold shadow-lg shadow-green-900/10 hover:bg-green-700 transition-all"
                          >
                             Saqlash
                          </button>
                       </div>
                    </div>
                  </div>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-100">
           <h4 className="font-display font-bold text-slate-800">Natijalar jadvali</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/80 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Imtihon turi</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Sana</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Natija</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Manba</th>
              </tr>
            </thead>
            <tbody>
              {allResults.map((res) => (
                <tr key={res.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${(res.examType as string).includes('IELTS') ? 'bg-red-50 text-red-600' : (res.examType as string).includes('Sertifikat') ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}>
                        <Trophy size={16} />
                      </div>
                      <span className="text-sm font-bold text-slate-800">{res.examType}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{res.date}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${res.type === 'official' ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'}`}>
                      {res.score}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${res.source === 'official' ? 'bg-amber-100 text-amber-700' : res.source === 'teacher' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                      {res.source === 'official' ? 'Rasmiy' : res.source === 'teacher' ? 'Portal (Ustoz)' : 'O\'quvchi'}
                    </span>
                  </td>
                </tr>
              ))}
              {allResults.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-slate-400 italic text-sm">Hozircha natijalar mavjud emas</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <AIAnalyticsSection results={allResults} userName={user.name} />
    </div>
  );
}

function ScheduleView({ grade, schedules }: { grade: string, schedules: ScheduleItem[] }) {
  // Map days to grid or list
  const days = ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {days.map((day) => {
        const daySchedule = schedules.find(s => s.day === day && s.grade === grade);
        return (
          <div key={day} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className={`px-6 py-4 border-b border-slate-100 flex items-center justify-between ${daySchedule ? 'bg-slate-50' : 'bg-slate-50/50 grayscale'}`}>
              <h4 className="font-bold text-slate-800">{day}</h4>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-200 text-slate-600 rounded uppercase">Hafta A</span>
            </div>
            <div className="p-6 flex-1">
              {daySchedule ? (
                <div className="space-y-4">
                  {daySchedule.lessons.map((lesson, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="text-[10px] font-bold text-slate-400 w-12 pt-1">{lesson.time.split(' - ')[0]}</div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-slate-800">{lesson.subject}</p>
                        <p className="text-[10px] text-slate-500">{lesson.teacher} • {lesson.room}-xona</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex items-center justify-center h-full py-10 opacity-30 italic text-sm">
                  Dars jadvali kiritilmagan
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function NotebookView() {
  const [notebooks, setNotebooks] = useState<{id: string, subject: string, content: string, lastModified: string}[]>(() => {
    const saved = localStorage.getItem('school_notebooks');
    return saved ? JSON.parse(saved) : [];
  });
  const [activeNotebookId, setActiveNotebookId] = useState<string | null>(null);
  const [showSubjectPicker, setShowSubjectPicker] = useState(false);

  const activeNotebook = notebooks.find(n => n.id === activeNotebookId);

  const createNotebook = (subject: string) => {
    const newId = Date.now().toString();
    const newNb = {
      id: newId,
      subject,
      content: '',
      lastModified: new Date().toLocaleString()
    };
    const updated = [newNb, ...notebooks];
    setNotebooks(updated);
    localStorage.setItem('school_notebooks', JSON.stringify(updated));
    setActiveNotebookId(newId);
    setShowSubjectPicker(false);
  };

  const updateContent = (content: string) => {
    if (!activeNotebookId) return;
    const updated = notebooks.map(n => 
      n.id === activeNotebookId ? { ...n, content, lastModified: new Date().toLocaleString() } : n
    );
    setNotebooks(updated);
    localStorage.setItem('school_notebooks', JSON.stringify(updated));
  };

  const deleteNotebook = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = notebooks.filter(n => n.id !== id);
    setNotebooks(updated);
    localStorage.setItem('school_notebooks', JSON.stringify(updated));
    if (activeNotebookId === id) setActiveNotebookId(null);
  };

  return (
    <div className="h-[calc(100vh-200px)] flex flex-col md:flex-row gap-6">
      {/* Sidebar List */}
      <div className="w-full md:w-72 flex flex-col gap-4">
        <button 
          onClick={() => setShowSubjectPicker(true)}
          className="w-full py-4 bg-school-blue text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg hover:bg-school-blue/90 transition-all"
        >
          <Plus size={20} /> Yangi daftar ochish
        </button>

        <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
          {notebooks.map(nb => (
            <div 
              key={nb.id}
              onClick={() => setActiveNotebookId(nb.id)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all ${activeNotebookId === nb.id ? 'bg-white border-school-blue shadow-md' : 'bg-slate-50 border-slate-200 hover:border-slate-300'}`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="text-[10px] font-bold text-school-blue uppercase tracking-widest">{nb.subject}</span>
                <button onClick={(e) => deleteNotebook(nb.id, e)} className="text-slate-400 hover:text-rose-500"><X size={14} /></button>
              </div>
              <h4 className="font-bold text-slate-800 line-clamp-1">{nb.content ? nb.content.substring(0, 30) : 'Yozuv yo\'q...'}</h4>
              <p className="text-[9px] text-slate-400 mt-2 font-medium">{nb.lastModified}</p>
            </div>
          ))}
          {notebooks.length === 0 && (
            <div className="text-center py-12 px-4 opacity-40">
              <Book size={48} className="mx-auto mb-3" />
              <p className="text-xs font-medium">Hali daftarlar yo'q</p>
            </div>
          )}
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col">
        {activeNotebook ? (
          <>
            <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-display font-bold text-slate-800">{activeNotebook.subject} daftari</h3>
                <p className="text-xs text-slate-400">Oxirgi o'zgarish: {activeNotebook.lastModified}</p>
              </div>
              <div className="flex gap-2">
                 <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                 <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                 <div className="w-3 h-3 rounded-full bg-slate-200"></div>
              </div>
            </div>
            <textarea 
              value={activeNotebook.content}
              onChange={(e) => updateContent(e.target.value)}
              className="flex-1 p-8 text-slate-700 outline-none resize-none font-medium leading-relaxed bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px]"
              placeholder="Dars yozuvlarini shu yerga kiriting..."
            />
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-12 text-center">
            <div className="p-6 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200 mb-4 animate-pulse">
               <FileText size={64} className="opacity-20" />
            </div>
            <h3 className="text-lg font-bold text-slate-600 mb-2">Daftar tanlanmagan</h3>
            <p className="max-w-xs text-sm leading-relaxed">Mavjud daftarlardan birini tanlang yoki yangi fan uchun daftar oching.</p>
          </div>
        )}
      </div>

      {/* Subject Picker Modal */}
      {showSubjectPicker && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-[2.5rem] w-full max-w-lg p-8 shadow-2xl"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-display font-bold text-slate-800">Fan tanlang</h3>
              <button onClick={() => setShowSubjectPicker(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <X size={24} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-2 scrollbar-hide">
              {COMMON_SUBJECTS.map(sub => (
                <button 
                  key={sub}
                  onClick={() => createNotebook(sub)}
                  className="px-4 py-4 rounded-2xl border border-slate-200 text-left hover:border-school-blue hover:bg-school-blue/5 transition-all text-sm font-bold text-slate-700"
                >
                  {sub}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

function CalculatorView() {
  const [display, setDisplay] = useState('0');
  
  const handleNumber = (n: string) => {
    setDisplay(prev => prev === '0' ? n : prev + n);
  };
  
  const handleOp = (op: string) => {
    setDisplay(prev => prev + ' ' + op + ' ');
  };
  
  const calculate = () => {
    try {
      // Basic math evaluation safely
      const result = eval(display.replace(/[^-+*/.0-9]/g, ''));
      setDisplay(String(result));
    } catch {
      setDisplay('Xato');
    }
  };

  return (
    <div className="max-w-xs mx-auto bg-slate-900 p-6 rounded-[2rem] shadow-2xl border-4 border-slate-800">
      <div className="bg-slate-800 p-4 rounded-xl mb-6 text-right overflow-hidden">
        <p className="text-3xl font-mono text-emerald-400 truncate">{display}</p>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {['7','8','9','/','4','5','6','*','1','2','3','-','0','.','=','+'].map(btn => (
          <button 
            key={btn}
            onClick={() => btn === '=' ? calculate() : ['/','*','-','+'].includes(btn) ? handleOp(btn) : handleNumber(btn)}
            className={`h-12 rounded-xl font-bold flex items-center justify-center text-lg transition-all ${btn === '=' ? 'bg-school-blue text-white' : ['/','*','-','+'].includes(btn) ? 'bg-slate-700 text-emerald-400' : 'bg-slate-800 text-white hover:bg-slate-700'}`}
          >
            {btn}
          </button>
        ))}
        <button onClick={() => setDisplay('0')} className="col-span-4 mt-2 h-12 bg-rose-500/20 text-rose-500 rounded-xl font-bold hover:bg-rose-500/30">C</button>
      </div>
    </div>
  );
}

function NotesView() {
  const [notes, setNotes] = useState<{id: number, text: string, date: string}[]>(() => {
    const saved = localStorage.getItem('school_notes');
    return saved ? JSON.parse(saved) : [];
  });
  const [newNote, setNewNote] = useState('');

  const addNote = () => {
    if (!newNote.trim()) return;
    const note = { id: Date.now(), text: newNote, date: new Date().toLocaleDateString() };
    const updated = [note, ...notes];
    setNotes(updated);
    localStorage.setItem('school_notes', JSON.stringify(updated));
    setNewNote('');
  };

  const deleteNote = (id: number) => {
    const updated = notes.filter(n => n.id !== id);
    setNotes(updated);
    localStorage.setItem('school_notes', JSON.stringify(updated));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex gap-3">
          <input 
            type="text" 
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Yangi eslatma..."
            className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-school-blue/20"
            onKeyPress={(e) => e.key === 'Enter' && addNote()}
          />
          <button onClick={addNote} className="bg-school-blue text-white p-2 rounded-xl"><Plus size={24} /></button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {notes.map(note => (
          <motion.div 
            key={note.id} 
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-amber-50 p-6 rounded-2xl border border-amber-100 shadow-sm relative group"
          >
            <button 
              onClick={() => deleteNote(note.id)}
              className="absolute top-2 right-2 p-1 text-amber-300 hover:text-amber-600 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 size={16} />
            </button>
            <p className="text-slate-700 font-medium mb-4">{note.text}</p>
            <p className="text-[10px] text-amber-500 font-bold uppercase tracking-widest">{note.date}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TextbooksView({ user }: { user: User }) {
   const studentGrade = user.grade?.split('-')[0] || '11';
   const filteredTextbooks = MOCK_TEXTBOOKS.filter(b => b.grade === studentGrade);

   return (
      <div className="space-y-8">
         <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm transition-all hover:border-school-blue/30">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-school-blue/10 text-school-blue rounded-2xl">
                <BookOpen size={24} />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-slate-800">Darsliklar kutubxonasi</h3>
                <p className="text-sm text-slate-500">{user.grade} sinf o'quvchilari uchun tavsiya etilgan darsliklar.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
               {filteredTextbooks.map(book => (
                  <motion.div 
                     key={book.id}
                     whileHover={{ y: -5 }}
                     className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden flex flex-col group transition-all hover:shadow-xl hover:shadow-slate-200"
                  >
                     <div className="aspect-[3/4] relative overflow-hidden bg-slate-200">
                        <img 
                           src={book.cover} 
                           alt={book.title}
                           className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                           <button className="w-full bg-white text-slate-900 py-2 rounded-xl text-xs font-bold shadow-lg flex items-center justify-center gap-2">
                              <Maximize2 size={14} /> Ko'rish
                           </button>
                        </div>
                     </div>
                     <div className="p-4 flex-1">
                        <span className="text-[10px] font-bold text-school-blue uppercase tracking-widest">{book.subject}</span>
                        <h4 className="font-bold text-slate-800 mb-1 line-clamp-1">{book.title}</h4>
                        <p className="text-xs text-slate-500">{book.author}</p>
                     </div>
                     <div className="px-4 pb-4">
                        <button className="w-full py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors flex items-center justify-center gap-2">
                           <Plus size={14} /> PDF Yuklash
                        </button>
                     </div>
                  </motion.div>
               ))}
            </div>
         </div>
         
         <div className="bg-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10 max-w-lg">
               <h3 className="text-2xl font-display font-bold mb-3">Qidirayotgan darsligingizni topmadingizmi?</h3>
               <p className="text-indigo-100/80 mb-6 text-sm">Maktab kutubxonasiga murojaat qiling yoki elektron kutubxona bazamizni qidirib ko'ring.</p>
               <button className="px-6 py-3 bg-white text-indigo-900 rounded-xl font-bold hover:bg-indigo-50 transition-all flex items-center gap-2">
                  <Search size={18} /> Kutubxonadan qidirish
               </button>
            </div>
            <div className="absolute top-1/2 -right-20 -translate-y-1/2 opacity-10">
               <BookOpen size={240} />
            </div>
         </div>
      </div>
   );
}

function ProfileView({ user, gradeTeachers }: { user: User, gradeTeachers: Record<string, string> }) {
  const initials = user.name.split(' ').map(n => n[0]).join('');
  const classTeacher = user.grade ? gradeTeachers[user.grade] || 'Belgilanmagan' : 'N/A';

  return (
    <div className="max-w-3xl space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 flex flex-col md:flex-row items-center gap-10">
        <div className="relative group">
          <div className="w-32 h-32 rounded-3xl bg-[#1e3a8a] flex items-center justify-center text-white text-4xl font-display font-bold">
            {initials}
          </div>
          <button className="absolute -bottom-2 -right-2 p-2 bg-[#fbbf24] text-slate-900 rounded-xl shadow-lg border-4 border-white hover:scale-105 transition-transform">
            <Settings size={18} />
          </button>
        </div>
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-2xl font-display font-bold text-slate-800">{user.name}</h3>
          <p className="text-slate-500 font-medium">
            {user.role === 'student' ? user.grade + ' o\'quvchisi' : 
             user.role === 'director' ? 'Maktab direktori' :
             user.role === 'deputy_director' ? 'Direktor o\'rinbosari' : 'O\'qituvchi'}
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-4">
            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium">Foydalanuvchi ID: {user.id}</span>
            <span className="px-3 py-1 bg-green-50 text-green-600 rounded-lg text-xs font-medium italic">Status: Faol</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h4 className="text-sm font-bold text-slate-800 mb-6 uppercase tracking-wider flex items-center gap-2">
            <BookOpen size={16} className="text-[#1e3a8a]" />
            O'qish ma'lumotlari
          </h4>
          <div className="space-y-4">
            <ProfileInfoItem label="Maktab" value={SCHOOL_NAME} />
            {user.role === 'student' && <ProfileInfoItem label="Sinf rahbari" value={classTeacher} />}
            <ProfileInfoItem 
              label="Vazifa" 
              value={
                user.role === 'director' ? 'Maktab direktori' : 
                user.role === 'deputy_director' ? 'Direktor o\'rinbosari' :
                user.role === 'teacher' ? 'O\'qituvchi' : 'O\'quvchi'
              } 
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h4 className="text-sm font-bold text-slate-800 mb-6 uppercase tracking-wider flex items-center gap-2">
            <Settings size={16} className="text-[#1e3a8a]" />
            Xavfsizlik
          </h4>
          <div className="space-y-4">
            <ProfileInfoItem label="Email" value="bilol***@mail.com" />
            <ProfileInfoItem label="Telefon" value="+998 90 *** ** 85" />
            <button className="w-full mt-2 py-2 border border-slate-200 rounded-xl text-xs font-bold text-[#1e3a8a] hover:bg-slate-50 transition-all">
              Parolni o'zgartirish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface TeacherJournalViewProps {
  grade: string;
  user: User;
  students: User[];
  lessonTopics: LessonTopic[];
  setLessonTopics: React.Dispatch<React.SetStateAction<LessonTopic[]>>;
  mockResults: TeacherMockResult[];
  setMockResults: React.Dispatch<React.SetStateAction<TeacherMockResult[]>>;
  attendance: AttendanceRecord[];
  setAttendance: React.Dispatch<React.SetStateAction<AttendanceRecord[]>>;
}

function TeacherJournalView({ grade, user, students, lessonTopics, setLessonTopics, mockResults, setMockResults, attendance, setAttendance }: TeacherJournalViewProps) {
  const [subTab, setSubTab] = useState<'topics' | 'mocks' | 'students' | 'attendance'>('topics');
  const [newTopic, setNewTopic] = useState('');
  const [selectedSubject, setSelectedSubject] = useState(COMMON_SUBJECTS[0]);
  const [topicDate, setTopicDate] = useState(new Date().toISOString().split('T')[0]);

  const handleAddTopic = (e: React.FormEvent) => {
    e.preventDefault();
    const topic: LessonTopic = {
      id: Math.random().toString(36).substr(2, 9),
      grade,
      subject: selectedSubject,
      topic: newTopic,
      date: topicDate,
      teacherId: user.id
    };
    setLessonTopics(prev => [topic, ...prev]);
    setNewTopic('');
  };
  
  const [selectedStudent, setSelectedStudent] = useState('');
  const [mockScore, setMockScore] = useState('');
  const [mockSubject, setMockSubject] = useState(COMMON_SUBJECTS[0]);
  const [testType, setTestType] = useState<'Mock' | 'Test'>('Mock');
  const [examCategory, setExamCategory] = useState<'IELTS' | 'SAT' | 'DTM' | 'Other' | ''>('');
  const [mockDate, setMockDate] = useState(new Date().toISOString().split('T')[0]);

  // Specific scores
  const [scores, setScores] = useState({
    ieltsL: '', ieltsR: '', ieltsW: '', ieltsS: '',
    satMath: '', satEnglish: '',
    dtmTotal: ''
  });

  const gradeStudents = students.filter(s => s.grade === grade);

  const calculateOverall = () => {
    if (examCategory === 'IELTS') {
      const vals = [parseFloat(scores.ieltsL), parseFloat(scores.ieltsR), parseFloat(scores.ieltsW), parseFloat(scores.ieltsS)].filter(v => !isNaN(v));
      if (vals.length === 4) {
        const avg = vals.reduce((a, b) => a + b, 0) / 4;
        return (Math.round(avg * 2) / 2).toFixed(1);
      }
    } else if (examCategory === 'SAT') {
      const total = (parseInt(scores.satMath) || 0) + (parseInt(scores.satEnglish) || 0);
      return total ? total.toString() : '';
    } else if (examCategory === 'DTM') {
      return scores.dtmTotal;
    }
    return mockScore;
  };

  const handleAddMockResult = (e: React.FormEvent) => {
    e.preventDefault();
    const student = gradeStudents.find(s => s.id === selectedStudent);
    if (!student) return;

    const finalScore = calculateOverall();
    let detailStr = '';
    if (examCategory === 'IELTS') detailStr = ` (L:${scores.ieltsL}, R:${scores.ieltsR}, W:${scores.ieltsW}, S:${scores.ieltsS})`;
    if (examCategory === 'SAT') detailStr = ` (M:${scores.satMath}, E:${scores.satEnglish})`;

    const result: TeacherMockResult = {
      id: Math.random().toString(36).substr(2, 9),
      studentId: student.id,
      studentName: student.name,
      grade,
      subject: examCategory === 'Other' ? `${mockSubject} (${testType})` : examCategory,
      score: `${finalScore}${detailStr}`,
      date: mockDate
    };
    setMockResults(prev => [result, ...prev]);
    setMockScore('');
    setScores({ ieltsL: '', ieltsR: '', ieltsW: '', ieltsS: '', satMath: '', satEnglish: '', dtmTotal: '' });
    setExamCategory('');
  };

  const removeTopic = (id: string) => setLessonTopics(prev => prev.filter(t => t.id !== id));
  const removeMockResult = (id: string) => setMockResults(prev => prev.filter(r => r.id !== id));

  return (
    <div className="space-y-6">
      <div className="flex bg-white p-1 rounded-2xl border border-slate-200 w-fit mb-4">
        <button 
          onClick={() => setSubTab('topics')}
          className={`px-6 py-2 rounded-xl font-bold text-xs transition-all ${subTab === 'topics' ? 'bg-school-blue text-white shadow-md' : 'text-slate-500'}`}
        >
          Dars mavzulari
        </button>
        <button 
          onClick={() => setSubTab('mocks')}
          className={`px-6 py-2 rounded-xl font-bold text-xs transition-all ${subTab === 'mocks' ? 'bg-school-blue text-white shadow-md' : 'text-slate-500'}`}
        >
          Mock natijalari
        </button>
        <button 
          onClick={() => setSubTab('students')}
          className={`px-6 py-2 rounded-xl font-bold text-xs transition-all ${subTab === 'students' ? 'bg-school-blue text-white shadow-md' : 'text-slate-500'}`}
        >
          O'quvchilar statistikasi
        </button>
        <button 
          onClick={() => setSubTab('attendance')}
          className={`px-6 py-2 rounded-xl font-bold text-xs transition-all ${subTab === 'attendance' ? 'bg-school-blue text-white shadow-md' : 'text-slate-500'}`}
        >
          Davomat
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
           key={subTab}
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           exit={{ opacity: 0, y: -10 }}
        >
          {subTab === 'topics' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm sticky top-24">
                  <h4 className="font-display font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <BookOpen size={18} className="text-school-blue" />
                    Mavzu kiritish ({grade})
                  </h4>
                  <form onSubmit={handleAddTopic} className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Fan</label>
                      <select 
                        value={selectedSubject}
                        onChange={(e) => setSelectedSubject(e.target.value)}
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-school-blue/20"
                      >
                        {COMMON_SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Mavzu nomi</label>
                      <textarea 
                        value={newTopic}
                        onChange={(e) => setNewTopic(e.target.value)}
                        placeholder="Bugungi dars mavzusi..."
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-school-blue/20 min-h-[100px]"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Sana</label>
                      <input 
                        type="date"
                        value={topicDate}
                        onChange={(e) => setTopicDate(e.target.value)}
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-school-blue/20"
                        required
                      />
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-school-blue text-white py-3 rounded-xl font-bold hover:bg-blue-900 transition-all"
                    >
                      Saqlash
                    </button>
                  </form>
                </div>
              </div>
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                    <h4 className="font-display font-bold text-slate-800">Kiritilgan mavzular xronologiyasi</h4>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {lessonTopics.filter(t => t.grade === grade).length > 0 ? (
                      lessonTopics.filter(t => t.grade === grade).map(t => (
                        <div key={t.id} className="p-6 hover:bg-slate-50 transition-colors flex justify-between items-start">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                               <span className="text-[10px] font-bold px-2 py-0.5 bg-blue-100 text-blue-700 rounded uppercase">{t.subject}</span>
                               <span className="text-[10px] text-slate-400 font-mono italic">{t.date}</span>
                            </div>
                            <p className="text-sm text-slate-800 font-semibold">{t.topic}</p>
                          </div>
                          <button 
                            onClick={() => removeTopic(t.id)}
                            className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))
                    ) : (
                      <div className="p-10 text-center text-slate-400 italic text-sm">Hozircha mavzular kiritilmagan</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {subTab === 'mocks' && (
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm sticky top-24">
                    <h4 className="font-display font-bold text-slate-800 mb-6 flex items-center gap-2">
                      <Trophy size={18} className="text-amber-500" />
                      Mock natija kiritish
                    </h4>
                    <form onSubmit={handleAddMockResult} className="space-y-4">
                      <div>
                        <label className="text-xs font-bold text-slate-500 uppercase block mb-1">O'quvchi</label>
                        <select 
                          value={selectedStudent}
                          onChange={(e) => setSelectedStudent(e.target.value)}
                          className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-school-blue/20"
                          required
                        >
                          <option value="">- Tanlang -</option>
                          {gradeStudents.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                      </div>

                      {!examCategory ? (
                        <div className="p-4 bg-slate-50 rounded-xl space-y-3">
                          <p className="text-xs font-bold text-slate-600">Qaysi imtihon natijasini kiritmoqchisiz?</p>
                          <div className="grid grid-cols-2 gap-2">
                            {['IELTS', 'SAT', 'DTM', 'Other'].map(cat => (
                              <button
                                key={cat}
                                type="button"
                                onClick={() => setExamCategory(cat as any)}
                                className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold hover:border-school-blue hover:text-school-blue transition-all"
                              >
                                {cat}
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4 animate-in fade-in slide-in-from-top-1 duration-300">
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-bold text-school-blue uppercase">{examCategory} natijalari</span>
                            <button type="button" onClick={() => setExamCategory('')} className="text-[10px] text-slate-400 hover:text-slate-600 underline">O'zgartirish</button>
                          </div>

                          {examCategory === 'IELTS' && (
                            <div className="grid grid-cols-2 gap-3">
                              {(['ieltsL', 'ieltsR', 'ieltsW', 'ieltsS'] as const).map(key => (
                                <div key={key}>
                                  <label className="text-[10px] font-bold text-slate-400 uppercase">{key.replace('ielts', '')}</label>
                                  <input 
                                    type="number" step="0.5" min="0" max="9"
                                    value={scores[key]}
                                    onChange={(e) => setScores({...scores, [key]: e.target.value})}
                                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-school-blue/20"
                                    placeholder="0-9"
                                    required
                                  />
                                </div>
                              ))}
                              <div className="col-span-2 p-2 bg-blue-50 rounded-lg flex justify-between items-center">
                                <span className="text-xs font-bold text-blue-800">Overall Score:</span>
                                <span className="text-sm font-black text-school-blue">{calculateOverall() || '-'}</span>
                              </div>
                            </div>
                          )}

                          {examCategory === 'SAT' && (
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase">Math</label>
                                <input 
                                  type="number" max="800"
                                  value={scores.satMath}
                                  onChange={(e) => setScores({...scores, satMath: e.target.value})}
                                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg outline-none"
                                  placeholder="max 800"
                                  required
                                />
                              </div>
                              <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase">English</label>
                                <input 
                                  type="number" max="800"
                                  value={scores.satEnglish}
                                  onChange={(e) => setScores({...scores, satEnglish: e.target.value})}
                                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg outline-none"
                                  placeholder="max 800"
                                  required
                                />
                              </div>
                              <div className="col-span-2 p-2 bg-blue-50 rounded-lg flex justify-between items-center">
                                <span className="text-xs font-bold text-blue-800">Total Score:</span>
                                <span className="text-sm font-black text-school-blue">{calculateOverall() || '-'}</span>
                              </div>
                            </div>
                          )}

                          {examCategory === 'DTM' && (
                            <div>
                              <label className="text-[10px] font-bold text-slate-400 uppercase">Jami ball (max 189)</label>
                              <input 
                                type="number" step="0.1" max="189"
                                value={scores.dtmTotal}
                                onChange={(e) => setScores({...scores, dtmTotal: e.target.value})}
                                className="w-full px-3 py-1.5 border border-slate-200 rounded-lg outline-none"
                                placeholder="0 - 189.0"
                                required
                              />
                            </div>
                          )}

                          {examCategory === 'Other' && (
                            <>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Fan</label>
                                  <select 
                                    value={mockSubject}
                                    onChange={(e) => setMockSubject(e.target.value)}
                                    className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-school-blue/20"
                                  >
                                    {COMMON_SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                                  </select>
                                </div>
                                <div>
                                  <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Natija</label>
                                  <input 
                                    type="text"
                                    value={mockScore}
                                    onChange={(e) => setMockScore(e.target.value)}
                                    className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none"
                                    required
                                  />
                                </div>
                              </div>
                              <div>
                                <label className="text-xs font-bold text-slate-500 uppercase block mb-2">Imtihon turi</label>
                                <div className="flex gap-4">
                                  <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="radio" checked={testType === 'Mock'} onChange={() => setTestType('Mock')} className="text-school-blue" />
                                    <span className="text-xs font-bold text-slate-600">Mock Exam</span>
                                  </label>
                                  <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="radio" checked={testType === 'Test'} onChange={() => setTestType('Test')} className="text-school-blue" />
                                    <span className="text-xs font-bold text-slate-600">Oddiy Test</span>
                                  </label>
                                </div>
                              </div>
                            </>
                          )}

                          <div>
                            <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Sana</label>
                            <input 
                              type="date"
                              value={mockDate}
                              onChange={(e) => setMockDate(e.target.value)}
                              className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-school-blue/20"
                              required
                            />
                          </div>
                          <button 
                            type="submit"
                            className="w-full bg-amber-500 text-white py-3 rounded-xl font-bold hover:bg-amber-600 transition-all font-display"
                          >
                            Natijani saqlash
                          </button>
                        </div>
                      )}
                    </form>
                  </div>
                </div>
                <div className="lg:col-span-2">
                   <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                      <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <h4 className="font-display font-bold text-slate-800">Yaqindagi Mock natijalari</h4>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left">
                          <thead>
                            <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                               <th className="px-6 py-4">O'quvchi</th>
                               <th className="px-6 py-4">Fan</th>
                               <th className="px-6 py-4 text-center">Natija</th>
                               <th className="px-6 py-4">Sana</th>
                               <th className="px-6 py-4 text-center">Harakat</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50">
                             {mockResults.filter(r => r.grade === grade).length > 0 ? (
                               mockResults.filter(r => r.grade === grade).map(r => (
                                 <tr key={r.id} className="hover:bg-slate-50/50 transition-colors">
                                   <td className="px-6 py-4 font-bold text-slate-800 text-sm">{r.studentName}</td>
                                   <td className="px-6 py-4">
                                      <span className="text-xs font-semibold px-2 py-0.5 bg-slate-100 text-slate-600 rounded">{r.subject}</span>
                                   </td>
                                   <td className="px-6 py-4 text-center">
                                      <span className="text-sm font-bold text-school-blue bg-blue-50 px-2 py-1 rounded-lg border border-blue-100">{r.score}</span>
                                   </td>
                                   <td className="px-6 py-4 text-[10px] text-slate-400 font-mono">{r.date}</td>
                                   <td className="px-6 py-4 text-center">
                                      <button 
                                        onClick={() => removeMockResult(r.id)}
                                        className="p-1.5 text-slate-300 hover:text-red-500 transition-colors"
                                      >
                                        <Trash2 size={14} />
                                      </button>
                                   </td>
                                 </tr>
                               ))
                             ) : (
                               <tr>
                                  <td colSpan={5} className="p-10 text-center text-slate-300 italic text-sm">Hozircha natijalar yo'q</td>
                               </tr>
                             )}
                          </tbody>
                        </table>
                      </div>
                      <div className="p-4 bg-slate-50/50 border-t border-slate-100">
                         <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-slate-400 uppercase">So'nggi testda qatnashganlar:</span>
                            <div className="flex items-center gap-2">
                               <div className="w-32 bg-slate-200 h-2 rounded-full overflow-hidden">
                                  <div 
                                    className="bg-school-blue h-full transition-all duration-500" 
                                    style={{ width: `${(mockResults.filter(r => r.grade === grade).length / (gradeStudents.length || 1) * 100)}%` }} 
                                  />
                               </div>
                               <span className="text-xs font-bold text-school-blue">
                                  {mockResults.filter(r => r.grade === grade).length} / {gradeStudents.length}
                               </span>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          )}

          {subTab === 'students' && (
             <div className="space-y-6">
               <AIRoadmapSection studentName={grade + " sinf o'quvchisi"} />
               <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-8 border-b border-slate-100 flex justify-between items-end bg-slate-50/50">
                   <div>
                      <h4 className="font-display font-bold text-2xl text-slate-800">{grade} sinf o'quvchilari statistikasi</h4>
                      <p className="text-slate-500 text-sm mt-1">O'quvchilar akademik ko'rsatkichlari va faollik tahlili</p>
                   </div>
                   <div className="flex gap-4">
                      <div className="text-center">
                         <p className="text-[10px] font-bold text-slate-400 uppercase">O'rtacha GPA</p>
                         <p className="text-lg font-bold text-school-blue">4.2</p>
                      </div>
                      <div className="text-center">
                         <p className="text-[10px] font-bold text-slate-400 uppercase">Jami o'quvchi</p>
                         <p className="text-lg font-bold text-slate-800">{gradeStudents.length}</p>
                      </div>
                   </div>
                </div>
                <div className="overflow-x-auto">
                   <table className="w-full text-left">
                      <thead>
                         <tr className="bg-slate-50/50 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                            <th className="px-8 py-5">O'quvchi</th>
                            <th className="px-8 py-5">GPA</th>
                            <th className="px-8 py-5">IELTS/SAT</th>
                            <th className="px-8 py-5">Davomat</th>
                            <th className="px-8 py-5">Oxirgi mock</th>
                         </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                         {gradeStudents.map(s => {
                           const lastMock = mockResults.filter(r => r.studentId === s.id).sort((a, b) => b.date.localeCompare(a.date))[0];
                           return (
                             <tr key={s.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-8 py-4">
                                   <p className="text-sm font-bold text-slate-800">{s.name}</p>
                                   <p className="text-[10px] text-slate-400">ID: {s.id}</p>
                                </td>
                                <td className="px-8 py-4 font-bold text-school-blue">{s.stats?.avgGrade?.toFixed(1) || '4.0'}</td>
                                <td className="px-8 py-4">
                                   <div className="flex items-center gap-2">
                                      <span className="text-[10px] font-bold px-2 py-0.5 bg-red-50 text-red-600 rounded">IELTS: {s.stats?.ielts || '-'}</span>
                                      <span className="text-[10px] font-bold px-2 py-0.5 bg-blue-50 text-blue-600 rounded">SAT: {s.stats?.sat || '-'}</span>
                                   </div>
                                </td>
                                <td className="px-8 py-4">
                                   <div className="flex items-center gap-3">
                                      <div className="flex-1 max-w-[80px] bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                         <div className="bg-green-500 h-full" style={{ width: `${s.stats?.attendanceRate || 0}%` }} />
                                      </div>
                                      <span className="text-xs font-bold text-slate-500">{s.stats?.attendanceRate || 0}%</span>
                                   </div>
                                </td>
                                <td className="px-8 py-4">
                                   {lastMock ? (
                                      <div className="flex flex-col">
                                         <span className="text-xs font-bold text-slate-700">{lastMock.score} ({lastMock.subject})</span>
                                         <span className="text-[9px] text-slate-400 font-mono">{lastMock.date}</span>
                                      </div>
                                   ) : (
                                      <span className="text-[10px] text-slate-300 italic">Kiritilmagan</span>
                                   )}
                                </td>
                             </tr>
                           )
                         })}
                      </tbody>
                   </table>
                </div>
             </div>
            </div>
          )}

          {subTab === 'attendance' && (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
               <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                  <div>
                     <h4 className="font-display font-bold text-2xl text-slate-800">Davomatni belgilash</h4>
                     <p className="text-slate-500 text-sm mt-1">{grade} sinf o'quvchilari uchun bugungi davomat</p>
                  </div>
                  <div className="text-right">
                     <p className="text-xs font-bold text-slate-400 uppercase">Sana</p>
                     <p className="text-sm font-bold text-school-blue font-mono">{new Date().toISOString().split('T')[0]}</p>
                  </div>
               </div>
               <div className="overflow-x-auto">
                  <table className="w-full text-left">
                     <thead>
                        <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                           <th className="px-8 py-5">O'quvchi</th>
                           <th className="px-8 py-5 text-center">Ishtirok</th>
                           <th className="px-8 py-5 text-center">Sababli</th>
                           <th className="px-8 py-5 text-center">Yo'q</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-50">
                        {gradeStudents.map(s => {
                           const d = new Date().toISOString().split('T')[0];
                           const record = attendance.find(a => a.studentId === s.id && a.date === d);
                           
                           const setStatus = (status: 'present' | 'absent' | 'late') => {
                              const others = attendance.filter(a => !(a.studentId === s.id && a.date === d));
                              setAttendance([...others, { studentId: s.id, date: d, status }]);
                           };

                           return (
                              <tr key={s.id} className="hover:bg-slate-50/50 transition-colors">
                                 <td className="px-8 py-4 font-bold text-slate-800">{s.name}</td>
                                 <td className="px-8 py-4 text-center">
                                    <button 
                                      onClick={() => setStatus('present')}
                                      className={`w-8 h-8 rounded-full border-2 transition-all ${record?.status === 'present' ? 'bg-green-500 border-green-500 text-white' : 'border-slate-100 hover:border-green-200'}`}
                                    >
                                       <Check size={16} className="mx-auto" />
                                    </button>
                                 </td>
                                 <td className="px-8 py-4 text-center">
                                    <button 
                                      onClick={() => setStatus('late')}
                                      className={`w-8 h-8 rounded-full border-2 transition-all ${record?.status === 'late' ? 'bg-amber-500 border-amber-500 text-white' : 'border-slate-100 hover:border-amber-200'}`}
                                    >
                                       <Clock size={16} className="mx-auto" />
                                    </button>
                                 </td>
                                 <td className="px-8 py-4 text-center">
                                    <button 
                                      onClick={() => setStatus('absent')}
                                      className={`w-8 h-8 rounded-full border-2 transition-all ${record?.status === 'absent' ? 'bg-red-500 border-red-500 text-white' : 'border-slate-100 hover:border-red-200'}`}
                                    >
                                       <X size={16} className="mx-auto" />
                                    </button>
                                 </td>
                              </tr>
                           )
                        })}
                     </tbody>
                  </table>
               </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ProfileInfoItem({ label, value }: { label: string, value: string }) {
  return (
    <div>
      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">{label}</p>
      <p className="text-sm font-semibold text-slate-800">{value}</p>
    </div>
  );
}

interface ManagementViewProps {
  grade: string;
  students: User[];
  setStudents: React.Dispatch<React.SetStateAction<User[]>>;
  schedules: ScheduleItem[];
  setSchedules: React.Dispatch<React.SetStateAction<ScheduleItem[]>>;
  attendance: AttendanceRecord[];
  exams: SchoolExam[];
  setExams: React.Dispatch<React.SetStateAction<SchoolExam[]>>;
  teachers: User[];
  setTeachers: React.Dispatch<React.SetStateAction<User[]>>;
  gradeTeachers: Record<string, string>;
  setGradeTeachers: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  subjectTeachers: Record<string, Record<string, string>>;
  setSubjectTeachers: React.Dispatch<React.SetStateAction<Record<string, Record<string, string>>>>;
  kioskConfig: { enabled: boolean; start: number; end: number };
  setKioskConfig: React.Dispatch<React.SetStateAction<{ enabled: boolean; start: number; end: number }>>;
  user: User;
}

function ManagementView({ grade, students, setStudents, schedules, setSchedules, attendance, exams, setExams, teachers, setTeachers, gradeTeachers, setGradeTeachers, subjectTeachers, setSubjectTeachers, kioskConfig, setKioskConfig, user }: ManagementViewProps) {
  const [mgmtTab, setMgmtTab] = useState<'users' | 'schedule' | 'stats' | 'exams' | 'settings' | 'textbooks'>('users');
  const [userMgmtSubTab, setUserMgmtSubTab] = useState<'students' | 'teachers'>('students');
  const [newUserName, setNewUserName] = useState('');
  const [newStudentId, setNewStudentId] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isPremiumTeacher, setIsPremiumTeacher] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(COMMON_SUBJECTS[0]);
  const [assignedTeacher, setAssignedTeacher] = useState(gradeTeachers[grade] || '');
  
  const [subjectToLink, setSubjectToLink] = useState(COMMON_SUBJECTS[0]);
  const [teacherToLink, setTeacherToLink] = useState('');
  
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  useEffect(() => {
    setAssignedTeacher(gradeTeachers[grade] || '');
  }, [grade, gradeTeachers]);

  const handleUpdateGradeTeacher = () => {
    setGradeTeachers(prev => ({ ...prev, [grade]: assignedTeacher }));
    showStatus('Sinf rahbari saqlandi');
  };

  const handleLinkSubjectTeacher = () => {
    if (!teacherToLink) return;
    setSubjectTeachers(prev => ({
      ...prev,
      [grade]: {
        ...(prev[grade] || {}),
        [subjectToLink]: teacherToLink
      }
    }));
    showStatus(`${subjectToLink} fani uchun o'qituvchi biriktirildi`);
    setTeacherToLink('');
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (userMgmtSubTab === 'students') {
      const newStudent: User = {
        id: Math.random().toString(36).substr(2, 9),
        studentIdNumber: newStudentId,
        name: newUserName,
        role: 'student',
        grade: grade,
        schoolName: SCHOOL_NAME
      };
      setStudents(prev => [...prev, newStudent]);
      showStatus('O\'quvchi qo\'shildi');
    } else {
      const newTeacher: User = {
        id: Math.random().toString(36).substr(2, 9),
        name: newUserName,
        role: 'teacher',
        subjects: [selectedSubject],
        isPremium: isPremiumTeacher
      };
      setTeachers(prev => [...prev, newTeacher]);
      showStatus('O\'qituvchi qo\'shildi');
    }
    setNewUserName('');
    setNewStudentId('');
    setNewPassword('');
    setIsPremiumTeacher(false);
  };

  const removeUser = (id: string, role: UserRole) => {
    if (role === 'student') {
      setStudents(prev => prev.filter(s => s.id !== id));
    } else {
      setTeachers(prev => prev.filter(t => t.id !== id));
    }
  };

  const showStatus = (msg: string) => {
    setSaveStatus(msg);
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const gradeStudents = students.filter(s => s.grade === grade);

  return (
    <div className="space-y-6">
      <div className="flex gap-4 mb-6">
        <button 
          onClick={() => setMgmtTab('users')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${mgmtTab === 'users' ? 'bg-school-blue text-white shadow-lg' : 'bg-white text-slate-600 border border-slate-200'}`}
        >
          <Users size={18} />
          <span>O'quvchilar</span>
        </button>
        <button 
          onClick={() => setMgmtTab('schedule')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${mgmtTab === 'schedule' ? 'bg-school-blue text-white shadow-lg' : 'bg-white text-slate-600 border border-slate-200'}`}
        >
          <Calendar size={18} />
          <span>Dars jadvali</span>
        </button>
        <button 
          onClick={() => setMgmtTab('stats')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${mgmtTab === 'stats' ? 'bg-school-blue text-white shadow-lg' : 'bg-white text-slate-600 border border-slate-200'}`}
        >
          <ArrowUpRight size={18} />
          <span>Statistika</span>
        </button>
        <button 
          onClick={() => setMgmtTab('exams')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${mgmtTab === 'exams' ? 'bg-school-blue text-white shadow-lg' : 'bg-white text-slate-600 border border-slate-200'}`}
        >
          <Trophy size={18} />
          <span>Imtihonlar</span>
        </button>
        <button 
          onClick={() => setMgmtTab('textbooks')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${mgmtTab === 'textbooks' ? 'bg-school-blue text-white shadow-lg' : 'bg-white text-slate-600 border border-slate-200'}`}
        >
          <BookOpen size={18} />
          <span>Darsliklar</span>
        </button>
        {(user.role === 'director' || user.role === 'deputy_director') && (
          <button 
            onClick={() => setMgmtTab('settings')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${mgmtTab === 'settings' ? 'bg-school-blue text-white shadow-lg' : 'bg-white text-slate-600 border border-slate-200'}`}
          >
            <Settings size={18} />
            <span>Sozlamalar</span>
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
           key={mgmtTab}
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           exit={{ opacity: 0, y: -10 }}
        >
          {mgmtTab === 'users' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm sticky top-24">
                  {(user.role === 'director' || user.role === 'deputy_director') && (
                    <div className="flex bg-slate-50 p-1 rounded-xl mb-6">
                      <button 
                        onClick={() => setUserMgmtSubTab('students')}
                        className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${userMgmtSubTab === 'students' ? 'bg-white text-school-blue shadow-sm' : 'text-slate-400'}`}
                      >
                        O'quvchilar
                      </button>
                      <button 
                        onClick={() => setUserMgmtSubTab('teachers')}
                        className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${userMgmtSubTab === 'teachers' ? 'bg-white text-school-blue shadow-sm' : 'text-slate-400'}`}
                      >
                        O'qituvchilar
                      </button>
                    </div>
                  )}
                  
                  <h4 className="font-display font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <Plus size={18} className="text-school-blue" />
                    {userMgmtSubTab === 'students' ? `O'quvchi qo'shish (${grade})` : 'O\'qituvchi qo\'shish'}
                  </h4>
                  {(userMgmtSubTab === 'students' || (user.role === 'director' || user.role === 'deputy_director')) ? (
                    <form onSubmit={handleAddUser} className="space-y-4">
                      <div>
                        <label className="text-xs font-bold text-slate-500 uppercase block mb-1">
                          {userMgmtSubTab === 'students' ? 'Ism Familiya' : 'O\'qituvchi F.I.SH.'}
                        </label>
                        <input 
                          type="text"
                          value={newUserName}
                          onChange={(e) => setNewUserName(e.target.value)}
                          placeholder="F.I.SH."
                          className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-school-blue/20"
                          required
                        />
                      </div>
                      {userMgmtSubTab === 'students' && (
                        <div>
                          <label className="text-xs font-bold text-slate-500 uppercase block mb-1">
                            O'quvchi ID raqami (Kirish paroli)
                          </label>
                          <div className="relative">
                            <input 
                              type="text"
                              value={newStudentId}
                              onChange={(e) => setNewStudentId(e.target.value)}
                              placeholder="Masalan: 2024-ST-001"
                              className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-school-blue/20"
                              required
                            />
                            <div className="mt-1 text-[9px] text-amber-600 font-medium italic">
                              * Ushbu ID mehmonlar uchun o'quvchi profiliga kirish paroli hisoblanadi.
                            </div>
                          </div>
                        </div>
                      )}
                    {userMgmtSubTab === 'teachers' && (
                      <>
                        <div>
                          <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Fanini belgilash</label>
                          <select 
                            value={selectedSubject}
                            onChange={(e) => setSelectedSubject(e.target.value)}
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-school-blue/20"
                          >
                            {COMMON_SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </div>
                        <div className="flex items-center gap-2 py-2">
                           <input 
                             type="checkbox" 
                             id="isPremiumTeacher" 
                             checked={isPremiumTeacher} 
                             onChange={(e) => setIsPremiumTeacher(e.target.checked)}
                             className="w-4 h-4 rounded text-school-blue"
                           />
                           <label htmlFor="isPremiumTeacher" className="text-xs font-bold text-slate-600">Premium status beraish (Boshqaruvga ruxsat)</label>
                        </div>
                      </>
                    )}
                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Parol o'rnatish</label>
                      <input 
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-school-blue/20"
                        required
                      />
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-school-blue text-white py-3 rounded-xl font-bold hover:bg-blue-900 transition-all flex items-center justify-center gap-2"
                    >
                      Tasdiqlash
                    </button>
                  </form>
                ) : (
                  <div className="p-10 bg-slate-50 rounded-2xl text-center border border-dashed border-slate-200">
                    <p className="text-sm text-slate-500 font-medium italic">Sizda o'qituvchilarni boshqarish huquqi mavjud emas.</p>
                  </div>
                )}
                </div>
              </div>

              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h4 className="font-display font-bold text-slate-800">
                      {userMgmtSubTab === 'students' ? `${grade} sinf o'quvchilari` : 'O\'qituvchilar ro\'yxati'}
                    </h4>
                    <span className="text-xs bg-school-blue/10 text-school-blue px-3 py-1 rounded-full font-bold">
                      {userMgmtSubTab === 'students' ? gradeStudents.length : teachers.length} ta
                    </span>
                  </div>
                  {(userMgmtSubTab === 'students' || (user.role === 'director' || user.role === 'deputy_director')) ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="bg-slate-50/80 border-b border-slate-100">
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">O'quvchi</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Akademik ko'rsatkich</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Kirish kodi</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Harakatlar</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(userMgmtSubTab === 'students' ? gradeStudents : teachers).map((u, idx) => (
                            <tr key={u.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500">
                                    {u.name.charAt(0)}
                                  </div>
                                  <span className="text-sm font-semibold text-slate-800">{u.name}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4">
                                {u.role === 'student' ? (
                                  <div className="flex items-center gap-4">
                                    <div className="flex flex-col gap-1 w-24">
                                      <div className="flex justify-between items-center text-[10px] font-bold">
                                        <span className="text-slate-400">GPA</span>
                                        <span className="text-school-blue">{u.stats?.avgGrade?.toFixed(1) || '0.0'}</span>
                                      </div>
                                      <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                                        <div className="bg-school-blue h-full" style={{ width: `${((u.stats?.avgGrade || 0) / 5) * 100}%` }} />
                                      </div>
                                    </div>
                                    <div className="flex gap-1">
                                      {u.stats?.ielts && <span className="text-[9px] px-1.5 py-0.5 bg-red-50 text-red-600 rounded font-bold">I: {u.stats.ielts}</span>}
                                      {u.stats?.sat && <span className="text-[9px] px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded font-bold">S: {u.stats.sat}</span>}
                                    </div>
                                  </div>
                                ) : (
                                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{u.role}</span>
                                )}
                              </td>
                              <td className="px-6 py-4 text-xs font-mono text-slate-400 italic">
                                {u.role === 'teacher' ? (u.subjects ? u.subjects.join(', ') : 'Fan kiritilmagan') : `Auto: ${idx + 100}`}
                              </td>
                              <td className="px-6 py-4">
                                <button 
                                  onClick={() => removeUser(u.id, u.role)}
                                  className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="p-10 text-center">
                       <p className="text-slate-400 text-sm italic">Ustozlar ro'yxatini ko'rish huquqi mavjud emas.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          {mgmtTab === 'schedule' && <ScheduleEditor grade={grade} schedules={schedules} setSchedules={setSchedules} />}
          
          {mgmtTab === 'stats' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm overflow-hidden relative">
                 <h4 className="font-display font-bold text-slate-800 mb-6 flex items-center gap-2">
                   <CheckCircle2 size={18} className="text-green-500" />
                   Davomat statistikasi: {grade}
                 </h4>
                 <div className="space-y-4">
                    {students.filter(s => s.grade === grade).map(s => {
                      const presentCount = attendance.filter(a => a.studentId === s.id && a.status === 'present').length;
                      const gpa = s.stats?.avgGrade || 0;
                      return (
                        <div key={s.id} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col gap-3">
                          <div className="flex justify-between items-center">
                             <span className="text-sm font-bold text-slate-800">{s.name}</span>
                             <span className="text-xs font-bold text-school-blue">{gpa.toFixed(1)} GPA</span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                              <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase">
                                 <span>Davomat</span>
                                 <span>{presentCount} kun</span>
                              </div>
                              <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                                 <div className="bg-green-500 h-full shadow-[0_0_5px_rgba(34,197,94,0.4)]" style={{ width: `${Math.min((presentCount / 30) * 100, 100)}%` }} />
                              </div>
                            </div>
                            
                            <div className="flex flex-col gap-1.5">
                              <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase">
                                 <span>Akademik</span>
                                 <span>{((gpa / 5) * 100).toFixed(0)}%</span>
                              </div>
                              <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                                 <div className="bg-school-blue h-full shadow-[0_0_5px_rgba(30,58,138,0.4)]" style={{ width: `${(gpa / 5) * 100}%` }} />
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                 </div>
              </div>

               <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                 <h4 className="font-display font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <Trophy size={18} className="text-amber-500" />
                    Bilim statistikasi: {grade}
                 </h4>
                 <div className="space-y-6">
                    {(() => {
                       const gradeStudents = students.filter(s => s.grade === grade);
                       const hasStudents = gradeStudents.length > 0;
                       const avgGPA = hasStudents 
                         ? (gradeStudents.reduce((acc, s) => acc + (s.stats?.avgGrade || 0), 0) / gradeStudents.length).toFixed(2)
                         : "0.00";
                       const ieltsCount = gradeStudents.filter(s => (s.stats?.ielts || 0) > 0).length;
                       const ieltsPercent = hasStudents ? Math.round((ieltsCount / gradeStudents.length) * 100) : 0;
                       const satCount = gradeStudents.filter(s => (s.stats?.sat || 0) > 0).length;
                       const satPercent = hasStudents ? Math.round((satCount / gradeStudents.length) * 100) : 0;

                       return (
                         <>
                           <div className="p-4 bg-blue-50 rounded-2xl flex items-center justify-between">
                              <span className="text-xs font-bold text-blue-700">O'rtacha GPA</span>
                              <span className="text-xl font-bold text-school-blue">{avgGPA}</span>
                           </div>
                           <div className="p-4 bg-amber-50 rounded-2xl flex items-center justify-between">
                              <span className="text-xs font-bold text-amber-700">IELTS topshirganlar</span>
                              <span className="text-xl font-bold text-amber-600">{ieltsPercent}%</span>
                           </div>
                           <div className="p-4 bg-green-50 rounded-2xl flex items-center justify-between">
                              <span className="text-xs font-bold text-green-700">Milliy sertifikat</span>
                              <span className="text-xl font-bold text-green-600">{satPercent}%</span>
                           </div>
                         </>
                       );
                    })()}
                 </div>
              </div>
            </div>
          )}

          {mgmtTab === 'exams' && (
            <ExamManager exams={exams} setExams={setExams} />
          )}

          {mgmtTab === 'textbooks' && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
               <div className="flex justify-between items-center mb-8">
                  <div>
                     <h3 className="text-2xl font-display font-bold text-slate-800">Darsliklar boshqaruvi</h3>
                     <p className="text-sm text-slate-500">Elektron darsliklar bazasini yangilash va boshqarish.</p>
                  </div>
                  <button className="bg-school-blue text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg">
                     <Plus size={18} /> Yangi darslik qo'shish
                  </button>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {MOCK_TEXTBOOKS.map(book => (
                     <div key={book.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex gap-4 items-center">
                        <img src={book.cover} className="w-16 h-20 object-cover rounded-lg shadow-sm" alt="" />
                        <div className="flex-1 min-w-0">
                           <h4 className="font-bold text-slate-800 text-sm truncate">{book.title}</h4>
                           <p className="text-[10px] text-slate-400 font-bold uppercase">{book.grade}-sinf • {book.subject}</p>
                           <div className="flex gap-2 mt-2">
                              <button className="p-1.5 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-school-blue transition-all">
                                 <Edit size={14} />
                              </button>
                              <button className="p-1.5 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-red-500 transition-all">
                                 <Trash2 size={14} />
                              </button>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
          )}

          {mgmtTab === 'settings' && (
            <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm max-w-2xl mx-auto">
               <h4 className="font-display font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <Settings size={20} className="text-school-blue" />
                  Tizim sozlamalari
               </h4>
               <div className="space-y-8">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                     <div>
                        <p className="font-bold text-slate-800">Kiosk Rejimi</p>
                        <p className="text-xs text-slate-500">Dars vaqtida ilovadan chiqishni cheklash</p>
                     </div>
                     <button 
                       onClick={() => setKioskConfig(prev => ({ ...prev, enabled: !prev.enabled }))}
                       className={`w-14 h-8 rounded-full relative transition-colors ${kioskConfig.enabled ? 'bg-green-500' : 'bg-slate-300'}`}
                     >
                        <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${kioskConfig.enabled ? 'left-7' : 'left-1'}`} />
                     </button>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                     <div>
                        <label className="text-xs font-bold text-slate-500 uppercase block mb-2">Boshlanish vaqti</label>
                        <input 
                          type="number"
                          value={kioskConfig.start}
                          onChange={(e) => setKioskConfig(prev => ({ ...prev, start: parseInt(e.target.value) }))}
                          className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-school-blue/20"
                          min="0" max="23"
                        />
                     </div>
                     <div>
                        <label className="text-xs font-bold text-slate-500 uppercase block mb-2">Tugash vaqti</label>
                        <input 
                          type="number"
                          value={kioskConfig.end}
                          onChange={(e) => setKioskConfig(prev => ({ ...prev, end: parseInt(e.target.value) }))}
                          className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-school-blue/20"
                          min="0" max="23"
                        />
                     </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl">
                     <p className="font-bold text-slate-800 mb-3">Sinf rahbarini biriktirish ({grade})</p>
                     <div className="flex gap-2">
                        <select 
                          value={assignedTeacher}
                          onChange={(e) => setAssignedTeacher(e.target.value)}
                          className="flex-1 px-4 py-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-school-blue/20 bg-white"
                        >
                          <option value="">- Tanlang -</option>
                          {teachers.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
                        </select>
                        <button 
                          onClick={handleUpdateGradeTeacher}
                          className="bg-school-blue text-white px-4 py-2 rounded-xl font-bold hover:bg-blue-900 transition-all"
                        >
                          Saqlash
                        </button>
                     </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl">
                     <p className="font-bold text-slate-800 mb-3">Fan o'qituvchilarini biriktirish ({grade})</p>
                     <div className="space-y-4">
                        <div className="flex gap-2">
                           <select 
                             value={subjectToLink}
                             onChange={(e) => setSubjectToLink(e.target.value)}
                             className="flex-1 px-4 py-2 border border-slate-200 rounded-xl outline-none bg-white text-sm"
                           >
                             {COMMON_SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                           </select>
                           <select 
                             value={teacherToLink}
                             onChange={(e) => setTeacherToLink(e.target.value)}
                             className="flex-1 px-4 py-2 border border-slate-200 rounded-xl outline-none bg-white text-sm"
                           >
                             <option value="">- Ustozni tanlang -</option>
                             {teachers.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
                           </select>
                           <button 
                             onClick={handleLinkSubjectTeacher}
                             className="bg-school-blue text-white p-2 rounded-xl"
                           >
                             <Plus size={20} />
                           </button>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                           {Object.entries(subjectTeachers[grade] || {}).map(([sub, teacher]) => (
                             <div key={sub} className="flex justify-between items-center p-2 bg-white rounded-lg border border-slate-200">
                                <div className="flex flex-col">
                                   <span className="text-[10px] font-bold text-slate-400 uppercase">{sub}</span>
                                   <span className="text-xs font-bold text-slate-800">{teacher}</span>
                                </div>
                                <button 
                                  onClick={() => {
                                    const newMap = { ...subjectTeachers[grade] };
                                    delete newMap[sub];
                                    setSubjectTeachers({ ...subjectTeachers, [grade]: newMap });
                                  }}
                                  className="text-red-400 hover:text-red-600"
                                >
                                   <Trash2 size={14} />
                                </button>
                             </div>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {saveStatus && (
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          className="fixed bottom-10 right-10 bg-green-600 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 z-[100]"
        >
          <CheckCircle2 size={20} />
          <span className="font-bold">{saveStatus}</span>
        </motion.div>
      )}
    </div>
  );
}

function ExamManager({ exams, setExams }: { exams: SchoolExam[], setExams: React.Dispatch<React.SetStateAction<SchoolExam[]>> }) {
  const [subject, setSubject] = useState('');
  const [type, setType] = useState<SchoolExam['type']>('National');
  const [date, setDate] = useState('');
  const [isMock, setIsMock] = useState(false);

  const addExam = (e: React.FormEvent) => {
    e.preventDefault();
    const newExam: SchoolExam = {
      id: Math.random().toString(36).substr(2, 9),
      subject,
      type: isMock ? 'Mock' : type,
      date,
      isMock
    };
    setExams(prev => [...prev, newExam]);
    setSubject('');
    setDate('');
    setIsMock(false);
  };

  const removeExam = (id: string) => {
    setExams(prev => prev.filter(e => e.id !== id));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm sticky top-24">
          <h4 className="font-display font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Plus size={18} className="text-school-blue" />
            Imtihon qo'shish
          </h4>
          <form onSubmit={addExam} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Fan nomi / Imtihon nomi</label>
              <input 
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Masalan: IELTS Mock"
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-school-blue/20"
                required
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Tur</label>
              <select 
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-school-blue/20"
              >
                <option value="National">Milliy sertifikat</option>
                <option value="IELTS">IELTS</option>
                <option value="SAT">SAT</option>
                <option value="Mock">Mock (Barcha)</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Sana</label>
              <input 
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-school-blue/20"
                required
              />
            </div>
            <div className="flex items-center gap-2">
              <input 
                type="checkbox"
                id="isMock"
                checked={isMock}
                onChange={(e) => setIsMock(e.target.checked)}
                className="w-4 h-4 text-school-blue rounded"
              />
              <label htmlFor="isMock" className="text-sm font-medium text-slate-700">Mock imtihoni</label>
            </div>
            <button 
              type="submit"
              className="w-full bg-school-blue text-white py-3 rounded-xl font-bold hover:bg-blue-900 transition-all flex items-center justify-center gap-2"
            >
              Qo'shish
            </button>
          </form>
        </div>
      </div>

      <div className="lg:col-span-2">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h4 className="font-display font-bold text-slate-800">E'lon qilingan imtihonlar</h4>
            <span className="text-xs bg-school-blue/10 text-school-blue px-3 py-1 rounded-full font-bold">{exams.length} ta</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-100">
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Nomi</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Tur</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Sana</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Harakatlar</th>
                </tr>
              </thead>
              <tbody>
                {exams.map((exam) => (
                  <tr key={exam.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-800">{exam.subject}</span>
                        {exam.isMock && <span className="text-[8px] bg-amber-100 text-amber-700 px-1 rounded font-bold uppercase tracking-tighter">Mock</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-bold px-2 py-1 rounded-md ${
                        exam.type === 'IELTS' ? 'bg-red-50 text-red-600' : 
                        exam.type === 'SAT' ? 'bg-blue-50 text-blue-600' :
                        exam.type === 'National' ? 'bg-green-50 text-green-600' :
                        'bg-slate-50 text-slate-600'
                      }`}>
                        {exam.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-mono text-slate-500">{exam.date}</td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => removeExam(exam.id)}
                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScheduleEditor({ grade, schedules, setSchedules }: { grade: string, schedules: ScheduleItem[], setSchedules: React.Dispatch<React.SetStateAction<ScheduleItem[]>> }) {
  const days = ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma"];
  const times = ["08:00 - 08:45", "08:50 - 09:35", "09:40 - 10:25", "10:45 - 11:30", "11:35 - 12:20", "12:25 - 13:10"];

  const handleUpdate = (day: string, time: string, subject: string) => {
    setSchedules(prev => {
      const existing = prev.find(s => s.day === day && s.grade === grade);
      if (existing) {
        return prev.map(s => {
          if (s.day === day && s.grade === grade) {
            const lessons = [...s.lessons];
            const idx = lessons.findIndex(l => l.time === time);
            if (idx > -1) {
              lessons[idx] = { ...lessons[idx], subject };
            } else {
              lessons.push({ time, subject, teacher: 'Kiritilmagan', room: '-' });
            }
            return { ...s, lessons };
          }
          return s;
        });
      } else {
        return [...prev, {
          id: Math.random().toString(),
          grade,
          day,
          lessons: [{ time, subject, teacher: 'Kiritilmagan', room: '-' }]
        }];
      }
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <h4 className="font-display font-bold text-slate-800">Haftalik dars jadvalini tahrirlash: {grade}</h4>
        <p className="text-xs text-slate-500 italic">Kirillgan o'zgarishlar darhol saqlanadi</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase w-32">Vaqt</th>
              {days.map(day => (
                <th key={day} className="px-6 py-4 text-xs font-bold text-slate-800 uppercase text-center border-l border-slate-100">
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {times.map(time => (
              <tr key={time} className="border-t border-slate-100">
                <td className="px-6 py-4 text-xs font-mono font-bold text-slate-400">{time}</td>
                {days.map(day => {
                  const lesson = schedules.find(s => s.day === day && s.grade === grade)?.lessons.find(l => l.time === time);
                  return (
                    <td key={day} className="p-2 border-l border-slate-100">
                      <select 
                        value={lesson?.subject || ''}
                        onChange={(e) => handleUpdate(day, time, e.target.value)}
                        className="w-full bg-slate-50 border border-transparent hover:border-slate-200 p-2 rounded-lg text-sm outline-none focus:ring-2 focus:ring-school-blue/20 transition-all cursor-pointer"
                      >
                        <option value="">- Tanlang -</option>
                        {COMMON_SUBJECTS.map(sub => <option key={sub} value={sub}>{sub}</option>)}
                      </select>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
