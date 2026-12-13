export interface Course {
  id: number;
  title: string;
  instructor: string;
  category: string;
  progress: number;
  duration: string;
  lessons: number;
  image: string;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  message: string;
  avatar: string;
}

export interface Activity {
  id: number;
  title: string;
  course: string;
  date: string;
  type: string;
}

export interface Lesson {
  id: number;
  title: string;
  course: string;
  instructor: string;
  date: string;
  time: string;
}

export interface Student {
  name: string;
  email: string;
  avatar: string;
}

export interface Stat {
  id: number;
  title: string;
  value: string;
  description: string;
  icon: string;
}