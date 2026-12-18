import type { Project } from '@/types/portfolio'
import { currentJob } from './experience'

export const projects = [
  {
    id: "mypeople",
    slug: "my-people",
    title: "My People",
    subtitle: "Human Resource Management System (HRMS)",
    projectType: "professional",
    featured: true,
    role: "Frontend Developer",
    shortDescription: "A production HR management platform supporting employee self-service and administrative operations.",
    description: "My People is an enterprise Human Resource Management System designed to simplify employee management and daily HR operations. The application provides dedicated HR/Admin and Employee portals and supports workflows throughout the employee lifecycle. I contributed to building the application from scratch as part of a four-member team. The application is currently used by 400 people.",
    bullets: [
      {
        text: "Contributed to building HR/Admin and Employee portals."
      },
      {
        text: "Developed responsive and reusable frontend components."
      },
      {
        text: "Implemented daily and monthly attendance interfaces."
      },
      {
        text: "Built interactive calendars and attendance timelines."
      },
      {
        text: "Used Next.js parallel routes for attendance views."
      },
      {
        text: "Developed employee profile and education forms."
      },
      {
        text: "Implemented conditional validation using Formik and Yup."
      },
      {
        text: "Integrated REST APIs for employee-related data."
      },
      {
        text: "Worked on certificate uploads and document previews."
      },
      {
        text: "Integrated AWS S3-based document handling."
      },
      {
        text: "Developed interactive dashboards and visualizations."
      },
      {
        text: "Handled production bugs and responsive UI issues."
      }
    ],
    stack: [
      "Next.js App Router",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Ant Design",
      "Formik",
      "Yup",
      "REST APIs",
      "Highcharts",
      "Chart.js",
      "AWS S3"
    ],
    technicalHighlights: [
      "Reusable component architecture",
      "Complex form management",
      "Parallel routing",
      "Dynamic rendering",
      "Calendar-based interfaces",
      "File management",
      "Data visualization",
      "Responsive enterprise dashboards"
    ],
    company: currentJob.company,
    relatedExperienceId: currentJob.id,
    status: "production",
    teamSize: 4,
    users: 400,
    capabilities: [
      "Employee Dashboard",
      "Attendance Management",
      "Daily and Monthly Attendance",
      "Check-in and Check-out",
      "Break Management",
      "Leave Management",
      "Permission Requests",
      "Overtime Management",
      "Timesheets",
      "Work Pulse",
      "Employee Profiles",
      "Employee Education Details",
      "Company Documents",
      "Room Booking",
      "Exit Management",
      "Payroll",
      "Reports",
      "Holiday Calendar",
      "Employee Self-Service"
    ],
    outcomes: [
      "Production application serving 400 users."
    ]
  },
  {
    id: "myrecruit",
    slug: "my-recruit",
    title: "MyRecruit",
    subtitle: "Applicant Tracking System (ATS)",
    projectType: "professional",
    featured: true,
    role: "Frontend Developer",
    shortDescription: "A recruitment management platform connecting recruiters and candidates throughout the hiring lifecycle.",
    description: "MyRecruit is an enterprise recruitment management platform designed to manage hiring activities from job creation through candidate onboarding. The platform provides connected workflows for recruiters, HR administrators and candidates. I contributed to developing the application from scratch and worked across almost the entire frontend recruitment workflow. The project is currently under development and has not yet entered production.",
    bullets: [
      {
        text: "Contributed to building the recruitment platform from scratch using Next.js and TypeScript."
      },
      {
        text: "Developed frontend functionality across the recruitment lifecycle."
      },
      {
        text: "Created reusable and configurable React components to maintain consistency across modules."
      },
      {
        text: "Implemented complex dynamic forms with conditional fields and multi-step validation."
      },
      {
        text: "Built reusable tables supporting pagination, sorting, filtering and debounced search."
      },
      {
        text: "Integrated TanStack Query for server-state management, caching and data synchronization."
      },
      {
        text: "Implemented consistent loading, error and empty-state handling."
      },
      {
        text: "Applied React.memo, useMemo and useCallback to reduce unnecessary rendering."
      },
      {
        text: "Used lazy loading and dynamic imports to load components when required."
      }
    ],
    stack: [
      "Next.js App Router",
      "React.js",
      "TypeScript",
      "Ant Design",
      "Tailwind CSS",
      "TanStack Query",
      "REST APIs"
    ],
    technicalHighlights: [
      "Reusable component architecture",
      "Dynamic form management",
      "Server-state management",
      "API caching",
      "Performance optimization",
      "Data-heavy interfaces",
      "Component reusability"
    ],
    company: currentJob.company,
    relatedExperienceId: currentJob.id,
    status: "in-development",
    workflow: [
      "Job configuration",
      "Job creation and publishing",
      "Candidate invitation through email",
      "Candidate application",
      "Candidate profile creation",
      "Application management",
      "Interview workflows",
      "Candidate evaluation",
      "Hiring decisions",
      "Background verification",
      "Joining and onboarding"
    ]
  },
  {
    id: "alphage",
    slug: "alphage",
    title: "AlphaGe",
    subtitle: "Interactive Product Marketing Website",
    projectType: "professional",
    featured: true,
    role: "Frontend Developer",
    shortDescription: "An interactive product marketing website combining responsive layouts, scroll-driven animations and reusable UI components.",
    description: "AlphaGe is a product marketing website designed to present product capabilities, business solutions and industry-specific offerings through visually engaging web experiences.",
    bullets: [
      {
        text: "Developed responsive website sections using Next.js, TypeScript and Tailwind CSS."
      },
      {
        text: "Created reusable components for headings, buttons, cards, navigation and content sections."
      },
      {
        text: "Implemented scroll-based animations using GSAP and ScrollTrigger."
      },
      {
        text: "Integrated Rive animations for desktop, tablet and mobile experiences."
      },
      {
        text: "Developed interactive product showcases, testimonials and carousel components."
      },
      {
        text: "Created responsive FAQ, contact and subscription sections."
      },
      {
        text: "Implemented form validation and API integration."
      },
      {
        text: "Worked on Next.js static rendering and metadata."
      },
      {
        text: "Investigated Firefox animation flickering and cross-browser rendering issues."
      },
      {
        text: "Adapted layouts and animation behaviour for different screen sizes."
      }
    ],
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "ScrollTrigger",
      "Rive",
      "Swiper.js",
      "shadcn/ui",
      "Formik",
      "Yup"
    ],
    technicalHighlights: [
      "Scroll-driven animation",
      "Responsive animation strategies",
      "Component reusability",
      "Interactive UI development",
      "Cross-browser debugging",
      "Static rendering",
      "SEO-friendly structure"
    ],
    company: currentJob.company,
    relatedExperienceId: currentJob.id,
    liveUrl: "https://alphage.devcri.com",
    sections: [
      "Hero",
      "Why Choose Us",
      "What We Do",
      "Product Journey",
      "Problem Statement",
      "Product Suite",
      "Solutions",
      "Industries",
      "Testimonials",
      "About Us",
      "FAQ",
      "Subscription",
      "Contact",
      "Footer"
    ]
  },
  {
    id: "caflow",
    slug: "caflow",
    title: "CAFlow",
    subtitle: "CA Firm Management System",
    projectType: "personal",
    featured: true,
    role: "Independent Developer",
    shortDescription: "A management platform for chartered accountancy firms to organize clients, employees, documents, tasks and compliance deadlines.",
    description: "CAFlow is an independent full-stack project designed around the operational requirements of a real chartered accountancy firm. The objective is to simplify daily office operations, client management, employee coordination, task assignment and compliance tracking through a centralized web application. The initial requirements are based on a firm with two partners, five employees and ten clients. These numbers describe the target firm's requirements, not active application users.",
    bullets: [
      {
        text: "Next.js Project Setup"
      },
      {
        text: "Login Interface"
      }
    ],
    stack: [
      "Next.js App Router",
      "TypeScript",
      "Tailwind CSS"
    ],
    status: "in-development",
    completedDesign: [
      "Product Requirements Documentation",
      "Business Requirement Analysis",
      "System Design",
      "Database Design",
      "MongoDB Collection Modeling",
      "API Design",
      "UI/UX Design"
    ],
    plannedFeatures: [
      "Partner and Employee Management",
      "Client Management",
      "Employee Invitation",
      "Authentication",
      "Session Management",
      "Role-Based Access",
      "Attendance Management",
      "Leave Management",
      "Task and Subtask Management",
      "Employee Claims",
      "Document Management",
      "Document Version History",
      "Client Portal",
      "Compliance Calendar",
      "Deadline Reminders",
      "Client Follow-ups",
      "Client Service History",
      "Email Notifications",
      "In-App Notifications"
    ],
    plannedStack: [
      "MongoDB",
      "Next.js Route Handlers",
      "REST APIs",
      "Zod",
      "Resend",
      "bcrypt",
      "Cloud Object Storage"
    ],
    technicalInterests: [
      "Product requirement analysis",
      "System architecture",
      "MongoDB data modeling",
      "API design",
      "Business workflow design",
      "Full-stack application development"
    ]
  }
] satisfies Project[]
