export interface Course {
  id: string;
  title: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  tags: string[];
  enrolledStudentsCount?: number;
  rating?: number;
  accentColor?: string;
}

export interface StudentProgress {
  courseId: string;
  courseTitle: string;
  progress: number; // percentage, e.g. 100
}

export interface UpcomingClass {
  id: string;
  title: string;
  date: string;
  time: string;
}

export interface Assignment {
  id: string;
  title: string;
  dueDate: string;
  status: 'Pending' | 'Submitted' | 'Graded';
  courseTitle: string;
}

export interface Certificate {
  id: string;
  title: string;
  issueDate: string;
  credentialUrl?: string;
}

export interface Review {
  id: string;
  studentName: string;
  rating: number;
  text: string;
  status: 'Approved' | 'Pending';
  avatar?: string;
  courseName?: string;
}

export interface StudentRegistration {
  id: string;
  name: string;
  courseName: string;
  progress: number;
  status: 'Active' | 'Inactive';
}

export interface DashboardStats {
  totalStudents: number;
  totalCourses: number;
  totalReviews: number;
  totalPlacements: number;
  courseCompletionRate: number;
  attendanceRate: number;
  placementRate: number;
  revenue: number;
}
