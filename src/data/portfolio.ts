// =====================================================
// SAURABH TIWARI — PORTFOLIO DATA
// Central configuration for portfolio content
// =====================================================

export const portfolio = {
  // =====================================================
  // PERSONAL INFORMATION
  // =====================================================

  name: "Saurabh Tiwari",

  initials: "ST",

  role: "AI/ML Engineering & Full-Stack Development",

  tagline: "Building what matters.",

  rolesCycle: [
    "AI/ML Developer",
    "Full-Stack Developer",
    "LLM Application Builder",
    "Machine Learning Enthusiast",
    "SIH 2026 Finalist",
  ],

  email: "saurabh.tiwari.techdev@gmail.com",

  phone: "",

  location: "Kanpur, Uttar Pradesh, India",

  timezone: "IST (UTC+5:30)",

  github: "https://github.com/Saurabh-Tiwari05",

  linkedin: "https://www.linkedin.com/in/saurabh-tiwari05/",

  leetcode: "https://leetcode.com/u/SaurabhTiwari_01/",

  hackerrank: "https://www.hackerrank.com/profile/saurabhtiwari_01",

  instagram: "https://www.instagram.com/itz.saurabhtiwari/",

  resumePath: "/resume/Saurabh_Tiwari_Resume.pdf",

  bookingUrl: "mailto:saurabh.tiwari.techdev@gmail.com",

  profileImage: "/images/saurabh/hero-portrait-4.webp",

  // Add the actual deployed URL after deployment
  websiteUrl: "https://saurabhtiwari-techdev.vercel.app/",

  // =====================================================
  // ABOUT ME
  // =====================================================

  bio: `Computer Science undergraduate at PSIT Kanpur, focused on AI/ML and Full-Stack Engineering. I build intelligent applications, explore LLM and RAG systems, and turn complex problems into practical software solutions.`,

  motto: "Understand the problem. Engineer the solution.",

  philosophy:
    "Technology creates value when intelligent systems turn complex problems into practical solutions.",

  // =====================================================
  // CURRENT FOCUS
  // Reserved for the redesigned hero section
  // =====================================================

  currentFocus: {
    project: "RepoMind",

    title: "AI-Powered Codebase Intelligence",

    description:
      "Exploring semantic code retrieval, repository intelligence and RAG-based software analysis.",

    status: "In Development",

    technologies: ["Python", "FastAPI", "RAG", "pgvector", "React"],
  },

  // =====================================================
  // QUICK FACTS & STATISTICS
  // =====================================================

  funFacts: [
    "Smart India Hackathon 2026 Finalist",

    "ProTech 2024 Finalist",

    "Amazon Challenge 2026 · Overall Rank 1784",

    "LeetCode 1700+ rating · Top 5,000 in four contests",

    "500+ DSA problems solved · 5-star HackerRank Problem Solving",
  ],

  // Preserve ordering for existing components
  stats: [
    {
      label: "DSA Problems",
      value: "500+",
    },
    {
      label: "LeetCode Rating",
      value: "1700+",
    },
    {
      label: "HackerRank",
      value: "5★",
    },
  ],

  // =====================================================
  // FEATURE FLAGS
  // =====================================================

  features: {
    services: false,
    photography: false,
    sports: false,
    testimonials: false,
    showPhone: false,
  },

  // =====================================================
  // CURRENT NAVIGATION
  // Retained for existing NavbarEditorial compatibility
  // =====================================================

  nav: [
    {
      label: "Projects",
      href: "#projects",
    },
    {
      label: "Skills",
      href: "#process",
    },
    {
      label: "Education",
      href: "#education",
    },
    {
      label: "Contact",
      href: "#contact",
    },
  ],

  // =====================================================
  // FUTURE GROUPED NAVIGATION
  // Used after the navbar redesign
  // =====================================================

  navigation: [
    {
      label: "About",
      type: "dropdown",

      children: [
        {
          label: "About Me",
          href: "/#about",
          description: "Introduction and engineering interests",
          icon: "user",
        },
        {
          label: "Skills & Workflow",
          href: "/#process",
          description: "Technologies and engineering process",
          icon: "layers",
        },
        {
          label: "Education",
          href: "/#education",
          description: "Academic background and learning journey",
          icon: "graduation",
        },
        {
          label: "Certifications",
          href: "/#certifications",
          description: "Technical coursework and credentials",
          icon: "award",
        },
      ],
    },

    {
      label: "Work",
      type: "dropdown",

      children: [
        {
          label: "Selected Projects",
          href: "/#projects",
          description: "Featured AI and software engineering projects",
          icon: "code",
        },
        {
          label: "Achievements & Hackathons",
          href: "/#hackathons",
          description: "Competitions and technical milestones",
          icon: "trophy",
        },
        {
          label: "Project Archive",
          href: "/archive",
          description: "Explore the complete project collection",
          icon: "folder",
        },
      ],
    },

    {
      label: "Services",
      type: "link",
      href: "/#services",
      enabled: false,
    },

    {
      label: "Let's Talk",
      type: "cta",
      href: "/#contact",
      enabled: true,
    },
  ],

  // =====================================================
  // SOCIAL PROFILES
  // =====================================================

  social: [
    {
      name: "GitHub",
      url: "https://github.com/Saurabh-Tiwari05",
      icon: "github",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/saurabh-tiwari05/",
      icon: "linkedin",
    },
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/SaurabhTiwari_01/",
      icon: "leetcode",
    },
    {
      name: "HackerRank",
      url: "https://www.hackerrank.com/profile/saurabhtiwari_01",
      icon: "hackerrank",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/itz.saurabhtiwari/",
      icon: "instagram",
    },
  ],

  // =====================================================
  // CORE ENGINEERING DOMAINS
  // =====================================================

  pillars: [
    {
      title: "APPLIED AI & MACHINE LEARNING",

      desc: "Machine learning, deep learning and explainable AI for intelligent, practical applications.",
    },
    {
      title: "LLM & RAG SYSTEMS",

      desc: "LLM-powered applications, semantic retrieval, vector indexing and repository intelligence.",
    },
    {
      title: "FULL-STACK ENGINEERING",

      desc: "Responsive interfaces, scalable backend services, REST APIs and database-driven applications.",
    },
  ],

  // =====================================================
  // FUTURE SERVICES
  // Hidden until the Services section is implemented
  // =====================================================

  services: [
    {
      id: "SRV-01",

      title: "AI & Machine Learning",

      subtitle: "Intelligent Software Solutions",

      description:
        "Machine learning applications, predictive systems and explainable AI solutions tailored to practical problems.",

      icon: "brain",

      capabilities: [
        "Classification Models",
        "Predictive Analytics",
        "Data Processing",
        "Explainable AI",
      ],

      enabled: false,
    },

    {
      id: "SRV-02",

      title: "Full-Stack Development",

      subtitle: "End-to-End Web Applications",

      description:
        "Responsive web applications with modern interfaces, backend APIs, authentication and database integration.",

      icon: "code",

      capabilities: [
        "Frontend Development",
        "Backend Development",
        "REST API Integration",
        "Database Design",
      ],

      enabled: false,
    },

    {
      id: "SRV-03",

      title: "LLM & RAG Applications",

      subtitle: "AI-Powered Experiences",

      description:
        "LLM integrations, intelligent assistants and knowledge retrieval applications.",

      icon: "network",

      capabilities: [
        "LLM Integration",
        "Retrieval Augmented Generation",
        "Semantic Search",
        "AI Assistants",
      ],

      enabled: false,
    },
  ],

  // =====================================================
  // ENGINEERING WORKFLOW
  // =====================================================

  process: [
    {
      num: "01",

      title: "RESEARCH & UNDERSTAND",

      desc: "Identify the problem, explore existing approaches and define clear requirements.",
    },
    {
      num: "02",

      title: "DESIGN & ARCHITECT",

      desc: "Plan system architecture, database schemas, API contracts and model workflows.",
    },
    {
      num: "03",

      title: "BUILD & INTEGRATE",

      desc: "Develop frontend interfaces, backend services and intelligent features.",
    },
    {
      num: "04",

      title: "EVALUATE & OPTIMIZE",

      desc: "Test application behavior, evaluate models, debug issues and improve reliability.",
    },
    {
      num: "05",

      title: "DEPLOY & ITERATE",

      desc: "Deploy applications, evaluate feedback and continuously improve the implementation.",
    },
  ],

  // =====================================================
  // TECHNICAL SKILLS
  // =====================================================

  skills: [
    // Programming Languages

    {
      abbr: "PY",
      name: "Python",
      cat: "Language",
      icon: "python",
    },
    {
      abbr: "CP",
      name: "C++",
      cat: "Language",
      icon: "cpp",
    },
    {
      abbr: "JV",
      name: "Java",
      cat: "Language",
      icon: "java",
    },
    {
      abbr: "JS",
      name: "JavaScript",
      cat: "Language",
      icon: "javascript",
    },
    {
      abbr: "TS",
      name: "TypeScript",
      cat: "Language",
      icon: "typescript",
    },
    {
      abbr: "SQ",
      name: "SQL",
      cat: "Language",
      icon: "sql",
    },
    {
      abbr: "C",
      name: "C",
      cat: "Language",
      icon: "c",
    },

    // Artificial Intelligence

    {
      abbr: "ML",
      name: "Machine Learning",
      cat: "AI / ML",
      icon: "ml",
    },
    {
      abbr: "DL",
      name: "Deep Learning",
      cat: "AI / ML",
      icon: "dl",
    },
    {
      abbr: "XA",
      name: "Explainable AI",
      cat: "AI / ML",
      icon: "xai",
    },
    {
      abbr: "LL",
      name: "LLM Applications",
      cat: "AI / ML",
      icon: "llm",
    },
    {
      abbr: "RG",
      name: "RAG",
      cat: "AI / ML",
      icon: "rag",
    },
    {
      abbr: "GE",
      name: "Gemini API",
      cat: "AI / LLM",
      icon: "gemini",
    },

    // Data Science

    {
      abbr: "NP",
      name: "NumPy",
      cat: "Data Science",
      icon: "numpy",
    },
    {
      abbr: "PD",
      name: "Pandas",
      cat: "Data Science",
      icon: "pandas",
    },
    {
      abbr: "SK",
      name: "Scikit-learn",
      cat: "Data Science",
      icon: "sklearn",
    },
    {
      abbr: "MP",
      name: "Matplotlib",
      cat: "Data Science",
      icon: "matplotlib",
    },

    // Frontend Development

    {
      abbr: "RE",
      name: "React",
      cat: "Frontend",
      icon: "react",
    },
    {
      abbr: "RX",
      name: "Redux",
      cat: "Frontend",
      icon: "redux",
    },
    {
      abbr: "HT",
      name: "HTML5",
      cat: "Frontend",
      icon: "html",
    },
    {
      abbr: "CS",
      name: "CSS3",
      cat: "Styling",
      icon: "css",
    },
    {
      abbr: "TW",
      name: "Tailwind CSS",
      cat: "Styling",
      icon: "tailwind",
    },

    // Backend Development

    {
      abbr: "FA",
      name: "FastAPI",
      cat: "Backend",
      icon: "fastapi",
    },
    {
      abbr: "FL",
      name: "Flask",
      cat: "Backend",
      icon: "flask",
    },
    {
      abbr: "ND",
      name: "Node.js",
      cat: "Backend",
      icon: "nodejs",
    },
    {
      abbr: "EX",
      name: "Express.js",
      cat: "Backend",
      icon: "express",
    },
    {
      abbr: "SB",
      name: "Spring Boot",
      cat: "Backend",
      icon: "spring",
    },
    {
      abbr: "AP",
      name: "REST APIs",
      cat: "Backend",
      icon: "api",
    },

    // Databases

    {
      abbr: "MY",
      name: "MySQL",
      cat: "Database",
      icon: "mysql",
    },
    {
      abbr: "PG",
      name: "PostgreSQL",
      cat: "Database",
      icon: "postgresql",
    },
    {
      abbr: "MG",
      name: "MongoDB",
      cat: "Database",
      icon: "mongodb",
    },

    // Developer Tools & Platforms

    {
      abbr: "GT",
      name: "Git / GitHub",
      cat: "Tools",
      icon: "github",
    },
    {
      abbr: "DK",
      name: "Docker",
      cat: "Tools",
      icon: "docker",
    },
    {
      abbr: "AW",
      name: "AWS",
      cat: "Cloud",
      icon: "aws",
    },
    {
      abbr: "KG",
      name: "Kaggle",
      cat: "Tools",
      icon: "kaggle",
    },
    {
      abbr: "HF",
      name: "Hugging Face",
      cat: "AI Tools",
      icon: "huggingface",
    },

    // Computer Science Fundamentals

    {
      abbr: "DS",
      name: "Data Structures & Algorithms",
      cat: "Core CS",
      icon: "dsa",
    },
    {
      abbr: "DB",
      name: "DBMS",
      cat: "Core CS",
      icon: "dbms",
    },
    {
      abbr: "OS",
      name: "Operating Systems",
      cat: "Core CS",
      icon: "os",
    },
  ],

  // =====================================================
  // EDUCATION
  // =====================================================

  education: {
    college: {
      name: "PSIT",

      fullName: "Pranveer Singh Institute of Technology",

      short: "PSIT Kanpur",

      degree: "B.Tech Computer Science & Engineering",

      period: "2024 — 2028",

      detail: "Computer Science & Engineering · CGPA 7.85/10",

      location: "Kanpur, Uttar Pradesh",

      image: "",

      cgpa: "7.85",

      milestones: [
        {
          title: "1st Year",

          period: "2024 — 2025",

          description:
            "Programming fundamentals, problem-solving and web development. Developed Jeevan Setu, a hospital management system.",
        },
        {
          title: "2nd Year",

          period: "2025 — 2026",

          description:
            "Expanded into full-stack development, machine learning and software engineering.",
        },
        {
          title: "3rd Year",

          period: "2026 — Present",

          description:
            "Exploring applied AI, explainable ML, LLM applications and RAG-based systems.",

          current: true,
        },
        {
          title: "4th Year",

          period: "2027 — 2028",

          description:
            "Upcoming graduation and continued specialization in software engineering and applied AI.",

          upcoming: true,
        },
      ],
    },

    school: {
      name: "Shri Ram Public School, Kanpur",

      short: "Shri Ram Public School",

      period: "",

      location: "Kanpur, Uttar Pradesh",

      image: "",

      details: [
        "Central Board of Secondary Education (CBSE)",
        "Class X — 87.8%",
        "Class XII — 79.6%",
      ],

      milestones: [
        {
          title: "Class X — CBSE",

          period: "",

          grade: "87.8%",

          description:
            "Completed secondary education under the CBSE curriculum.",

          badge: "",
        },
        {
          title: "Class XII — CBSE",

          period: "",

          grade: "79.6%",

          description:
            "Completed senior secondary education before pursuing Computer Science and Engineering.",

          badge: "",
        },
      ],
    },
  },

  // =====================================================
  // PROFESSIONAL EXPERIENCE
  // =====================================================

  experience: [] as {
    period: string;
    badge: string;
    title: string;
    role: string;
    logo: string;
    logoBg: string;
    desc: string;
    tags: string[];
  }[],

  // =====================================================
  // ACHIEVEMENTS
  // Existing archive compatibility
  // =====================================================

  achievements: [
    "Finalist — Smart India Hackathon 2026",

    "Overall Rank 1784 — Amazon Challenge 2026",

    "Finalist — ProTech 2024",

    "Participated in Tech Expo 2026",

    "1700+ competitive programming rating on LeetCode",

    "Ranked among the top 5,000 participants in four LeetCode contests",

    "Solved 500+ Data Structures and Algorithms problems",

    "5-star Problem Solving on HackerRank",
  ],

  // =====================================================
  // STRUCTURED CODING ACHIEVEMENTS
  // For the redesigned achievements dashboard
  // =====================================================

  codingAchievements: [
    {
      id: "CP-01",

      title: "Problems Solved",

      value: "500+",

      platform: "Problem Solving",

      description: "Data structures and algorithms practice.",

      icon: "code",

      url: "",
    },

    {
      id: "CP-02",

      title: "Competitive Rating",

      value: "1700+",

      platform: "LeetCode",

      description: "Rated competitive programming contests.",

      icon: "chart",

      url: "https://leetcode.com/u/SaurabhTiwari_01/",
    },

    {
      id: "CP-03",

      title: "Contest Rankings",

      value: "Top 5,000",

      platform: "LeetCode",

      description: "Ranked among the top 5,000 participants in four contests.",

      icon: "trophy",

      url: "https://leetcode.com/u/SaurabhTiwari_01/",
    },

    {
      id: "CP-04",

      title: "Problem Solving",

      value: "5★",

      platform: "HackerRank",

      description: "Earned a 5-star Problem Solving rating.",

      icon: "star",

      url: "https://www.hackerrank.com/profile/saurabhtiwari_01",
    },
  ],

  // =====================================================
  // CERTIFICATIONS & CONTINUOUS LEARNING
  // =====================================================

  certifications: [
    {
      id: "CERT-01",

      name: "Developing Front-End Apps with React",

      issuer: "IBM",

      platform: "Coursera",

      category: "Frontend Development",

      group: "Development",

      year: "2026",

      date: "May 26, 2026",

      credentialId: "ZKYAFQ6UZBUL",

      credentialUrl: "https://coursera.org/verify/ZKYAFQ6UZBUL",

      image: "",

      pdf: "/certificates/ibm-react.pdf",

      skills: ["React", "Frontend Development"],
    },

    {
      id: "CERT-02",

      name: "Introduction to HTML, CSS, & JavaScript",

      issuer: "IBM",

      platform: "Coursera",

      category: "Web Development",

      group: "Development",

      year: "2026",

      date: "March 13, 2026",

      credentialId: "27YS54HS0FJ8",

      credentialUrl: "https://coursera.org/verify/27YS54HS0FJ8",

      image: "",

      pdf: "/certificates/ibm-html-css-js.pdf",

      skills: ["HTML", "CSS", "JavaScript", "Web Development"],
    },

    {
      id: "CERT-03",

      name: "Introduction to Generative AI",

      issuer: "Google Cloud",

      platform: "Coursera",

      category: "Artificial Intelligence",

      group: "AI / ML",

      year: "2025",

      date: "November 19, 2025",

      credentialId: "P4IPO978W4WG",

      credentialUrl: "https://coursera.org/verify/P4IPO978W4WG",

      image: "",

      pdf: "/certificates/google-cloud-genai.pdf",

      skills: ["Generative AI", "Artificial Intelligence"],
    },

    {
      id: "CERT-04",

      name: "Introduction to Software Engineering",

      issuer: "IBM",

      platform: "Coursera",

      category: "Software Engineering",

      group: "Engineering",

      year: "2025",

      date: "November 13, 2025",

      credentialId: "QJYE8XVMRAYV",

      credentialUrl: "https://coursera.org/verify/QJYE8XVMRAYV",

      image: "",

      pdf: "/certificates/ibm-software-engineering.pdf",

      skills: ["Software Engineering", "Software Development"],
    },

    // Add NPTEL certificate here after confirming
    // the course title, date, score and credential details.
  ],

  // =====================================================
  // PROJECT DISPLAY CONFIGURATION
  // =====================================================

  featuredProjectIds: ["01", "02", "03", "04"],

  // =====================================================
  // FEATURED PROJECTS
  // =====================================================

  projectsFeatured: [
    {
      id: "01",

      badge: "MACHINE LEARNING · XAI",

      lang: "PYTHON · SCIKIT-LEARN · CNN",

      snippet: "ML / DL · Hybrid Classification",

      title: "ZeroPhish",

      subtitle: "Hybrid & Explainable Zero-Day Phishing Detection",

      desc: "A hybrid phishing detection system combining Random Forest, Logistic Regression and character-level CNN models with URL intelligence, HTML/DOM analysis and brand impersonation signals. Designed with explainable AI for threat classification and risk scoring.",

      category: "AI / ML",

      status: "",

      image: "/images/projects/zerophish.webp",

      tags: [
        "Python",
        "Scikit-learn",
        "Machine Learning",
        "CNN",
        "Explainable AI",
      ],

      live: "",

      github:
        "https://github.com/Saurabh-Tiwari05/PhishGuard--A-phishing-detection-system",
    },

    {
      id: "02",

      badge: "IN DEVELOPMENT",

      lang: "PYTHON · FASTAPI · RAG",

      snippet: "RAG · Repository Intelligence",

      title: "RepoMind",

      subtitle: "AI-Powered Codebase Intelligence",

      desc: "A RAG-based repository intelligence platform for natural-language code exploration. Designed around repository ingestion, AST parsing, semantic chunking, vector indexing and hybrid retrieval, with planned dependency graphs and change-impact analysis.",

      category: "AI / ML",

      status: "In Development",

      image: "/images/projects/repomind.webp",

      tags: [
        "Python",
        "FastAPI",
        "RAG",
        "pgvector",
        "Redis",
        "Celery",
        "React",
        "TypeScript",
      ],

      live: "",

      github: "https://github.com/Saurabh-Tiwari05/RepoMind",
    },

    {
      id: "03",

      badge: "GENERATIVE AI · FULL-STACK",

      lang: "REACT · NODE.JS · GEMINI",

      snippet: "LLM · Interview Intelligence",

      title: "HireReady",

      subtitle: "LLM-Powered Interview Coach",

      desc: "An intelligent interview preparation platform featuring resume-conditioned questions, dynamic follow-ups, voice interviews and automated evaluation. Includes persistent interview history, REST APIs, JWT authentication and Google OAuth.",

      category: "AI / ML",

      status: "",

      image: "/images/projects/hireready.webp",

      tags: ["Gemini API", "React", "Node.js", "Express.js", "MongoDB", "JWT"],

      live: "",

      github: "https://github.com/Saurabh-Tiwari05/HireReady-AI",
    },
  ],

  // =====================================================
  // ADDITIONAL PROJECTS
  // =====================================================

  projectsSecondary: [
    {
      id: "04",

      title: "Jeevan Setu",

      subtitle: "Hospital Management System",

      desc: "A full-stack hospital management portal with role-based access for patients, doctors and administrators. Supports appointment booking, status management, backend validation and relational database operations.",

      category: "Full-Stack",

      status: "",

      image: "/images/projects/jeevansetu.webp",

      tags: ["Python", "React", "MySQL", "JavaScript", "REST APIs"],

      live: "",

      github: "https://github.com/Saurabh-Tiwari05/JeevanSetu",
    },

    {
      id: "05",

      title: "Beauty Products E-commerce",

      subtitle: "Women's Beauty Products Store",

      desc: "An e-commerce website focused on women's beauty products.",

      category: "E-commerce",

      status: "",

      image: "",

      tags: ["E-commerce", "Web Development"],

      live: "",

      github: "",
    },

    {
      id: "06",

      title: "Plants E-commerce",

      subtitle: "Online Plant Store",

      desc: "An e-commerce website focused on plants.",

      category: "E-commerce",

      status: "",

      image: "",

      tags: ["E-commerce", "Web Development"],

      live: "",

      github: "",
    },

    // Add Vayu Index after confirming its
    // features, technologies and project details.
  ],

  // =====================================================
  // HACKATHONS, COMPETITIONS & EXHIBITIONS
  // =====================================================

  hackathons: [
    {
      id: "EVT-01",

      name: "Smart India Hackathon 2026",

      org: "Smart India Hackathon",

      category: "National Innovation Hackathon",

      venue: "",

      date: "2026",

      role: "Finalist",

      contribution: "",

      project: "",

      problemStatement: "",

      desc: "Reached the finalist stage of Smart India Hackathon 2026, a national-level innovation and problem-solving hackathon.",

      tags: ["SIH 2026", "Innovation", "Hackathon", "Finalist"],

      image: "",

      certificate: "",

      projectUrl: "",

      badge: "FINALIST",

      result: null,

      team: [],

      institution: "",
    },

    {
      id: "EVT-02",

      name: "Amazon Challenge 2026",

      org: "",

      category: "Technology & Problem-Solving Challenge",

      venue: "",

      date: "2026",

      role: "Team Participant",

      contribution: "",

      project: "",

      problemStatement: "",

      desc: "Represented PSIT Kanpur as part of a four-member team, securing an overall rank of 1784 with a score of 0.971008.",

      tags: [
        "Problem Solving",
        "Team Collaboration",
        "Competition",
        "Amazon Challenge",
      ],

      image: "",

      certificate: "",

      projectUrl: "",

      badge: "RANK 1784",

      result: {
        rank: 1784,
        score: "0.971008",
        teamSize: 4,
      },

      team: [
        "Saurabh Tiwari",
        "Aradhy Bajpai",
        "Samarth Sharma",
        "Sajal Sharma",
      ],

      institution: "Pranveer Singh Institute of Technology, Kanpur",
    },

    {
      id: "EVT-03",

      name: "Tech Expo 2026",

      org: "",

      category: "Technology Exhibition",

      venue: "",

      date: "2026",

      role: "Participant",

      contribution: "",

      project: "",

      problemStatement: "",

      desc: "Participated in Tech Expo 2026, a technology exhibition and project showcase.",

      tags: ["Technology", "Project Showcase", "Innovation"],

      image: "",

      certificate: "",

      projectUrl: "",

      badge: "PARTICIPANT",

      result: null,

      team: [],

      institution: "",
    },

    {
      id: "EVT-04",

      name: "ProTech 2024",

      org: "",

      category: "Technical Innovation Competition",

      venue: "",

      date: "2024",

      role: "Finalist",

      contribution: "",

      project: "",

      problemStatement: "",

      desc: "Reached the finalist stage of ProTech 2024, a technical competition focused on innovation.",

      tags: ["Technical Competition", "Innovation", "Finalist"],

      image: "",

      certificate: "",

      projectUrl: "",

      badge: "FINALIST",

      result: null,

      team: [],

      institution: "",
    },
  ],

  // =====================================================
  // TESTIMONIALS
  // =====================================================

  testimonials: [] as {
    id: string;
    name: string;
    role: string;
    quote: string;
  }[],

  // =====================================================
  // GITHUB PROFILE
  // =====================================================

  githubStats: {
    username: "Saurabh-Tiwari05",

    commits: "—",

    stars: "—",

    prs: "—",

    repos: "—",

    avatar: "https://github.com/Saurabh-Tiwari05.png",

    bio: "Computer Science undergraduate · AI/ML & Full-Stack Development · SIH 2026 Finalist",
  },

  // =====================================================
  // CONTACT CONFIGURATION
  // For the redesigned contact section
  // =====================================================

  contact: {
    heading: "Let's build something meaningful.",

    description:
      "Open to internship opportunities, technical collaborations and conversations about software and AI.",

    preferredMethod: "Email",

    showPhone: false,

    topics: [
      "Internship Opportunity",
      "Project Collaboration",
      "AI / ML Development",
      "Full-Stack Development",
      "General Inquiry",
    ],
  },

  // =====================================================
  // LEGACY COMPATIBILITY
  // Retained until unused components are fully removed
  // =====================================================

  sportsAchievements: [] as {
    title: string;
    org: string;
    period: string;
    desc: string;
    badge: string;
  }[],

  sportsCertificates: [] as {
    name: string;
    image: string;
    label: string;
  }[],

  photography: {
    title: "",
    subtitle: "",
    quote: {
      text: "",
      author: "",
    },
  },

  projects: [],

  skillCategories: [],

  schoolCertificates: [],

  skillCertificates: [],
};

// =====================================================
// REUSABLE TYPES
// =====================================================

export type PortfolioData = typeof portfolio;

export type PortfolioSkill = (typeof portfolio.skills)[number];

export type PortfolioProject =
  | (typeof portfolio.projectsFeatured)[number]
  | (typeof portfolio.projectsSecondary)[number];

export type PortfolioCertificate = (typeof portfolio.certifications)[number];

export type PortfolioHackathon = (typeof portfolio.hackathons)[number];

export type PortfolioService = (typeof portfolio.services)[number];

export type PortfolioCodingAchievement =
  (typeof portfolio.codingAchievements)[number];
