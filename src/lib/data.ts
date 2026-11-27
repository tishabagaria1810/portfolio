export interface Profile {
  name: string;
  firstName: string;
  initials: string;
  role: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  graduationYear: string;
  resumeSummary: string;
  resumeHighlight: string;
  quote: string;
  github: string;
  linkedin: string;
  resumePath: string;
  portraitPath: string;
}

export interface NavItem {
  id: string;
  label: string;
  index: string;
}

export interface SkillItem {
  id: string;
  number: number;
  symbol: string;
  name: string;
  family: string;
  projects: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  graduationYear: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  kicker: string;
  description: string;
  features: string[];
  tech: string[];
  github?: string;
}

export const PROFILE: Profile = {
  name: "Tisha Bagaria",
  firstName: "TISHA",
  initials: "TB",
  role: "AI, ML & Full-Stack Developer.",
  email: "tishabagaria@gmail.com",
  phone: "+91 7985 70043",
  phoneHref: "tel:+91798570043",
  location: "Ahmedabad, Gujarat, India",
  graduationYear: "2028",
  resumeSummary:
    "Computer Science undergraduate passionate about Artificial Intelligence, Machine Learning, and Full-Stack Development.",
  resumeHighlight:
    "Skilled in building Python-based applications, interactive web platforms, and intelligent software solutions. Seeking internship opportunities to apply technical knowledge, solve real-world problems, and contribute to impactful technology-driven projects.",
  quote:
    "Applying technical knowledge to solve real-world problems through intelligent software and interactive web platforms.",
  github: "https://github.com/tishabagaria1810",
  linkedin:
    "https://www.linkedin.com/in/tisha-bagaria-4b94702b1?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  resumePath: "/resume.pdf",
  portraitPath: "/portrait-bust.jpg",
};

export const NAV: NavItem[] = [
  { id: "about", label: "About", index: "01" },
  { id: "skills", label: "Skills", index: "02" },
  { id: "work", label: "Work", index: "03" },
  { id: "contact", label: "Contact", index: "04" },
];

export const EDUCATION: EducationItem = {
  degree: "Bachelor of Engineering in Computer Science and Information Technology",
  institution: "LJ University, Ahmedabad",
  graduationYear: "2028",
};

export const SKILL_FAMILIES = [
  "All",
  "Frontend",
  "Backend",
  "AI/ML",
  "Databases",
  "Core Concepts",
  "Soft Skills",
] as const;

