export const profile = {
  name: "Vinit Rana",
  firstName: "vinit",
  initials: "VR",
  role: "Full-stack developer",
  headline: "Full-Stack Developer · MERN · Next.js · Laravel · React Native",
  company: "4TYSIX App Labs",
  companyUrl: "https://www.linkedin.com/company/4tysix-app-labs",
  location: "Ahmedabad, Gujarat, India",
  timezone: "Asia/Kolkata",
  totalExperience: "Jul 2022 — Present",
  linkedinNetwork: "500+ connections · 800+ followers",
  // ╔══════════════════════════════════════════════════════════════╗
  // ║ TODO  ▶▶▶  FILL THESE 2 PLACEHOLDERS BEFORE GOING LIVE  ◀◀◀  ║
  // ╚══════════════════════════════════════════════════════════════╝
  // FIXME(1/2): put your real email between the quotes 👇
  email: "ranavinit6834@gmail.com", // <<<<<<<<<< PLACEHOLDER — REPLACE ME
  linkedin: "https://www.linkedin.com/in/vinit-rana/",
  // FIXME(2/2): put your real GitHub profile URL between the quotes 👇
  github: "https://github.com/Vinit-rana", // <<<<<<<<<< PLACEHOLDER — REPLACE ME (e.g. https://github.com/Vinit-rana)
  resume: "/Vinit-Rana-Resume.pdf",
  builds: ["scalable APIs.", "real-time apps.", "payment flows.", "AI features.", "mobile apps."],
  heroIntro:
    "Full-stack developer at 4TYSIX App Labs in Ahmedabad — evolving from a strong PHP foundation to shipping modern MERN, Next.js, React Native, and real-time products from first schema to production.",
  coreStack: ["Node.js", "Nest.js", "Next.js", "React Native", "Laravel", "PostgreSQL", "MongoDB", "Docker"],
  bio: "Vinit is a dynamic full-stack developer at 4TYSIX App Labs across frontend, backend, and databases. He owns features end to end—APIs, auth, real-time messaging and video, payments, AI/LLM workflows, and cloud integrations—using Node.js, Nest.js, Laravel, Next.js, React Native, PostgreSQL, and MongoDB, and ships them with Docker, CI/CD, and smooth production deployments.",
  summary:
    "Evolved from a strong PHP & MVC foundation into modern web, cross-platform mobile, and real-time engineering—delivering SPAs, PWAs, admin panels, WebSocket/WebRTC/MediaSoup systems, OTP & geolocation flows, Redis caching, and LLM-powered automation in Agile/Scrum teams.",
};

export type ExperienceItem = {
  role: string;
  company: string;
  companyUrl: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Full Stack Developer",
    company: "4TYSIX App Labs",
    companyUrl: "https://www.linkedin.com/company/4tysix-app-labs",
    period: "Jun 2024 — Present",
    location: "Ahmedabad, Gujarat, India",
    current: true,
    summary:
      "Owning full-lifecycle web platforms, real-time communication systems, payment rails, and AI/LLM workflows from architecture to Dockerized production releases.",
    highlights: [
      "Architected MERN & Next.js platforms including consulting marketplaces (Loot Learn) and AI-powered ATS pipelines (PipeRecruiter).",
      "Built 1:1 WebRTC & scalable MediaSoup group video calls, Socket.io messaging, and Stripe Connect payouts & wallets.",
      "Integrated OpenAI & Gemini candidate scoring, ElasticSearch indexing, RabbitMQ job queues, Redis caching, and GitLab CI/CD.",
    ],
    stack: ["Next.js", "React.js", "Node.js", "Nest.js", "MediaSoup", "Stripe", "OpenAI / Gemini", "Docker"],
  },
  {
    role: "React Native Developer",
    company: "4TYSIX App Labs",
    companyUrl: "https://www.linkedin.com/company/4tysix-app-labs",
    period: "May 2023 — Jun 2024",
    location: "Ahmedabad, Gujarat, India",
    summary:
      "Delivered cross-platform iOS & Android experiences with native map SDKs, real-time host–guest messaging, deep linking, and push notification pipelines.",
    highlights: [
      "Shipped Dish Up Online mobile app with multi-slot event booking, profile preferences, and ratings & reviews.",
      "Integrated Google Maps SDK, Apple Maps, geocoding & reverse-geocoding APIs for live event discovery and address validation.",
      "Implemented Twilio real-time chat, Firebase Cloud Messaging push notifications, OTP verification, and universal/deep links.",
    ],
    stack: ["React Native", "Google Maps SDK", "Apple Maps", "Twilio", "Firebase FCM", "Deep Linking"],
  },
  {
    role: "Backend Developer",
    company: "4TYSIX App Labs",
    companyUrl: "https://www.linkedin.com/company/4tysix-app-labs",
    period: "Jul 2022 — Present",
    location: "Ahmedabad, Gujarat, India",
    current: true,
    summary:
      "Designing high-reliability RESTful APIs, role-based access control, asynchronous message queues, dynamic rule engines, and relational/NoSQL data models.",
    highlights: [
      "Built Express.js warehouse robotic sortation APIs, private npm packages, and load/stress-tested microservices with RabbitMQ & PostgreSQL.",
      "Engineered Laravel backend engines for fleet defect detection & automated work orders (TML) and dynamic property valuation reports (AEXO).",
      "Implemented JWT & social OAuth authentication, RBAC permissions, Swagger/OpenAPI specs, and production crash-log monitoring.",
    ],
    stack: ["Node.js", "Express.js", "Laravel", "CodeIgniter", "PostgreSQL", "MongoDB", "MySQL", "RabbitMQ", "Redis"],
  },
];

