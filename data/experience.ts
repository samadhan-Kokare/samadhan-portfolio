import type { Experience } from '@/types/portfolio'

export const experience = [
  {
    id: "cloudrevel",
    company: "Cloudrevel Innovation Pvt Ltd",
    role: "Software Engineer",
    location: "Chennai, India",
    startDate: "March 2025",
    endDate: "Present",
    period: "March 2025 – Present",
    current: true,
    description: "Developing enterprise web applications and interactive product websites using React.js, Next.js and TypeScript as part of a four-member team.",
    bullets: [
      {
        text: "Contributed to building two enterprise applications from scratch using Next.js App Router, React.js and TypeScript."
      },
      {
        text: "Developed HR/Admin and Employee portals for My People, a production HRMS serving 400 users."
      },
      {
        text: "Contributed to frontend development across the complete recruitment lifecycle for MyRecruit."
      },
      {
        text: "Built reusable and configurable UI components using Ant Design, Tailwind CSS and TypeScript."
      },
      {
        text: "Developed dynamic forms with conditional fields, multi-step validation and reusable validation schemas using Formik and Yup."
      },
      {
        text: "Implemented reusable data tables with server-side pagination, filtering, sorting and debounced search."
      },
      {
        text: "Integrated REST APIs and TanStack Query for data fetching, caching and centralized error handling."
      },
      {
        text: "Worked with Next.js Server Components, Client Components, Server Actions, dynamic routes, parallel routes and nested layouts."
      },
      {
        text: "Optimized frontend performance using React memoization, lazy loading, code splitting and dynamic imports."
      },
      {
        text: "Implemented document uploads, PDF previews and AWS S3 integrations."
      },
      {
        text: "Developed interactive dashboards and data visualization components using Highcharts and Chart.js."
      },
      {
        text: "Developed responsive marketing experiences using GSAP, ScrollTrigger, Rive and Swiper.js."
      },
      {
        text: "Investigated and resolved production bugs and cross-browser compatibility issues."
      }
    ],
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux Toolkit",
      "TanStack Query",
      "Context API",
      "Tailwind CSS",
      "Ant Design",
      "Formik",
      "Yup",
      "REST APIs",
      "AWS S3",
      "GSAP"
    ],
    relatedProjectIds: [
      "mypeople",
      "myrecruit",
      "alphage"
    ]
  },
  {
    id: "tcs",
    company: "Tata Consultancy Services (TCS)",
    role: "Assistant System Engineer",
    location: "Mumbai, India",
    startDate: "March 2022",
    endDate: "January 2025",
    period: "March 2022 – January 2025",
    current: false,
    description: "Developed and maintained the React.js frontend for a telecom order management system covering broadband and voice services.",
    bullets: [
      { text: "Worked on interfaces for new connections, plan changes, transfers, service suspensions and resumptions." },
      { text: "Built reusable React components for service order screens." },
      { text: "Used Redux Toolkit to manage shared application state and asynchronous updates across modules." },
      { text: "Refactored React components and used memoization to reduce unnecessary renders." }
    ],
    technologies: [
      "React.js",
      "Redux Toolkit",
      "Reusable UI Components",
      "State Management",
      "Asynchronous Workflows",
      "React Memoization",
      "Performance Optimization"
    ],
    relatedProjectIds: []
  }
] satisfies Experience[]

export const currentJob = experience[0]
