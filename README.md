# Openclass – Student Learning Platform

Openclass is a frontend-based Student Learning Platform developed to provide students with a simple and organized environment for managing their learning activities.

The platform features a landing page introducing the learning platform and a student dashboard that presents courses, learning progress, recent activities, and upcoming lessons.

## 1. Project Overview

**Project Name:** Openclass  
**Project Type:** Student Learning Platform  
**Development Approach:** Frontend Development  
**Project Status:** In Development

### Objectives

- Build a clean and user-friendly learning platform.
- Provide an organized view of available courses.
- Display student learning statistics and progress.
- Present recent learning activities.
- Help students keep track of upcoming lessons.
- Practice component-based development using React and TypeScript.

## 2. Features

### Landing Page

- Navigation bar
- Hero section
- Platform features
- Popular courses
- Student testimonials
- Footer

### Student Dashboard

- Sidebar navigation
- Student welcome header
- Learning statistics:
  - Total courses
  - Completed courses
  - Learning hours
- My Courses section
- Course progress information
- Recent learning activities
- Upcoming lessons

### Design

- Clean and minimal user interface
- Responsive layouts for different screen sizes
- Consistent color scheme and typography
- Reusable UI components

## 3. Technologies Used

| Technology   | Purpose                       |
| ------------ | ----------------------------- |
| HTML5        | Web structure                 |
| React        | UI development                |
| TypeScript   | Type safety                   |
| Tailwind CSS | Styling and responsive design |
| Lucide React | Icons                         |
| Vite         | Development environment       |
| shadcn/ui    | UI component foundation       |

## 4. Project Structure

```text
studentLearningPlatform/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── landing/
│   │   │   ├── Navbar.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── FeatureCard.tsx
│   │   │   ├── FeaturesSection.tsx
│   │   │   ├── CourseCard.tsx
│   │   │   ├── CoursesSection.tsx
│   │   │   ├── TestimonialCard.tsx
│   │   │   ├── TestimonialsSection.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   ├── dashboard/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── DashboardHeader.tsx
│   │   │   ├── StatCard.tsx
│   │   │   ├── StatsSection.tsx
│   │   │   ├── ActivityItem.tsx
│   │   │   ├── ActivitySection.tsx
│   │   │   ├── LessonCard.tsx
│   │   │   ├── LessonsSection.tsx
│   │   │   └── MyCoursesSection.tsx
│   │   │
│   │   └── ui/
│   │
│   ├── data/
│   │   └── mockData.ts
│   │
│   ├── pages/
│   │   ├── LandingPage.tsx
│   │   └── DashboardPage.tsx
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   ├── lib/
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── vite.config.ts
└── README.md
```

## 5. Installation and Setup

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Visual Studio Code (recommended)

### Step 1: Clone the repository

```bash
git clone <repository-url>
```

### Step 2: Navigate to the project directory

```bash
cd studentLearningPlatform
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Start the development server

```bash
npm run dev
```

### Step 5: Open the application

Open the local URL provided by Vite, usually:

```text
http://localhost:5173/
```

The dashboard can be accessed at:

```text
http://localhost:5173/dashboard
```

## 6. Application Data

The project currently uses mock data stored in:

```text
src/data/mockData.ts
```

This includes sample information for:

- Courses
- Features
- Testimonials
- Students
- Statistics
- Recent activities
- Upcoming lessons

No backend or database integration is currently implemented.

## 7. Learning Outcomes

Through this project, the following concepts are practiced:

- React functional components
- Component composition
- Reusable components
- Props and TypeScript interfaces
- Rendering lists using `.map()`
- Conditional rendering
- Data organization
- Tailwind CSS utility classes
- Responsive web design
- Basic page switching

## 8. Project Limitations

The current version is a frontend prototype.

The following features are not implemented:

- User authentication
- Backend integration
- Database storage
- Real-time notifications
- Persistent course progress
- Actual course enrollment

## 9. Future Improvements

Possible future enhancements include:

- Backend and database integration
- Student registration and login
- Course enrollment functionality
- Persistent learning progress
- Interactive dashboard features
- Search and filtering
- Improved accessibility

## 10. License

This project was developed for educational and learning purposes.
