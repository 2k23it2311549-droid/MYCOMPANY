export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetPath(path: string): string {
  return `${BASE_PATH}${path}`;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: "AI & ML" | "Full-Stack" | "Venture";
  services: string;
  year: string;
  color: string;
  accent: string;
  image: string;
  summary: string;
  highlights: string[];
  stack: string[];
  metrics: string;
  link?: string;
}

export const PROFILE = {
  name: "Mohit Yadav",
  shortName: "Mohit",
  venture: "S&M INDUSTRIES",
  roleLine1: "AI Developer & Engineer",
  roleLine2: "Future Founder — S&M INDUSTRIES",
  location: "Kanpur, India",
  timezone: "Asia/Kolkata",
  email: "2k23.it2311549@gmail.com",
  ventureQuote:
    "Every great venture begins as a quiet blueprint. Build relentlessly, ship fearlessly.",
  education: [
    {
      degree: "B.Tech — Information Technology",
      institution: "Pranveer Singh Institute of Technology, Kanpur",
      period: "2023 – 2027",
      score: "CGPA: 6.69 / 10",
    },
    {
      degree: "Intermediate (Class XII)",
      institution: "Delhi Public School, Kanpur",
      period: "Completed",
      score: "83.8%",
    },
    {
      degree: "High School (Class X)",
      institution: "Delhi Public School, Kanpur",
      period: "Completed",
      score: "85%",
    },
  ],
  experience: [
    {
      role: "Trainee Developer Intern",
      company: "Vardhman Group",
      period: "Jan 2026",
      points: [
        "Developed and maintained full-stack web applications using React.js, Node.js, Express.js, and MongoDB with scalable RESTful APIs.",
        "Optimized backend API performance and database queries, reducing response time and improving overall efficiency.",
        "Built reusable frontend components, integrated authentication flows, and shipped production-ready features.",
        "Debugged and resolved application issues to improve system stability and user experience.",
      ],
    },
  ],
  achievements: [
    "Selected for Elevate 2026 Innovation Event — pitched NeuroLens alongside teams from IITs, NITs, and emerging startups.",
    "Solved 260+ Data Structures & Algorithms problems, including 100+ problems on LeetCode.",
    "AI Foundation Certification, Python Certification & DBMS Certification.",
  ],
  skillGroups: [
    {
      title: "AI & Generative Systems",
      items: [
        "Python",
        "Machine Learning",
        "Deep Learning",
        "Generative AI",
        "LLMs",
        "Prompt Engineering",
        "Google Gemini API",
        "OpenAI API",
        "NLP",
        "Hugging Face",
        "TensorFlow",
        "OpenCV",
      ],
    },
    {
      title: "Full-Stack Engineering",
      items: [
        "React.js",
        "Next.js",
        "Node.js",
        "Express.js",
        "Tailwind CSS",
        "RESTful APIs",
        "JWT Auth",
        "HTML5 / CSS3",
      ],
    },
    {
      title: "Data, Cloud & Core",
      items: [
        "MongoDB",
        "SQL",
        "C++",
        "Firebase",
        "Supabase",
        "Vercel",
        "Render",
        "Git & GitHub",
        "Postman",
        "OOP / DBMS / OS",
      ],
    },
  ],
};

