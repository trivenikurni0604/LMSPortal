import { Course, Review, UpcomingClass, Assignment, Certificate, StudentRegistration, DashboardStats } from './types';

export const INITIAL_COURSES: Course[] = [
  {
    id: 'java-prog',
    title: 'Java Programming',
    duration: '45 Days',
    level: 'Beginner',
    description: 'Core Java, OOPs, Collections, Exception Handling, Multithreading & more.',
    tags: ['Java', 'OOPs', 'Collections'],
    enrolledStudentsCount: 450,
    rating: 4.8,
    accentColor: 'red'
  },
  {
    id: 'selenium-wd',
    title: 'Selenium WebDriver',
    duration: '60 Days',
    level: 'Intermediate',
    description: 'Selenium, WebDriver, Framework design, Real-time projects.',
    tags: ['Selenium', 'Frameworks', 'TestNG'],
    enrolledStudentsCount: 650,
    rating: 4.9,
    accentColor: 'green'
  },
  {
    id: 'playwright-advanced',
    title: 'Playwright',
    duration: '30 Days',
    level: 'Advanced',
    description: 'End-to-End automation with Playwright & TypeScript.',
    tags: ['Playwright', 'TypeScript', 'Node.js'],
    enrolledStudentsCount: 320,
    rating: 4.9,
    accentColor: 'emerald'
  },
  {
    id: 'api-testing',
    title: 'API Testing',
    duration: '15 Days',
    level: 'Intermediate',
    description: 'Postman, REST Assured, API Automation Framework.',
    tags: ['Postman', 'REST Assured', 'Automation'],
    enrolledStudentsCount: 280,
    rating: 4.7,
    accentColor: 'blue'
  },
  {
    id: 'python-prog',
    title: 'Python',
    duration: '30 Days',
    level: 'Beginner',
    description: 'Basic Python, Scripting, Automation concepts.',
    tags: ['Python', 'Automation', 'Scripting'],
    enrolledStudentsCount: 180,
    rating: 4.6,
    accentColor: 'yellow'
  },
  {
    id: 'sql-testers',
    title: 'SQL',
    duration: '15 Days',
    level: 'Beginner',
    description: 'SQL queries, Joins, Database testing basics.',
    tags: ['SQL', 'Database', 'Queries'],
    enrolledStudentsCount: 220,
    rating: 4.5,
    accentColor: 'orange'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    studentName: 'Karthik',
    rating: 5,
    text: 'Excellent trainer. Concepts explained in a very easy way. Real-time examples helped me a lot.',
    status: 'Approved',
    courseName: 'Selenium WebDriver',
    avatar: '👨‍💻'
  },
  {
    id: 'rev-2',
    studentName: 'Priya',
    rating: 5,
    text: 'Best Selenium trainer I have ever met. Framework and interview sessions are extremely helpful.',
    status: 'Approved',
    courseName: 'Selenium WebDriver',
    avatar: '👩‍💻'
  },
  {
    id: 'rev-3',
    studentName: 'Rohit',
    rating: 5,
    text: 'Playwright course is simply awesome. Got placed with 6 LPA package.',
    status: 'Approved',
    courseName: 'Playwright',
    avatar: '👨‍🎓'
  },
  {
    id: 'rev-4',
    studentName: 'Anjali',
    rating: 5,
    text: 'Great support even after the course. Mock interviews are very realistic.',
    status: 'Approved',
    courseName: 'Manual Testing',
    avatar: '👩‍🎓'
  },
  {
    id: 'rev-pending-1',
    studentName: 'Karthik',
    rating: 5,
    text: 'Excellent Selenium Training. Framework sessions helped me crack interviews.',
    status: 'Pending',
    courseName: 'Selenium WebDriver',
    avatar: '👨‍💻'
  },
  {
    id: 'rev-pending-2',
    studentName: 'Priya',
    rating: 5,
    text: 'Very good explanation with real-time examples.',
    status: 'Pending',
    courseName: 'Java Programming',
    avatar: '👩‍💻'
  }
];

export const INITIAL_UPCOMING_CLASSES: UpcomingClass[] = [
  {
    id: 'class-1',
    title: 'Selenium Advanced Concepts',
    date: '20 May 2024',
    time: '10:00 AM'
  },
  {
    id: 'class-2',
    title: 'Playwright Locators',
    date: '20 May 2024',
    time: '02:00 PM'
  },
  {
    id: 'class-3',
    title: 'API Automation',
    date: '21 May 2024',
    time: '11:00 AM'
  }
];

export const INITIAL_ASSIGNMENTS: Assignment[] = [
  {
    id: 'assign-1',
    title: 'Selenium Locator Assignment',
    dueDate: '22 May 2024',
    status: 'Pending',
    courseTitle: 'Selenium WebDriver'
  },
  {
    id: 'assign-2',
    title: 'API Automation Assignment',
    dueDate: '25 May 2024',
    status: 'Pending',
    courseTitle: 'API Testing'
  },
  {
    id: 'assign-3',
    title: 'SQL Query Assignment',
    dueDate: '28 May 2024',
    status: 'Submitted',
    courseTitle: 'SQL'
  }
];

export const INITIAL_CERTIFICATES: Certificate[] = [
  {
    id: 'cert-1',
    title: 'Selenium Certification',
    issueDate: '10 May 2024'
  },
  {
    id: 'cert-2',
    title: 'Java Certification',
    issueDate: '01 May 2024'
  }
];

export const INITIAL_REGISTRATIONS: StudentRegistration[] = [
  {
    id: 'reg-1',
    name: 'Karthik',
    courseName: 'Selenium',
    progress: 95,
    status: 'Active'
  },
  {
    id: 'reg-2',
    name: 'Ganesh',
    courseName: 'Java',
    progress: 90,
    status: 'Active'
  },
  {
    id: 'reg-3',
    name: 'Priya',
    courseName: 'Playwright',
    progress: 70,
    status: 'Active'
  },
  {
    id: 'reg-4',
    name: 'Rohit',
    courseName: 'API Testing',
    progress: 60,
    status: 'Active'
  },
  {
    id: 'reg-5',
    name: 'Anjali',
    courseName: 'SQL',
    progress: 80,
    status: 'Active'
  }
];

export const INITIAL_STATS: DashboardStats = {
  totalStudents: 1050,
  totalCourses: 25,
  totalReviews: 890,
  totalPlacements: 500,
  courseCompletionRate: 75,
  attendanceRate: 82,
  placementRate: 65,
  revenue: 1245000
};
