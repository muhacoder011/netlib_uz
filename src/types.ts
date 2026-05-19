
export type UserRole = 'student' | 'teacher' | 'deputy_director' | 'director' | 'super_admin';

export interface SchoolRegistration {
  id: string;
  schoolName: string;
  directorName: string;
  phone: string;
  email: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  approvedCredentials?: {
    username: string;
    password: string;
  };
}

export interface GradeTeacher {
  grade: string;
  teacherName: string;
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  grade?: string; // For students, e.g., "11-A"
  studentIdNumber?: string; // Unique ID for visitors to look up
  schoolName?: string; // School name for context
  region?: string; // Region (e.g., "Toshkent", "Andijon")
  subjects?: string[]; // For teachers
  isPremium?: boolean; // For teachers to access management
  stats?: {
    avgGrade: number;
    ielts?: number;
    sat?: number;
    nationalCert?: number;
    attendanceRate: number;
  };
}

export interface LessonTopic {
  id: string;
  grade: string;
  subject: string;
  topic: string;
  date: string;
  teacherId: string;
}

export interface TeacherMockResult {
  id: string;
  studentId: string;
  studentName: string;
  grade: string;
  subject: string;
  score: string;
  date: string;
}

export interface AttendanceRecord {
  date: string;
  studentId: string;
  status: 'present' | 'absent' | 'late';
}

export interface SchoolExam {
  id: string;
  subject: string;
  type: 'IELTS' | 'SAT' | 'National' | 'Mock';
  date: string;
  registrationDeadline?: string;
  isMock?: boolean;
}

export interface ExamResult {
  id: string;
  studentId: string;
  examType: 'IELTS' | 'National Certificate' | 'Other';
  score: string;
  date: string;
  details?: string;
}

export interface ScheduleItem {
  id: string;
  grade: string;
  day: string; // "Dushanba", "Seshanba", etc.
  lessons: {
    time: string;
    subject: string;
    teacher: string;
    room: string;
  }[];
}
