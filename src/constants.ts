
import { ExamResult, ScheduleItem, User, SchoolExam } from './types';

export const MOCK_STUDENTS: User[] = [
  {
    id: 'st123',
    name: 'Akramov Biloliddin',
    role: 'student',
    grade: '11-A',
    stats: { avgGrade: 4.8, ielts: 7.5, sat: 1450, nationalCert: 92, attendanceRate: 98 }
  },
  {
    id: 'st124',
    name: 'Karimov Anvar',
    role: 'student',
    grade: '11-A',
    stats: { avgGrade: 4.5, ielts: 6.5, sat: 1380, nationalCert: 85, attendanceRate: 95 }
  },
  {
    id: 'st125',
    name: 'Sobirova Malika',
    role: 'student',
    grade: '10-A',
    stats: { avgGrade: 4.9, ielts: 7.0, sat: 1420, nationalCert: 90, attendanceRate: 99 }
  }
];

export const MOCK_STUDENT: User = MOCK_STUDENTS[0];

export const SCHOOL_EXAMS: SchoolExam[] = [
  { id: 'ex1', subject: 'Matematika', type: 'National', date: '2024-05-15', registrationDeadline: '2024-05-01' },
  { id: 'ex2', subject: 'Fizika', type: 'National', date: '2024-05-20', registrationDeadline: '2024-05-05' },
  { id: 'ex3', subject: 'Ingliz tili', type: 'National', date: '2024-06-10', registrationDeadline: '2024-05-25' },
  { id: 'ex4', subject: 'Mock IELTS', type: 'Mock', date: '2024-05-25', isMock: true },
];

export const MOCK_RESULTS: ExamResult[] = [
  {
    id: 'r1',
    studentId: 'st123',
    examType: 'IELTS',
    score: '7.5',
    date: '2024-03-15',
    details: 'Listening: 8.0, Reading: 7.5, Writing: 6.5, Speaking: 7.5'
  },
  {
    id: 'r2',
    studentId: 'st123',
    examType: 'National Certificate',
    score: '92%',
    date: '2024-04-20',
    details: 'Matematika fani boyicha milliy sertifikat'
  }
];

export const MOCK_SCHEDULE: ScheduleItem[] = [
  {
    id: 'sch1',
    grade: '11-A',
    day: 'Dushanba',
    lessons: [
      { time: '08:00 - 08:45', subject: 'Matematika', teacher: 'Oshiqov B.', room: '302' },
      { time: '08:50 - 09:35', subject: 'Ona tili', teacher: 'Sobirova M.', room: '205' },
      { time: '09:40 - 10:25', subject: 'Ingliz tili', teacher: 'Akbarov J.', room: '101' },
      { time: '10:45 - 11:30', subject: 'Fizika', teacher: 'Rahimov S.', room: '404' },
      { time: '11:35 - 12:20', subject: 'Tarix', teacher: 'Abduvaliyev K.', room: '202' },
    ]
  },
  {
    id: 'sch2',
    grade: '11-A',
    day: 'Seshanba',
    lessons: [
      { time: '08:00 - 08:45', subject: 'Kimyo', teacher: 'Irisov T.', room: '305' },
      { time: '08:50 - 09:35', subject: 'Biologiya', teacher: 'Yussupova G.', room: '108' },
      { time: '09:40 - 10:25', subject: 'Matematika', teacher: 'Oshiqov B.', room: '302' },
      { time: '10:45 - 11:30', subject: 'Geometriya', teacher: 'Oshiqov B.', room: '302' },
      { time: '11:35 - 12:20', subject: 'Jismoniy tarbiya', teacher: 'Polatov D.', room: 'Sport zal' },
    ]
  }
];

export const SCHOOL_NAME = "Netlib";

export const SUPER_ADMIN_CREDENTIALS = {
  username: 'biloliddin',
  password: '906301264'
};

export const DIRECTOR_CREDENTIALS = {
  username: 'ST4325',
  password: 'HAYOTBEK'
};

export const DEPUTY_CREDENTIALS = {
  username: 'DB4325',
  password: 'MAMURJON'
};

export const PREMIUM_TEACHER_CREDENTIALS = {
  username: 'PR777',
  password: 'PREMIUM'
};

export const COMMON_SUBJECTS = [
  'Matematika', 'Fizika', 'Kimyo', 'Biologiya', 'Ona tili', 'Adabiyot', 
  'Ingliz tili', 'Tarix', 'Informatika', 'Geometriya', 'Jismoniy tarbiya', 'Tarbiya'
];

export const GRADES = [
  '5-A', '5-B', '5-D', 
  '6-A', '6-B', '6-D', 
  '7-A', '7-B', '7-D', 
  '8-A', '8-B', '8-D', 
  '9-A', '9-B', '9-D', 
  '10-A', '10-B', '10-D', 
  '11-A', '11-B', '11-D'
];

export const MOCK_TEXTBOOKS = [
  { id: 1, title: 'Matematika (1-qism)', author: 'M. Mirzaahmedov', grade: '11', subject: 'Matematika', cover: 'https://images.unsplash.com/photo-1509228468518-180dd48a5811?w=400&q=80' },
  { id: 2, title: 'Fizika', author: 'N. Shardametov', grade: '11', subject: 'Fizika', cover: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&q=80' },
  { id: 3, title: 'Adabiyot', author: 'Q. Yo\'ldoshev', grade: '11', subject: 'Adabiyot', cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80' },
  { id: 4, title: 'Ingliz tili (Action)', author: 'C. Leonard', grade: '11', subject: 'Ingliz tili', cover: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&q=80' },
  { id: 5, title: 'Kimyo', author: 'I. Asqarov', grade: '11', subject: 'Kimyo', cover: 'https://images.unsplash.com/photo-1532187863486-abf9d39d99c5?w=400&q=80' },
  { id: 6, title: 'Geometriya', author: 'A. Azamov', grade: '11', subject: 'Matematika', cover: 'https://images.unsplash.com/photo-1453733190371-0a9bedd82893?w=400&q=80' },
];