export const PROJECTS: Project[] = [
  {
    slug: "neurolens",
    title: "NeuroLens",
    subtitle: "AI Mental Health Monitoring Platform",
    category: "AI & ML",
    services: "AI Architecture & Full-Stack",
    year: "2026",
    color: "#1B1E28",
    accent: "#455CE9",
    image: assetPath("/images/neurolens.jpg"),
    summary:
      "An AI-powered mental health monitoring platform capable of analyzing emotional states from facial expressions, voice input, and text conversations in real time.",
    highlights: [
      "Built an end-to-end multimodal pipeline for collecting user inputs, running ML predictions, and generating structured reports for healthcare professionals.",
      "Integrated TensorFlow & OpenCV models to classify emotional states and visualize trends on interactive dashboards.",
      "Engineered an automated high-risk alert system to notify caregivers or emergency contacts based on predefined thresholds.",
      "Selected for Elevate 2026 Innovation Event and pitched alongside IITs, NITs, and emerging startups.",
    ],
    stack: ["React.js", "Node.js", "Python", "TensorFlow", "OpenCV", "MongoDB"],
    metrics: "Elevate 2026 Finalist",
  },
  {
    slug: "ai-resume-analyzer",
    title: "AI Resume Analyzer",
    subtitle: "ATS Scoring & Gemini Career Engine",
    category: "AI & ML",
    services: "Generative AI & Backend",
    year: "2026",
    color: "#222429",
    accent: "#3B82F6",
    image: assetPath("/images/resume-analyzer.jpg"),
    summary:
      "A full-stack AI-powered Resume Analyzer that compares resumes against job descriptions to generate ATS compatibility scores and tailored improvement roadmaps.",
    highlights: [
      "Integrated the Google Gemini API for personalized feedback on resume content, formatting, keywords, and interview preparation.",
      "Designed scalable MVC RESTful APIs for resume upload, AI processing, report generation, and JWT-secured user management.",
      "Implemented resume parsing, keyword extraction, and job-description matching to surface missing technical skills.",
    ],
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Google Gemini API",
      "JWT",
      "Tailwind CSS",
    ],
    metrics: "Gemini API + MVC",
  },
  {
    slug: "jagriti-bricks",
    title: "Jagriti Bricks",
    subtitle: "Business Platform & Custom Admin CMS",
    category: "Full-Stack",
    services: "Design, Frontend & CMS",
    year: "2025",
    color: "#2E2724",
    accent: "#D97706",
    image: assetPath("/images/jagriti-bricks.jpg"),
    summary:
      "A responsive commercial web platform for a construction materials company, paired with a custom-built admin dashboard for zero-code content management.",
    highlights: [
      "Built a custom admin dashboard enabling the business to manage products, services, banners, and site copy without editing source code.",
      "Architected reusable React components for fast, maintainable scaling across desktop and mobile devices.",
      "Implemented client inquiry workflows, clean routing, and responsive navigation to streamline customer conversions.",
    ],
    stack: ["React.js", "Tailwind CSS", "Node.js", "Vercel"],
    metrics: "Production Live",
  },
  {
    slug: "sm-industries",
    title: "S&M Industries",
    subtitle: "Upcoming AI & Software Venture",
    category: "Venture",
    services: "Entrepreneurial Vision",
    year: "In Making",
    color: "#141517",
    accent: "#455CE9",
    image: assetPath("/images/sm-industries.jpg"),
    summary:
      "A founder-led technology venture in blueprint — S&M INDUSTRIES is my upcoming company focused on building practical AI products, intelligent automation, and scalable digital infrastructure.",
    highlights: [
      "Combining hands-on B.Tech IT engineering with entrepreneurial execution to turn real-world problems into commercial software.",
      "Grounded in lessons from shipping NeuroLens, AI Resume Analyzer, Jagriti Bricks, and interning at Vardhman Group.",
      "Focused on applied Generative AI, developer/business tooling, and high-craft digital experiences.",
    ],
    stack: ["Generative AI", "Agentic Systems", "Full-Stack", "Product Strategy"],
    metrics: "Founder Blueprint",
  },
];

export const SLIDER_HIGHLIGHTS = [
  {
    label: "Elevate 2026",
    title: "NeuroLens Pitch",
    detail: "Presented alongside IITs & NITs",
    bg: "#1B1E28",
    image: assetPath("/images/neurolens.jpg"),
    dark: true,
  },
  {
    label: "Internship",
    title: "Vardhman Group",
    detail: "Trainee Developer Intern · Jan 2026",
    bg: "#1F232B",
    image: assetPath("/images/vardhman-intern.jpg"),
    dark: true,
  },
  {
    label: "Future Venture",
    title: "S&M INDUSTRIES",
    detail: "AI & Software Products in Blueprint",
    bg: "#1C1D20",
    image: assetPath("/images/sm-industries.jpg"),
    dark: true,
  },
  {
    label: "Problem Solving",
    title: "260+ DSA Solved",
    detail: "100+ LeetCode · C++ & Python",
    bg: "#1C1D20",
    image: assetPath("/images/dsa-leetcode.jpg"),
    dark: true,
  },
  {
    label: "Live Client Work",
    title: "Jagriti Bricks",
    detail: "React + Custom Admin Dashboard",
    bg: "#2E2724",
    image: assetPath("/images/jagriti-bricks.jpg"),
    dark: true,
  },
  {
    label: "Generative AI",
    title: "Gemini & LLMs",
    detail: "ATS Engine · Multimodal ML",
    bg: "#23252A",
    image: assetPath("/images/resume-analyzer.jpg"),
    dark: true,
  },
];
