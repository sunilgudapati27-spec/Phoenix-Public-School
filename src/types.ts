export type UserRole = 'ADMIN' | 'TEACHER' | 'PARENT';

export interface UserProfile {
  uid: string;
  name: string;
  role: UserRole;
  phone: string;
  createdAt: string;
  updatedAt: string;
}

export interface Student {
  id: string;
  name: string;
  rollNo: string;
  grade: string;
  parentPhone: string;
  feeStatus: 'PAID' | 'PENDING' | 'OVERDUE';
  feeAmount: number;
  attendanceRate: number;
}

export interface AttendanceRecord {
  studentId: string;
  studentName: string;
  rollNo: string;
  status: 'PRESENT' | 'ABSENT' | 'LATE';
}

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  status: 'ACTIVE' | 'DRAFT' | 'COMPLETED';
  submissionCount: number;
}

export interface TeacherAnnouncement {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'URGENT' | 'ACADEMIC' | 'EVENT';
}

export interface ReportCard {
  subject: string;
  marksObtained: number;
  maxMarks: number;
  grade: string;
  teacherRemarks: string;
}
