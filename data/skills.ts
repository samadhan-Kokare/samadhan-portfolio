import type { SkillGroup } from '@/types/portfolio'

export const skillGroups = [
  {
    id: "primary",
    label: "Primary Skills",
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Redux Toolkit",
      "TanStack Query"
    ],
    category: "core"
  },
  {
    id: "frontend",
    label: "Frontend Technologies",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js"
    ],
    category: "core"
  },
  {
    id: "nextjs",
    label: "Next.js Features",
    skills: [
      "App Router",
      "Server Components",
      "Client Components",
      "Server Actions",
      "Server-Side Rendering",
      "Static Site Generation",
      "Incremental Static Regeneration",
      "Dynamic Routing",
      "Parallel Routing",
      "Nested Layouts",
      "Metadata API",
      "Image Optimization"
    ],
    category: "core"
  },
  {
    id: "state",
    label: "State Management and Data Fetching",
    skills: [
      "Redux Toolkit",
      "TanStack Query (React Query)",
      "Context API",
      "Zustand"
    ],
    category: "core"
  },
  {
    id: "forms",
    label: "Forms and Validation",
    skills: [
      "Formik",
      "Yup",
      "React Hook Form",
      "Dynamic Forms",
      "Multi-Step Forms",
      "Conditional Validation"
    ],
    category: "core"
  },
  {
    id: "styling",
    label: "UI Libraries and Styling",
    skills: [
      "Tailwind CSS",
      "Ant Design",
      "shadcn/ui",
      "Responsive Design",
      "Reusable UI Components"
    ],
    category: "core"
  },
  {
    id: "animation",
    label: "Animation and Data Visualization",
    skills: [
      "GSAP",
      "ScrollTrigger",
      "Rive",
      "Swiper.js",
      "Highcharts",
      "Chart.js"
    ],
    category: "core"
  },
  {
    id: "performance",
    label: "Performance Optimization",
    skills: [
      "Code Splitting",
      "Lazy Loading",
      "Dynamic Imports",
      "React.memo",
      "useMemo",
      "useCallback",
      "Debouncing",
      "Query Caching"
    ],
    category: "core"
  },
  {
    id: "api",
    label: "API Integration",
    skills: [
      "REST APIs",
      "API Integration",
      "Centralized Error Handling",
      "Server-Side Pagination",
      "AWS S3 File Integration"
    ],
    category: "core"
  },
  {
    id: "backend",
    label: "Backend and Database Fundamentals",
    skills: [
      "Node.js Fundamentals",
      "Express.js Fundamentals",
      "MongoDB Data Modeling",
      "MySQL Fundamentals",
      "PostgreSQL Fundamentals",
      "REST API Design"
    ],
    category: "learning"
  },
  {
    id: "tools",
    label: "Tools and Development Workflow",
    skills: [
      "Git",
      "GitHub",
      "Bitbucket",
      "Postman",
      "Swagger",
      "Jira",
      "VS Code",
      "Agile",
      "Scrum"
    ],
    category: "core"
  }
] satisfies SkillGroup[]