export type EducationItem = {
  degree: string;
  short: string;
  college: string;
  university: string;
  period: string;
};

export const educationList: EducationItem[] = [
  {
    degree: "Master of Science in Computer Applications & Information Technology",
    short: "M.Sc. (CA & IT)",
    college: "K.S. School of Business Management",
    university: "Gujarat University, Ahmedabad",
    period: "2022 — 2024",
  },
  {
    degree: "Bachelor of Science in Computer Applications & Information Technologies",
    short: "B.Sc. (CA & IT)",
    college: "K.S. School of Business Management",
    university: "Gujarat University, Ahmedabad",
    period: "2019 — 2022",
  },
];

export const languages = [
  { name: "English", level: "Full professional" },
  { name: "Hindi", level: "Full professional" },
  { name: "Gujarati", level: "Native / bilingual" },
];

export type Category = "Node.js" | "MERN" | "React Native" | "Laravel";

export type Project = {
  name: string;
  tagline: string;
  role: string;
  category: Category;
  stack: string[];
  features: { title: string; detail: string }[];
};

export const projects: Project[] = [
  {
    name: "Warehouse Robotics",
    tagline: "Warehouse robotic sorting platform",
    role: "Node.js Developer",
    category: "Node.js",
    stack: ["Node.js", "Express.js", "PostgreSQL", "RabbitMQ", "Redis", "Docker", "GitLab CI/CD"],
    features: [
      { title: "Sort platform APIs", detail: "Express.js APIs for configuration management and site sort middleware — zones, binning, barcodes, and shipment processing." },
      { title: "Message processing", detail: "RabbitMQ for asynchronous event and job workflows, Redis for fast shared data access." },
      { title: "Private packages", detail: "Node.js packages for a private npm registry, released with semantic version tags through GitLab CI." },
      { title: "Testing", detail: "Unit tests in Jest and Mocha plus database, integration, load, and stress automation, validated on the server after deployment." },
      { title: "CI/CD and deployment", detail: "GitLab CI/CD pipelines, release tags, and services deployed with Docker." },
      { title: "Site support", detail: "Point of contact for a production site — checking crash logs and resolving live issues." },
      { title: "Documentation", detail: "Requirement docs, implementation plans, manuals, API specifications, flowcharts, and Swagger definitions." },
    ],
  },
  {
    name: "Loot Learn",
    tagline: "Consulting & learning platform",
    role: "MERN Stack Developer",
    category: "MERN",
    stack: ["Next.js", "Node.js", "Express.js", "Socket.io", "MediaSoup", "WebRTC", "Stripe", "RabbitMQ", "Redis"],
    features: [
      { title: "Booking system", detail: "Users book consultant sessions with timeslot scheduling; consultants accept or reject bookings." },
      { title: "Real-time chat", detail: "Messaging system built on Socket.io." },
      { title: "Video calls", detail: "WebRTC one-to-one calls and MediaSoup workers powering scalable group calls." },
      { title: "Stripe payments", detail: "Payment Intents, Setup Intents, payouts, transfers, and connected accounts for consultant onboarding." },
      { title: "Wallets", detail: "Wallet balances, transaction listing, and history for consultants and users." },
      { title: "Auth & roles", detail: "Role-based APIs, access management, profiles, and account settings." },
    ],
  },
  {
    name: "PipeRecruiter",
    tagline: "Recruitment & ATS platform",
    role: "MERN Stack Developer",
    category: "MERN",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "ElasticSearch", "RabbitMQ", "Redis", "OpenAI", "Gemini"],
    features: [
      { title: "AI ATS scoring", detail: "Candidate scoring powered by the Gemini and OpenAI APIs." },
      { title: "Candidate sourcing", detail: "Manual entry, resume uploads, JSON/CSV import, and third-party APIs like LinkedIn Apollo." },
      { title: "Pipelines", detail: "Jobs with multiple recruitment pipelines; move candidates across stages and analyze progress." },
      { title: "Search", detail: "ElasticSearch for fast, accurate candidate search across the system." },
      { title: "Calendar", detail: "Interview scheduling and event management for recruiters and candidates." },
      { title: "Queues", detail: "RabbitMQ for reliable job and candidate processing workflows." },
    ],
  },
  {
    name: "Dish Up Online",
    tagline: "Food experience platform",
    role: "React Native Developer",
    category: "React Native",
    stack: ["React Native", "Google Maps SDK", "Apple Maps", "Firebase", "Twilio"],
    features: [
      { title: "Experiences & events", detail: "Hosts manage experiences with multiple event times; guests book seats." },
      { title: "Maps & geocoding", detail: "Google Maps SDK and Apple Maps for locations, plus geocoding and reverse geocoding to validate addresses." },
      { title: "Real-time chat", detail: "Twilio-powered chat between hosts and guests." },
      { title: "Notifications", detail: "Deep linking and push notifications via Firebase Cloud Messaging." },
      { title: "Reviews", detail: "Ratings and feedback to help guests decide." },
      { title: "Accounts", detail: "Signup, login, verification, password recovery, and profile preferences." },
    ],
  },
  {
    name: "TML Vehicle Management",
    tagline: "Fleet inspection & maintenance",
    role: "Laravel Developer",
    category: "Laravel",
    stack: ["Laravel", "PHP", "MySQL"],
    features: [
      { title: "Dynamic inspections", detail: "APIs to generate and manage daily, weekly, and monthly inspection forms." },
      { title: "Work orders", detail: "Analyzes form submissions to detect vehicle defects and automatically creates maintenance work orders." },
      { title: "Vehicles & assets", detail: "Vehicle inventory CRUD and asset maintenance tracking." },
      { title: "Role-based access", detail: "Secure login and role-specific access for drivers, mechanics, and managers." },
    ],
  },
  {
    name: "AEXO",
    tagline: "Property valuation platform",
    role: "Laravel Developer",
    category: "Laravel",
    stack: ["Laravel", "PHP", "MySQL"],
    features: [
      { title: "Valuation engine", detail: "Calculates property values dynamically from captured data and predefined rules." },
      { title: "Field engineer APIs", detail: "Store measurements, images, and observations with image upload and metadata." },
      { title: "Reports", detail: "APIs for generating comprehensive property valuation reports." },
      { title: "Data validation", detail: "Automated checks for accuracy and integrity of property data." },
    ],
  },
];