export const SKILL_GROUPS: SkillItem[] = [
  // Frontend Development
  { id: "html", number: 1, symbol: "Ht", name: "HTML", family: "Frontend", projects: ["DailyHands"] },
  { id: "css", number: 2, symbol: "Cs", name: "CSS", family: "Frontend", projects: ["DailyHands"] },
  { id: "javascript", number: 3, symbol: "Js", name: "JavaScript", family: "Frontend", projects: ["DailyHands"] },
  { id: "react", number: 4, symbol: "Re", name: "React.js", family: "Frontend", projects: ["TrustForge AI", "SignalScope"] },
  { id: "bootstrap", number: 5, symbol: "Bs", name: "Bootstrap", family: "Frontend", projects: ["DailyHands"] },

  // Backend Development
  { id: "python", number: 6, symbol: "Py", name: "Python", family: "Backend", projects: ["AERO", "TrustForge AI", "DailyHands"] },
  { id: "flask", number: 7, symbol: "Fl", name: "Flask", family: "Backend", projects: ["DailyHands"] },
  { id: "django", number: 8, symbol: "Dj", name: "Django", family: "Backend", projects: [] },
  { id: "fastapi", number: 9, symbol: "Fa", name: "FastAPI", family: "Backend", projects: ["TrustForge AI"] },
  { id: "nodejs", number: 10, symbol: "No", name: "Node.js", family: "Backend", projects: [] },
  { id: "express", number: 11, symbol: "Ex", name: "Express.js", family: "Backend", projects: [] },

  // AI/ML
  { id: "ml", number: 12, symbol: "Ml", name: "Machine Learning", family: "AI/ML", projects: ["AERO", "TrustForge AI"] },
  { id: "preprocessing", number: 13, symbol: "Dp", name: "Data Preprocessing", family: "AI/ML", projects: ["AERO", "TrustForge AI"] },
  { id: "training", number: 14, symbol: "Mt", name: "Model Training", family: "AI/ML", projects: ["AERO", "TrustForge AI"] },
  { id: "evaluation", number: 15, symbol: "Me", name: "Model Evaluation", family: "AI/ML", projects: ["AERO", "TrustForge AI"] },
  { id: "pandas", number: 16, symbol: "Pd", name: "Pandas", family: "AI/ML", projects: ["AERO"] },

  // Databases
  { id: "mysql", number: 17, symbol: "My", name: "MySQL", family: "Databases", projects: [] },
  { id: "mongodb", number: 18, symbol: "Mg", name: "MongoDB", family: "Databases", projects: [] },
  { id: "sqlite", number: 19, symbol: "Sq", name: "SQLite", family: "Databases", projects: ["DailyHands"] },

  // Core Concepts
  { id: "oop", number: 20, symbol: "Oo", name: "Object-Oriented Programming", family: "Core Concepts", projects: [] },
  { id: "dsa", number: 21, symbol: "Ds", name: "Data Structures and Algorithms", family: "Core Concepts", projects: [] },
  { id: "dbms", number: 22, symbol: "Db", name: "DBMS", family: "Core Concepts", projects: ["DailyHands"] },
  { id: "rest", number: 23, symbol: "Rs", name: "REST APIs", family: "Core Concepts", projects: ["TrustForge AI", "SignalScope"] },

  // Soft Skills
  { id: "problem-solving", number: 24, symbol: "Ps", name: "Problem Solving", family: "Soft Skills", projects: ["AERO", "TrustForge AI", "SignalScope", "DailyHands"] },
  { id: "teamwork", number: 25, symbol: "Tw", name: "Teamwork", family: "Soft Skills", projects: [] },
  { id: "leadership", number: 26, symbol: "Ld", name: "Leadership", family: "Soft Skills", projects: [] },
  { id: "communication", number: 27, symbol: "Cm", name: "Communication", family: "Soft Skills", projects: [] },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "aero",
    index: "01",
    title: "AERO",
    kicker: "AI-Powered Bicycle Demand Prediction Platform",
    description:
      "Developed an AI-powered bicycle demand prediction and mobility intelligence platform using the UCI Bike Sharing dataset containing 17,379 hourly records.",
    features: [
      "Chronological 80:20 training & testing splits",
      "Temporal integrity preservation",
      "Prediction & visualization components",
      "Actionable mobility insights from historical data",
    ],
    tech: ["Python", "Machine Learning", "Pandas", "Data Preprocessing"],
  },
  {
    id: "trustforge",
    index: "02",
    title: "TrustForge AI",
    kicker: "Multi-Module Digital Fraud & Manipulated Media Detection",
    description:
      "Developed a multi-module AI-powered platform for detecting digital fraud and manipulated media, integrating a React + Vite frontend with a FastAPI backend.",
    features: [
      "Six ML modules: banking scams, fake recruitment, video deepfakes, APK classification, romance scams, voice cloning",
      "Serialized model-training pipelines",
      "JSON evaluation reports",
      "Documented evaluation: 4 modules at 100% on real datasets; APK ~37%",
    ],
    tech: ["React.js", "FastAPI", "Python", "Machine Learning"],
  },
  {
    id: "signalscope",
    index: "03",
    title: "SignalScope",
    kicker: "Visual Analysis Platform",
    description:
      "Developed an interactive platform exploring the detection of synthetic and authentic visual media through a structured image-analysis workflow.",
    features: [
      "Five-stage pipeline: Pre-processing, Visual Analysis, Signal Extraction, Confidence Calibration, Evidence Localization",
      "Responsive Scan and History interfaces",
      "Animated visualizations & local history storage",
      "Liquid Glass-inspired UI with TanStack Router & Bun",
    ],
    tech: ["React.js", "REST APIs", "JavaScript", "CSS"],
    github: "https://github.com/tishabagaria1810/SignalScope",
  },
  {
    id: "dailyhands",
    index: "04",
    title: "DailyHands",
    kicker: "Labour Allocation and Management Platform",
    description:
      "Developed a role-based web platform connecting contractors and agencies with available labourers for streamlined workforce allocation.",
    features: [
      "Role-based contractor, agency & labourer flows",
      "Location-based matching",
      "OTP verification workflow",
      "Interactive dashboard features",
    ],
    tech: ["Python", "Flask", "SQLite", "Bootstrap"],
    github: "https://github.com/tishabagaria1810/DailyHands_",
  },
];
