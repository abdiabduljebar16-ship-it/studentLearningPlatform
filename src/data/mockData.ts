
import type {
  Course,
  Feature,
  Testimonial,
  Activity,
  Lesson,
  Student,
  Stat,
} from "@/types";

// ==========================================
// FEATURES
// ==========================================

export const features: Feature[] = [
  {
    id: 1,
    title: "Structured Learning",
    description:
      "Follow organized courses with clear lessons and learning objectives.",
    icon: "book-open",
  },
  {
    id: 2,
    title: "Track Your Progress",
    description:
      "Monitor completed lessons and see how far you've progressed.",
    icon: "chart-no-axes-combined",
  },
  {
    id: 3,
    title: "Learn at Your Pace",
    description:
      "Access your learning materials and study according to your schedule.",
    icon: "clock",
  },
];

// ==========================================
// COURSES
// ==========================================

export const courses: Course[] = [
  {
    id: 1,
    title: "Introduction to React",
    instructor: "Sarah Johnson",
    category: "Development",
    progress: 75,
    duration: "8 hours",
    lessons: 12,
    image: "react",
  },
  {
    id: 2,
    title: "UI/UX Design Fundamentals",
    instructor: "Michael Chen",
    category: "Design",
    progress: 45,
    duration: "6 hours",
    lessons: 10,
    image: "design",
  },
  {
    id: 3,
    title: "TypeScript for Beginners",
    instructor: "David Wilson",
    category: "Development",
    progress: 60,
    duration: "10 hours",
    lessons: 15,
    image: "typescript",
  },
  {
    id: 4,
    title: "Database Fundamentals",
    instructor: "Emily Davis",
    category: "Computer Science",
    progress: 30,
    duration: "7 hours",
    lessons: 11,
    image: "database",
  },
];

// ==========================================
// TESTIMONIALS
// ==========================================

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ahmed Hassan",
    role: "Computer Science Student",
    message:
      "Openclass helps me organize my learning and keep track of my progress. I always know what I need to study next.",
    avatar: "AH",
  },
  {
    id: 2,
    name: "Mariam Ali",
    role: "Software Engineering Student",
    message:
      "Having my courses and learning activities in one place makes studying much easier to manage.",
    avatar: "MA",
  },
];

// ==========================================
// STUDENT INFORMATION
// ==========================================

export const student: Student = {
  name: "Abdullah",
  email: "student@openclass.edu",
  avatar: "AB",
};

// ==========================================
// DASHBOARD STATISTICS
// ==========================================

export const stats: Stat[] = [
  {
    id: 1,
    title: "Total Courses",
    value: "8",
    description: "Currently enrolled",
    icon: "book-open",
  },
  {
    id: 2,
    title: "Completed Courses",
    value: "3",
    description: "Successfully completed",
    icon: "circle-check",
  },
  {
    id: 3,
    title: "Learning Hours",
    value: "42",
    description: "Total study time",
    icon: "clock",
  },
];

// ==========================================
// RECENT ACTIVITIES
// ==========================================

export const activities: Activity[] = [
  {
    id: 1,
    title: "Completed Introduction to Components",
    course: "Introduction to React",
    date: "Today, 10:30 AM",
    type: "completed",
  },
  {
    id: 2,
    title: "Started a new lesson",
    course: "UI/UX Design Fundamentals",
    date: "Today, 9:15 AM",
    type: "started",
  },
  {
    id: 3,
    title: "Completed TypeScript Basics",
    course: "TypeScript for Beginners",
    date: "Yesterday, 4:00 PM",
    type: "completed",
  },
];

// ==========================================
// UPCOMING LESSONS
// ==========================================

export const upcomingLessons: Lesson[] = [
  {
    id: 1,
    title: "React Props and State",
    course: "Introduction to React",
    instructor: "Sarah Johnson",
    date: "Monday",
    time: "10:00 AM",
  },
  {
    id: 2,
    title: "Color Theory and Typography",
    course: "UI/UX Design Fundamentals",
    instructor: "Michael Chen",
    date: "Tuesday",
    time: "2:00 PM",
  },
  {
    id: 3,
    title: "TypeScript Interfaces",
    course: "TypeScript for Beginners",
    instructor: "David Wilson",
    date: "Wednesday",
    time: "11:00 AM",
  },
];