export const categories: Category[] = ["Node.js", "MERN", "React Native", "Laravel"];

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React.js", "Next.js", "React Native", "JavaScript (ES6+)", "Tailwind", "Material UI", "Bootstrap", "jQuery", "AJAX", "SPA / PWA"] },
  { group: "Backend", items: ["Node.js", "Express.js", "Nest.js", "Laravel", "Core PHP", "CodeIgniter", "REST APIs", "WebSocket", "JWT / OAuth"] },
  { group: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL", "Prisma", "Sequelize", "Mongoose", "Redis", "ElasticSearch"] },
  { group: "Real-time", items: ["Socket.io", "WebRTC", "MediaSoup", "Twilio", "Zoom", "MS Teams / 365"] },
  { group: "Queues & architecture", items: ["RabbitMQ", "BullMQ", "Microservices", "Event-driven", "Monolithic", "Swagger / OpenAPI"] },
  { group: "Payments", items: ["Stripe", "Razorpay", "PayPal", "G-Cash"] },
  { group: "AI & integrations", items: ["OpenAI", "Gemini", "Google Maps", "Geocoding / OTP", "Google Calendar / Drive", "Firebase", "OneSignal", "Gmail API", "NodeMailer"] },
  { group: "Testing", items: ["Jest", "Mocha", "Chai", "Integration", "Load & stress"] },
  { group: "DevOps & cloud", items: ["Docker", "GitLab CI/CD", "Git / GitHub", "AWS S3", "Google Cloud Storage", "Netlify", "Vercel", "DigitalOcean"] },
];
