export type ProjectCategory =
  | "Full-Stack"
  | "Web App"
  | "AI/ML"
  | "Systems/DevOps"
  | "Desktop Utility";

export interface ArchitectureNode {
  id: string;
  layer: string;
  title: string;
  detail: string;
  tone: "cyan" | "indigo" | "emerald" | "amber";
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  projectType: string;
  categories: ProjectCategory[];
  techStack: string[];
  relatedSkills: string[];
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  architecture: ArchitectureNode[];
  githubUrl: string;
  githubLabel: string;
  liveUrl?: string;
  status: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    note?: string;
  }[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  periodOrStatus: string;
  scoreOrDetail: string;
}

export interface TimelineEntry {
  id: string;
  kind: "Internship Task" | "Workshop" | "Certification" | "Participation";
  title: string;
  organization: string;
  date: string;
  description: string;
  tags: string[];
  certificateImage?: string;
  verifyUrl?: string;
  credentialId?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  details?: string;
  certificateImage?: string;
  verifyUrl?: string;
  credentialId?: string;
}

export interface WorkshopItem {
  id: string;
  title: string;
  organizer: string;
  date: string;
  description: string;
  certificateImage?: string;
}

export const portfolioData = {
  personal: {
    name: "MANOJ HK",
    displayName: "Manoj HK",
    initials: "MH",
    role: "Information Science and Engineering Student",
    tagline:
      "Building end-to-end applications in Python, Java, and SQL with a focus on Software Development, AI, and DevOps.",
    location: "Bangalore, Karnataka, India",
    email: "mhk218274@gmail.com",
    phone: "+91 81 237 40343",
    github: "https://github.com/ManojHK27",
    githubHandle: "github.com/ManojHK27",
    linkedin: "https://www.linkedin.com/in/manoj-h-k",
    linkedinHandle: "linkedin.com/in/manoj-h-k",
    availability: "3rd Year B.E. ISE Student",
    summary:
      "Motivated Information Science and Engineering student with a strong interest in software development and AI technologies, backed by certifications from IBM SkillsBuild, Microsoft & LinkedIn Learning, Great Learning, and Simplilearn SkillUP, plus hands-on exposure to cloud computing and DevOps. Experience building end-to-end applications in Python, Java, JavaScript, and SQL—from an AI-powered talent recommendation platform and Spring Boot systems to interactive web applications, geolocation weather dashboards, and automation utilities—with consistent practice in data structures and algorithms on LeetCode.",
    careerGoals:
      "To become a successful Software Engineer by developing strong technical skills, building innovative real-world applications, and continuously learning emerging technologies.",
    interests: [
      "Software Development",
      "Artificial Intelligence",
      "Cloud Computing and DevOps",
      "Problem-Solving",
      "Exploring Emerging Technologies",
    ],
    spokenLanguages: ["English", "Kannada", "Hindi"],
  },

  education: [
    {
      id: "edu-be",
      degree: "B.E. Information Science and Engineering",
      institution: "Bangalore Institute of Technology (BIT), Bangalore, Karnataka",
      periodOrStatus: "Graduation: 2028",
      scoreOrDetail: "3rd Year (5th Semester)",
    },
    {
      id: "edu-pu",
      degree: "2nd PU (Pre-University Course)",
      institution: "STG Pre University College, Chinnakurali",
      periodOrStatus: "Pre-University",
      scoreOrDetail: "Score: 92.66%",
    },
    {
      id: "edu-sslc",
      degree: "10th (SSLC)",
      institution: "Sapthagiri English High School, Halagur",
      periodOrStatus: "Secondary School",
      scoreOrDetail: "Score: 93.12%",
    },
  ] satisfies EducationItem[],

  skillGroups: [
    {
      id: "languages",
      title: "Languages",
      subtitle: "Core programming & query languages",
      items: [
        { name: "Python" },
        { name: "Java" },
        { name: "JavaScript" },
        { name: "SQL" },
        { name: "C" },
      ],
    },
    {
      id: "devops-cloud",
      title: "DevOps & Cloud",
      subtitle: "Version control, automation & cloud fundamentals",
      items: [
        { name: "DevOps" },
        { name: "Git & GitHub" },
        { name: "AWS (Learning)" },
      ],
    },
    {
      id: "tools-tech",
      title: "Tools & Technologies",
      subtitle: "Frameworks, databases & development environment",
      items: [
        { name: "Spring Boot" },
        { name: "REST API" },
        { name: "Flask" },
        { name: "Java Servlets" },
        { name: "MySQL" },
        { name: "H2 Database" },
        { name: "HTML" },
        { name: "CSS" },
        { name: "Leaflet.js" },
        { name: "LocalStorage" },
        { name: "VS Code" },
      ],
    },
    {
      id: "soft-skills",
      title: "Soft Skills",
      subtitle: "Engineering collaboration & problem-solving mindset",
      items: [
        { name: "Problem Solving" },
        { name: "Logical Thinking" },
        { name: "Team Collaboration" },
        { name: "Adaptability" },
        { name: "Quick Learner" },
        { name: "Time Management" },
      ],
    },
  ] satisfies SkillGroup[],

  projects: [
    {
      id: "ise-seatplan",
      title: "ISE SeatPlan – Automated Examination Seating Arrangement System",
      shortTitle: "ISE SeatPlan",
      projectType: "Academic Project",
      categories: ["Full-Stack"],
      techStack: ["Spring Boot", "Java", "REST API", "H2 Database"],
      relatedSkills: [
        "Java",
        "Spring Boot",
        "REST API",
        "H2 Database",
        "SQL",
        "Problem Solving",
        "Logical Thinking",
      ],
      summary:
        "Automates examination seating allocation across examination halls based on room capacity, USN ranges, blocked seats, and semester rules.",
      problem:
        "Manual examination seating planning across multiple halls requires coordinating room capacities, blocked seats, USN ranges, and semester constraints without conflicts.",
      solution:
        "Built an automated seating arrangement backend using Java, Spring Boot, REST APIs, and H2 Database so staff can allocate students across examination halls and generate organized seating plans efficiently.",
      highlights: [
        "Automates examination seating allocation based on room capacity, USN ranges, and semester rules.",
        "Handles blocked seats and student allocation across examination halls.",
        "Helps staff generate organized examination seating plans efficiently.",
      ],
      architecture: [
        {
          id: "seat-in",
          layer: "01 · Input & Rules",
          title: "Hall & Student Constraints",
          detail: "Room capacity, USN ranges, semester rules & blocked seats",
          tone: "cyan",
        },
        {
          id: "seat-api",
          layer: "02 · API Layer",
          title: "Spring Boot REST API",
          detail: "Java service endpoints validating seating requests",
          tone: "indigo",
        },
        {
          id: "seat-engine",
          layer: "03 · Allocation Engine",
          title: "Hall Assignment Logic",
          detail: "Maps students across halls while skipping blocked seats",
          tone: "emerald",
        },
        {
          id: "seat-db",
          layer: "04 · Persistence",
          title: "H2 Database",
          detail: "Stores hall layouts and generated examination plans",
          tone: "amber",
        },
      ],
      githubUrl: "https://github.com/ManojHK27",
      githubLabel: "github.com/ManojHK27",
      status: "Academic Project",
    },
    {
      id: "esim-eatm",
      title: "eSim Automated Tool Manager (eATM)",
      shortTitle: "eSim Automated Tool Manager",
      projectType: "Open-Source Internship Task",
      categories: ["Systems/DevOps"],
      techStack: ["Python", "JSON"],
      relatedSkills: [
        "Python",
        "DevOps",
        "Git & GitHub",
        "Problem Solving",
        "Logical Thinking",
      ],
      summary:
        "Python-based utility to automate installation, configuration, dependency checks, version verification, and updates for external eSim tools.",
      problem:
        "Setting up and maintaining external eSim tools manually introduces version mismatches, missing dependencies, and inconsistent environment configurations.",
      solution:
        "Developed a Python automation manager driven by JSON configuration files with dependency checking, version verification, update management, and action/error logging for reliable execution tracking.",
      highlights: [
        "Developed a Python-based tool to automate installation, configuration, and management of external eSim tools.",
        "Implemented dependency checking, tool version checking, and update management.",
        "Included JSON-based configuration and action/error logging for reliable execution tracking.",
      ],
      architecture: [
        {
          id: "eatm-cfg",
          layer: "01 · Configuration",
          title: "JSON Tool Manifest",
          detail: "Defines external eSim tool specs, versions & sources",
          tone: "cyan",
        },
        {
          id: "eatm-chk",
          layer: "02 · Pre-Flight Checks",
          title: "Dependency & Version Check",
          detail: "Python checks installed packages and version compatibility",
          tone: "indigo",
        },
        {
          id: "eatm-mgr",
          layer: "03 · Automation Core",
          title: "Installer & Update Manager",
          detail: "Automates installation, configuration, and tool updates",
          tone: "emerald",
        },
        {
          id: "eatm-log",
          layer: "04 · Observability",
          title: "Action & Error Logger",
          detail: "Records execution traces for reliable troubleshooting",
          tone: "amber",
        },
      ],
      githubUrl: "https://github.com/ManojHK27",
      githubLabel: "github.com/ManojHK27",
      status: "Open-Source Internship Task",
    },
    {
      id: "ai-talent-engine",
      title: "AI Talent Engine",
      shortTitle: "AI Talent Engine",
      projectType: "Personal Project",
      categories: ["AI/ML", "Full-Stack"],
      techStack: ["Python", "ML", "SQL", "Flask"],
      relatedSkills: [
        "Python",
        "SQL",
        "Flask",
        "MySQL",
        "HTML",
        "CSS",
        "Logical Thinking",
      ],
      summary:
        "End-to-end web platform using AI to evaluate candidates and recommend talent for roles, powered by a Flask API, SQL data layer, and analytics dashboard.",
      problem:
        "Evaluating candidates against role requirements manually is time-consuming and lacks structured data-backed comparison.",
      solution:
        "Built an end-to-end web platform combining ML-assisted candidate evaluation and role recommendation with a Flask API, SQL data layer, and an analytics dashboard.",
      highlights: [
        "Uses AI to evaluate candidates and recommend the right talent for a role.",
        "Built end to end with a Flask API backed by a SQL data layer.",
        "Includes an analytics dashboard for structured candidate insights.",
      ],
      architecture: [
        {
          id: "ai-in",
          layer: "01 · Intake",
          title: "Role & Candidate Profiles",
          detail: "Structured role criteria and applicant data",
          tone: "cyan",
        },
        {
          id: "ai-api",
          layer: "02 · Backend & ML",
          title: "Flask API + ML Evaluator",
          detail: "Python scoring pipeline to evaluate & recommend talent",
          tone: "indigo",
        },
        {
          id: "ai-db",
          layer: "03 · Data Layer",
          title: "SQL Database",
          detail: "Stores candidate records, evaluations & role mappings",
          tone: "emerald",
        },
        {
          id: "ai-ui",
          layer: "04 · Presentation",
          title: "Analytics Dashboard",
          detail: "Visualizes candidate rankings and role fit insights",
          tone: "amber",
        },
      ],
      githubUrl: "https://github.com/ManojHK27",
      githubLabel: "github.com/ManojHK27",
      status: "Personal Project",
    },
    {
      id: "simple-quiz-app",
      title: "Simple Quiz Application",
      shortTitle: "Simple Quiz Application",
      projectType: "Personal Project",
      categories: ["Full-Stack"],
      techStack: [
        "Java",
        "Java Servlets",
        "H2 Database",
        "Trivia API",
        "HTML",
        "CSS",
      ],
      relatedSkills: [
        "Java",
        "Java Servlets",
        "H2 Database",
        "HTML",
        "CSS",
        "SQL",
      ],
      summary:
        "Web-based quiz application integrating an open-source Trivia API for dynamic questions, Java Servlets for server-side logic, and H2 Database for persistence.",
      problem:
        "Static quiz pages lack fresh questions and persistent score tracking across sessions.",
      solution:
        "Integrated an open-source Trivia API with Java Servlets for server-side processing, HTML/CSS for the UI, and an H2 Database to store quiz results and user data.",
      highlights: [
        "Integrates an open-source Trivia API for dynamic questions.",
        "Uses Java Servlets for server-side request handling and quiz processing.",
        "Persists quiz results and user data in an H2 Database.",
      ],
      architecture: [
        {
          id: "quiz-ui",
          layer: "01 · Frontend",
          title: "HTML & CSS Quiz UI",
          detail: "Interactive quiz interface for users",
          tone: "cyan",
        },
        {
          id: "quiz-srv",
          layer: "02 · Server Layer",
          title: "Java Servlets",
          detail: "Handles quiz sessions, scoring & server-side logic",
          tone: "indigo",
        },
        {
          id: "quiz-ext",
          layer: "03 · External Feed",
          title: "Open-Source Trivia API",
          detail: "Supplies dynamic quiz questions on demand",
          tone: "emerald",
        },
        {
          id: "quiz-db",
          layer: "04 · Persistence",
          title: "H2 Database",
          detail: "Stores quiz results and user records",
          tone: "amber",
        },
      ],
      githubUrl: "https://github.com/ManojHK27",
      githubLabel: "github.com/ManojHK27",
      status: "Personal Project",
    },
    {
      id: "google-image-downloader",
      title: "Google Image Downloader",
      shortTitle: "Google Image Downloader",
      projectType: "Personal Project",
      categories: ["Desktop Utility"],
      techStack: ["Python", "Requests", "Tkinter"],
      relatedSkills: ["Python", "Problem Solving", "VS Code"],
      summary:
        "Python desktop application with a Tkinter interface to search, filter, and bulk-download images from Google using keyword-based queries.",
      problem:
        "Gathering multiple reference or dataset images manually via browser search requires repetitive filtering and downloading.",
      solution:
        "Built a Tkinter desktop GUI paired with Python Requests to query, filter, and bulk-download images cleanly by keyword.",
      highlights: [
        "Tkinter desktop interface for keyword-based image search and filtering.",
        "Automates bulk image downloading using Python and Requests.",
      ],
      architecture: [
        {
          id: "img-ui",
          layer: "01 · Desktop GUI",
          title: "Tkinter Interface",
          detail: "Keyword input, filters, and download controls",
          tone: "cyan",
        },
        {
          id: "img-req",
          layer: "02 · Query Client",
          title: "Python Requests Module",
          detail: "Fetches image results matching keyword queries",
          tone: "indigo",
        },
        {
          id: "img-flt",
          layer: "03 · Filter Pipeline",
          title: "Result Filtering",
          detail: "Filters image URLs according to user parameters",
          tone: "emerald",
        },
        {
          id: "img-out",
          layer: "04 · Storage",
          title: "Bulk Local Download",
          detail: "Writes validated images cleanly to local directories",
          tone: "amber",
        },
      ],
      githubUrl: "https://github.com/ManojHK27",
      githubLabel: "github.com/ManojHK27",
      status: "Personal Project",
    },
    {
      id: "kinetic-gear-ecommerce",
      title: "AETHER // FORGE — Interactive Hardware Storefront",
      shortTitle: "Kinetic Gear E-Commerce",
      projectType: "InternCircle Internship Project",
      categories: ["Web App", "Full-Stack"],
      techStack: ["HTML", "CSS", "JavaScript"],
      relatedSkills: [
        "HTML",
        "CSS",
        "JavaScript",
        "Problem Solving",
        "Logical Thinking",
      ],
      summary:
        "48-item interactive hardware & workstation mini e-commerce web app featuring 10 product categories, live search, sorting, and unified cart state.",
      problem:
        "Multi-category storefronts require fast client-side filtering, instant cart synchronization, and smooth page scrolling across desktop and mobile viewports.",
      solution:
        "Built a pure HTML5, CSS3, and ES6+ Vanilla JavaScript storefront rendering 48 products across 10 categories with live search, price/name sorting, and dynamic cart management.",
      highlights: [
        "Dynamic 48-item catalogue rendered across 10 workstation hardware categories.",
        "Live search filtering, category tabs, and price/name sorting.",
        "Responsive shopping cart synced smoothly with page scroll and live subtotal updates.",
      ],
      architecture: [
        {
          id: "kg-ui",
          layer: "01 · Storefront UI",
          title: "HTML5 & CSS3 Product Grid",
          detail: "Responsive 10-category hardware storefront & cart drawer",
          tone: "cyan",
        },
        {
          id: "kg-js",
          layer: "02 · Client Logic",
          title: "Vanilla JS Store Engine",
          detail: "Handles live search filtering, sorting & cart state transitions",
          tone: "indigo",
        },
        {
          id: "kg-cart",
          layer: "03 · Checkout Flow",
          title: "Dynamic Cart & Totals",
          detail: "Updates item quantities and live order subtotals cleanly",
          tone: "emerald",
        },
        {
          id: "kg-data",
          layer: "04 · Catalogue Data",
          title: "Structured Products Array",
          detail: "Maintains 48 hardware SKUs across categories & metadata",
          tone: "amber",
        },
      ],
      githubUrl: "https://github.com/ManojHK27/kinetic-gear-E-Commerce",
      githubLabel: "github.com/ManojHK27/kinetic-gear-E-Commerce",
      liveUrl: "https://kinetic-gear-e-commerce.vercel.app",
      status: "Live Deployed",
    },
    {
      id: "skycast-weather-dashboard",
      title: "SkyCast Atmos·Geo — Live Weather & Terrain Dashboard",
      shortTitle: "SkyCast Weather Dashboard",
      projectType: "Personal Web Project",
      categories: ["Web App", "Full-Stack"],
      techStack: ["HTML", "CSS", "JavaScript", "Leaflet.js"],
      relatedSkills: [
        "HTML",
        "CSS",
        "JavaScript",
        "Leaflet.js",
        "REST API",
        "Problem Solving",
      ],
      summary:
        "Responsive Bento-grid live weather and geospatial intelligence dashboard powered by Leaflet.js with interactive Street & Satellite map layers and radar pin lookup.",
      problem:
        "Standard city-only weather widgets miss hyper-local towns, villages, and terrain inspection without manual coordinate lookups.",
      solution:
        "Built a Bento-grid web application integrating Leaflet.js interactive Street & Esri Satellite layers, keyboard-accessible autocomplete search, and drag-and-drop radar pin reverse geocoding.",
      highlights: [
        "Interactive Leaflet.js map switching seamlessly between Street/Village and Satellite layers.",
        "Click or drag radar pin anywhere globally to resolve hyper-local forecasts.",
        "Zero-backend client architecture with live search autocomplete and responsive Bento UI.",
      ],
      architecture: [
        {
          id: "sky-ui",
          layer: "01 · Frontend Bento",
          title: "Atmospheric Bento & Map UI",
          detail: "HTML5/CSS3 Bento layout hosting Leaflet terrain view",
          tone: "cyan",
        },
        {
          id: "sky-js",
          layer: "02 · Geo Logic",
          title: "JavaScript Radar & Search",
          detail: "Handles autocomplete search and draggable marker events",
          tone: "indigo",
        },
        {
          id: "sky-api",
          layer: "03 · Live Feeds",
          title: "Weather & Geocoding APIs",
          detail: "Fetches live meteorological conditions and reverse-geocodes pins",
          tone: "emerald",
        },
        {
          id: "sky-map",
          layer: "04 · Tile Layers",
          title: "Leaflet Map Engine",
          detail: "Renders OSM/Carto Voyager street and Esri satellite imagery",
          tone: "amber",
        },
      ],
      githubUrl: "https://github.com/ManojHK27/SkyCast-Live-Weather-Dashboard",
      githubLabel: "github.com/ManojHK27/SkyCast-Live-Weather-Dashboard",
      liveUrl: "https://skycast-atmos-geo.vercel.app",
      status: "Live Deployed",
    },
    {
      id: "interncircle-todo-list",
      title: "TaskFlow Pro — Interactive To-Do Workspace",
      shortTitle: "InternCircle To-Do List",
      projectType: "InternCircle Internship Project",
      categories: ["Web App"],
      techStack: ["HTML", "CSS", "JavaScript", "LocalStorage"],
      relatedSkills: [
        "HTML",
        "CSS",
        "JavaScript",
        "LocalStorage",
        "Logical Thinking",
      ],
      summary:
        "Dependency-free task workspace upgrading classic to-do lists with priority levels, due-date indicators, nested subtasks, drag-and-drop ordering, and LocalStorage persistence.",
      problem:
        "Basic browser to-do lists lose state on refresh and lack structured prioritization, subtasks, and portable JSON backups.",
      solution:
        "Engineered TaskFlow Pro using Vanilla JavaScript, HTML5, CSS3, and Browser LocalStorage with priority levels, categories, nested checklists, analytics, and JSON export.",
      highlights: [
        "Supports Priority Levels (Low, Medium, High), Categories, and Overdue/Due Today tags.",
        "Includes nested checklists (subtasks), drag-and-drop ordering, and JSON portability.",
        "Persists full workspace state reliably in Browser LocalStorage with zero external dependencies.",
      ],
      architecture: [
        {
          id: "todo-ui",
          layer: "01 · Workspace UI",
          title: "HTML5 & CSS3 Task Board",
          detail: "Interactive task cards, nested subtasks & drag-and-drop UI",
          tone: "cyan",
        },
        {
          id: "todo-js",
          layer: "02 · State Logic",
          title: "Vanilla JS Task Manager",
          detail: "Manages priority filters, due dates, analytics & reordering",
          tone: "indigo",
        },
        {
          id: "todo-json",
          layer: "03 · Portability",
          title: "JSON Export & Import",
          detail: "Serializes workspace tasks for backup and restore",
          tone: "emerald",
        },
        {
          id: "todo-db",
          layer: "04 · Persistence",
          title: "Browser LocalStorage",
          detail: "Retains tasks, subtasks, and filters across sessions",
          tone: "amber",
        },
      ],
      githubUrl: "https://github.com/ManojHK27/InternCircle-ToDo-List",
      githubLabel: "github.com/ManojHK27/InternCircle-ToDo-List",
      liveUrl: "https://interncircle-todo-list.vercel.app",
      status: "Live Deployed",
    },
    {
      id: "interncircle-pricing-cards",
      title: "SaaS Product Pricing Cards Component",
      shortTitle: "Product Pricing Cards",
      projectType: "InternCircle Internship Project",
      categories: ["Web App"],
      techStack: ["HTML", "CSS", "JavaScript"],
      relatedSkills: ["HTML", "CSS", "JavaScript", "Adaptability"],
      summary:
        "Responsive three-tier SaaS pricing UI component featuring an accessible Monthly/Yearly billing toggle, Popular/Best Value badges, and smooth hover transitions.",
      problem:
        "SaaS pricing pages need clear tier hierarchy, instant billing-cycle price switching, and accessible keyboard/screen-reader switch controls.",
      solution:
        "Built a responsive 3-tier pricing layout (Starter, Pro, Business) with dynamic JavaScript monthly/yearly price updates, CSS transform effects, and `aria-checked` accessibility.",
      highlights: [
        "Three structured pricing tiers (Starter, Pro, Business) with Popular & Best Value ribbons.",
        "Accessible JavaScript monthly/yearly toggle updating prices and billing labels dynamically.",
        "Responsive breakpoints across desktop, tablet, and mobile viewports.",
      ],
      architecture: [
        {
          id: "prc-ui",
          layer: "01 · UI Components",
          title: "Responsive Tier Cards",
          detail: "HTML5/CSS3 3-column layout with ribbon badges & hover transitions",
          tone: "cyan",
        },
        {
          id: "prc-js",
          layer: "02 · Interaction",
          title: "Billing Toggle Controller",
          detail: "Updates prices dynamically and maintains aria-checked state",
          tone: "indigo",
        },
        {
          id: "prc-data",
          layer: "03 · Config",
          title: "Tier Pricing Map",
          detail: "Stores Monthly vs Yearly rates and billing labels cleanly",
          tone: "emerald",
        },
      ],
      githubUrl: "https://github.com/ManojHK27/InternCircle-Product-Pricing-Cards",
      githubLabel: "github.com/ManojHK27/InternCircle-Product-Pricing-Cards",
      liveUrl: "https://interncircle-product-pricing-cards.vercel.app",
      status: "Live Deployed",
    },
  ] as ProjectItem[],

  certifications: [
    {
      id: "cert-simplilearn-aws",
      title: "Getting Started with AWS",
      issuer: "Simplilearn SkillUP",
      date: "Completed Dec 9, 2026",
      details: "Cloud Computing & Amazon Web Services (AWS) Fundamentals",
      certificateImage: "/certificates/simplilearn-aws.jpg",
      credentialId: "11141749",
    },
    {
      id: "cert-cloud-workshop",
      title:
        'Certificate of Participation – Three Days Workshop on "Cloud Computing and Security"',
      issuer:
        "Department of Information Science and Engineering, Bangalore Institute of Technology",
      date: "Sep 28–30, 2026",
      certificateImage: "/certificates/bit-cloud-computing-workshop.jpg",
    },
    {
      id: "cert-ms-linkedin",
      title: "Career Essentials in Generative AI",
      issuer: "Microsoft & LinkedIn Learning",
      date: "Sep 28, 2026",
      details: "Microsoft Copilot, Generative AI, Responsible AI",
      certificateImage: "/certificates/microsoft-linkedin-genai.jpg",
      credentialId:
        "665e21d499e4e9a93b8627815665c6458b2cc1aceb4482cd2f16eff8ebda9155",
    },
    {
      id: "cert-ibm-genai",
      title: "Getting Started with Generative AI",
      issuer: "IBM SkillsBuild",
      date: "Completed Sep 27, 2026",
      certificateImage: "/certificates/ibm-generative-ai.jpg",
      credentialId: "PLAN-BAEFCCAAD520",
    },
    {
      id: "cert-great-learning-devops",
      title: "Introduction to DevOps",
      issuer: "Great Learning",
      date: "Completed Sep 26, 2026",
      certificateImage: "/certificates/great-learning-devops.jpg",
      verifyUrl: "https://www.mygreatlearning.com/certificate/GHJAMSAJ",
      credentialId: "GHJAMSAJ",
    },
    {
      id: "cert-ibm-ai",
      title: "Getting Started with Artificial Intelligence",
      issuer: "IBM SkillsBuild",
      date: "Issued Mar 26, 2026",
      certificateImage: "/certificates/ibm-artificial-intelligence.jpg",
      verifyUrl:
        "https://www.credly.com/badges/d4e4c2d8-ae54-4486-b133-4d495cf38777",
    },
    {
      id: "cert-aicte",
      title: "Certificate of Completion",
      issuer: "AICTE",
      details: "AICTE-recognized training program",
    },
  ] satisfies CertificationItem[],

  workshops: [
    {
      id: "ws-cloud-security",
      title: "Workshop on Cloud Computing and Security",
      organizer: "Dept. of ISE, BIT",
      date: "Sep 28–30, 2026",
      description:
        "3-day workshop on cloud concepts and AWS-based application development.",
      certificateImage: "/certificates/bit-cloud-computing-workshop.jpg",
    },
    {
      id: "ws-nism-quiz",
      title: "National Financial Literacy Quiz 2026 (College Round)",
      organizer: "Organized by NISM (SEBI)",
      date: "2026",
      description: "Participant in the UG Category.",
      certificateImage: "/certificates/nism-sebi-quiz-2026.jpg",
    },
    {
      id: "ws-physics-exhibition",
      title: "Physics Exhibition",
      organizer: "Bangalore Institute of Technology",
      date: "2024",
      description: "Participant at Bangalore Institute of Technology.",
    },
  ] satisfies WorkshopItem[],

  timeline: [
    {
      id: "tl-simplilearn-aws",
      kind: "Certification",
      title: "Getting Started with AWS",
      organization: "Simplilearn SkillUP",
      date: "Dec 9, 2026",
      description:
        "Completed the online course covering core Amazon Web Services concepts, cloud architecture, and foundational AWS services.",
      tags: ["AWS", "Cloud Computing", "Simplilearn"],
      certificateImage: "/certificates/simplilearn-aws.jpg",
      credentialId: "11141749",
    },
    {
      id: "tl-eatm",
      kind: "Internship Task",
      title: "eSim Automated Tool Manager (eATM)",
      organization: "Open-Source Internship Task",
      date: "Open-Source",
      description:
        "Developed a Python-based tool to automate installation, configuration, dependency checking, version checking, update management, and JSON-based action/error logging for external eSim tools.",
      tags: ["Python", "JSON", "Automation"],
    },
    {
      id: "tl-cert-cloud-ws",
      kind: "Certification",
      title:
        'Certificate of Participation – Three Days Workshop on "Cloud Computing and Security"',
      organization:
        "Department of Information Science and Engineering, Bangalore Institute of Technology",
      date: "Sep 28–30, 2026",
      description:
        "Awarded certificate of participation for completing the three-day workshop on Cloud Computing and Security.",
      tags: ["Cloud Computing", "Security", "BIT"],
      certificateImage: "/certificates/bit-cloud-computing-workshop.jpg",
    },
    {
      id: "tl-cloud-ws",
      kind: "Workshop",
      title: "Workshop on Cloud Computing and Security",
      organization: "Dept. of ISE, BIT",
      date: "Sep 28–30, 2026",
      description:
        "3-day workshop on cloud concepts and AWS-based application development.",
      tags: ["Cloud Computing", "AWS", "Workshop"],
      certificateImage: "/certificates/bit-cloud-computing-workshop.jpg",
    },
    {
      id: "tl-ms-genai",
      kind: "Certification",
      title: "Career Essentials in Generative AI",
      organization: "Microsoft & LinkedIn Learning",
      date: "Sep 28, 2026",
      description:
        "Completed training across Microsoft Copilot, Generative AI, and Responsible AI.",
      tags: ["Microsoft Copilot", "Generative AI", "Responsible AI"],
      certificateImage: "/certificates/microsoft-linkedin-genai.jpg",
      credentialId:
        "665e21d499e4e9a93b8627815665c6458b2cc1aceb4482cd2f16eff8ebda9155",
    },
    {
      id: "tl-ibm-genai",
      kind: "Certification",
      title: "Getting Started with Generative AI",
      organization: "IBM SkillsBuild",
      date: "Sep 27, 2026",
      description:
        "Foundational generative AI concepts and practical model workflows.",
      tags: ["IBM SkillsBuild", "Generative AI"],
      certificateImage: "/certificates/ibm-generative-ai.jpg",
      credentialId: "PLAN-BAEFCCAAD520",
    },
    {
      id: "tl-devops",
      kind: "Certification",
      title: "Introduction to DevOps",
      organization: "Great Learning",
      date: "Sep 26, 2026",
      description:
        "Core DevOps practices, lifecycle automation, and collaborative delivery principles.",
      tags: ["DevOps", "Great Learning"],
      certificateImage: "/certificates/great-learning-devops.jpg",
      verifyUrl: "https://www.mygreatlearning.com/certificate/GHJAMSAJ",
      credentialId: "GHJAMSAJ",
    },
    {
      id: "tl-ibm-ai",
      kind: "Certification",
      title: "Getting Started with Artificial Intelligence",
      organization: "IBM SkillsBuild",
      date: "Mar 26, 2026",
      description:
        "Artificial Intelligence fundamentals certified through IBM SkillsBuild.",
      tags: ["IBM SkillsBuild", "AI"],
      certificateImage: "/certificates/ibm-artificial-intelligence.jpg",
      verifyUrl:
        "https://www.credly.com/badges/d4e4c2d8-ae54-4486-b133-4d495cf38777",
    },
    {
      id: "tl-nism",
      kind: "Participation",
      title: "National Financial Literacy Quiz 2026 (College Round)",
      organization: "NISM (SEBI) · UG Category",
      date: "2026",
      description:
        "Participated in the undergraduate college round organized by NISM (SEBI).",
      tags: ["NISM", "SEBI", "Quiz"],
      certificateImage: "/certificates/nism-sebi-quiz-2026.jpg",
    },
    {
      id: "tl-aicte",
      kind: "Certification",
      title: "AICTE – Certificate of Completion",
      organization: "AICTE-recognized training program",
      date: "Completed",
      description:
        "Completed an AICTE-recognized technical training program.",
      tags: ["AICTE", "Training"],
    },
    {
      id: "tl-physics",
      kind: "Participation",
      title: "Physics Exhibition",
      organization: "Bangalore Institute of Technology",
      date: "2024",
      description:
        "Participated in the Physics Exhibition hosted at Bangalore Institute of Technology.",
      tags: ["BIT", "Exhibition"],
    },
  ] satisfies TimelineEntry[],
};
