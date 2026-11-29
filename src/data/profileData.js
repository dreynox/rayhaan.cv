export const profileData = {
  name: "Rayhaan Shaikh",
  handle: "dreynox",
  title: "B.Tech Computer Science Student | Full-Stack Web Development | Open Source Contributor",
  taglines: [
    "Full-Stack Web & Systems Developer",
    "Open Source Contributor (20+ Merged PRs)",
    "AI & Healthcare Solutions Builder",
    "Google Arcade Champion (95 Pts)",
    "B.Tech CSE @ Vishwakarma University"
  ],
  phone: "+91 9923359395",
  email: "rayhaan.atwork@gmail.com",
  location: "Pune, Maharashtra, India",
  timezone: "Asia/Kolkata",
  status: "Available for Full-Stack & Engineering Roles",
  avatar: "/rayhaan.jpg",
  githubAvatar: "/avatar.jpg",
  careerObjective: "Computer Science & Engineering student specializing in full-stack web development, scalable cloud architectures, and open-source systems. Proven track record of architecting full-stack platforms, developing AI clinical tools (SIH 2026), and shipping 20+ merged PRs across production repositories.",
  
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/dreynox",
      handle: "github.com/dreynox",
      icon: "Github"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/rayhaan-shaikh-a25b67378",
      handle: "linkedin.com/in/rayhaan-shaikh-a25b67378",
      icon: "Linkedin"
    },
    {
      name: "X (Twitter)",
      url: "https://x.com/dreynoxdev",
      handle: "@dreynoxdev",
      icon: "Twitter"
    },
    {
      name: "Discord",
      url: "https://discord.com/users/892765689302122516",
      handle: "dreynox",
      icon: "MessageSquare"
    },
    {
      name: "Email",
      url: "mailto:rayhaan.atwork@gmail.com",
      handle: "rayhaan.atwork@gmail.com",
      icon: "Mail"
    }
  ],

  achievements: [
    {
      id: "gssoc",
      badge: "Open Source",
      title: "GSSoC 2026 Contributor",
      description: "20+ Pull Requests merged across 5+ production open-source repositories.",
      highlight: "20+ PRs Merged",
      icon: "GitPullRequest",
      color: "from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-400"
    },
    {
      id: "arcade",
      badge: "Google Cloud",
      title: "Google Arcade 2026 Champion",
      description: "Reached Champion Tier with 95 points through the Google Cloud facilitator program.",
      highlight: "Champion Tier (95 Pts)",
      icon: "Trophy",
      color: "from-blue-500/20 to-cyan-500/20 border-blue-500/30 text-blue-400"
    },
    {
      id: "studyjams",
      badge: "Cloud Computing",
      title: "Google Cloud Study Jams 2025",
      description: "Completed comprehensive hands-on labs on Google Cloud Platform & infrastructure.",
      highlight: "Certified Completion",
      icon: "Cloud",
      color: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400"
    },
    {
      id: "sih",
      badge: "National Hackathons",
      title: "SIH 2026 Developer",
      description: "Engineered MediKiosk for Ministry of Ayush and ScholarSetu for Ministry of Tribal Affairs.",
      highlight: "Ministry of Ayush & MoTA",
      icon: "Award",
      color: "from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-400"
    }
  ],

  stats: [
    { label: "GSSoC '26 Merged PRs", value: "20+", icon: "GitPullRequest" },
    { label: "Google Arcade Points", value: "95", icon: "Trophy" },
    { label: "Public Repositories", value: "24+", icon: "GitBranch" },
    { label: "SkillSprint Stars", value: "31+", icon: "Star" }
  ],

  education: [
    {
      level: "Bachelor of Technology (B.Tech)",
      field: "Computer Science & Engineering",
      institution: "Vishwakarma University",
      location: "Pune, India",
      duration: "2025 – 2029",
      score: "Undergraduate (In Progress)",
      badge: "Current"
    },
    {
      level: "12th Higher Secondary Certificate",
      field: "Arts, Commerce & Science",
      institution: "Pragnya Jr. College",
      location: "Pune, India",
      duration: "Completed",
      score: "70%",
      badge: "Higher Secondary"
    },
    {
      level: "10th Secondary School Certificate",
      field: "High School Curriculum",
      institution: "Hillgreen High School & Jr. College",
      location: "Pune, India",
      duration: "Completed",
      score: "81.8%",
      badge: "Secondary School"
    }
  ],

  certifications: [
    {
      title: "Python Fundamentals",
      issuer: "Coursera Project Network",
      tag: "Programming"
    },
    {
      title: "Design Thinking with ChatGPT",
      issuer: "Infosys Springboard",
      tag: "AI & Innovation"
    },
    {
      title: "Machine Learning I",
      issuer: "Columbia+",
      tag: "Machine Learning"
    }
  ],

  inProgressCourses: [
    {
      title: "Full Stack Software Developer",
      provider: "IBM on Coursera",
      status: "In Progress"
    },
    {
      title: "Java",
      provider: "IBM on Coursera",
      status: "In Progress"
    }
  ],

  languages: [
    { name: "Hindi", proficiency: "Native", level: 100 },
    { name: "English", proficiency: "Advanced", level: 85 }
  ],

  interests: ["Full-Stack Systems", "Distributed Cloud", "Open Source", "IoT & Embedded", "Football", "Chess"],

  projects: [
    {
      id: "skillsprint",
      title: "SkillSprint",
      subtitle: "Full-Stack Learning & Competition Platform",
      category: "Full Stack",
      featured: true,
      location: "Pune, India",
      description: "A production full-stack platform for coding practice and competition. Combines a Python FastAPI backend (auth, quizzes, contests, hackathons, messaging, and compiler-related routes) with a modern frontend dashboard for students/admins, profiles, leaderboards, and daily challenges.",
      techStack: ["Python", "FastAPI", "React", "Docker", "PostgreSQL", "SQLAlchemy", "JWT"],
      stars: 31,
      demoUrl: "https://dreynox.github.io/SkillSprint/",
      githubUrl: "https://github.com/dreynox/SkillSprint",
      highlights: [
        "Python backend with robust authentication, contest engines, and messaging",
        "Sandboxed compiler execution environment with real-time feedback",
        "Frontend dashboard with live leaderboards and scheduled competitions",
        "31+ GitHub stars with an active open-source contributor community"
      ]
    },
    {
      id: "medikiosk",
      title: "MediKiosk",
      subtitle: "AI Patient Case-Taking System (SIH 2026)",
      category: "Healthcare & AI",
      featured: true,
      location: "Smart India Hackathon | Ministry of Ayush",
      description: "An AI-assisted clinical case-taking system enabling patients to independently record comprehensive medical histories before doctor consultations through natural voice conversation and guided touchscreens.",
      techStack: ["TypeScript", "Speech AI", "ABDM / FHIR", "React", "Node.js", "Clinical NLP"],
      stars: 1,
      demoUrl: null,
      githubUrl: "https://github.com/dreynox/MediKiosk",
      highlights: [
        "Conversational history-taking via natural voice and touch interaction",
        "Structured clinical data extraction with automated red-flag triage",
        "Compliant with ABDM (Ayushman Bharat Digital Mission) and FHIR standards",
        "Generates physician-ready case summaries before consultation"
      ]
    },
    {
      id: "glucomitra",
      title: "GlucoMitra (ग्लूकोमित्र)",
      subtitle: "Pune-Focused AI Diabetes Lifestyle App",
      category: "Healthcare & AI",
      featured: true,
      location: "Pune, Maharashtra",
      description: "A Maharashtra-first, Pune-focused AI nutrition and lifestyle mobile app for vegetarian households managing pre-diabetes or type 2 diabetes with localized dietary catalogs.",
      techStack: ["TypeScript", "React", "SVG Analytics", "ICMR-NIN Diet Guidelines", "Tailwind CSS"],
      stars: 1,
      demoUrl: null,
      githubUrl: "https://github.com/dreynox/GlucoMitra",
      highlights: [
        "22 curated Maharashtrian dishes (Poha, Jowar Bhakri, Pithla, Matki Usal, Varan-Bhaat)",
        "Household portion guidance measured in familiar katoris, bhakris, and bowls",
        "Interactive SVG glucose rhythm charts tracking fasting and post-meal targets"
      ]
    },
    {
      id: "uaqi",
      title: "Urban Air Quality Intelligence (UAQI)",
      subtitle: "Multi-City Decision-Support Platform",
      category: "Data & ML",
      featured: true,
      location: "ET-AI-2026 Hackathon",
      description: "Multi-city decision-support platform for Indian smart cities (Delhi, Bengaluru, Mumbai) turning raw AQI data into actionable intervention guidance with hyperlocal 72-hour forecasts.",
      techStack: ["JavaScript", "FastAPI", "scikit-learn", "Leaflet.js", "Chart.js", "OpenAQ API"],
      stars: 1,
      demoUrl: "https://dreynox.github.io/UAQI-Project/",
      githubUrl: "https://github.com/dreynox/UAQI-Project",
      highlights: [
        "Interactive geospatial hotspot mapping powered by Leaflet.js",
        "Multi-agent source attribution and 24/48/72-hour hyperlocal forecasting",
        "Prioritized enforcement workflows for smart city administrators"
      ]
    },
    {
      id: "scholarsetu",
      title: "ScholarSetu-ST",
      subtitle: "Unified Scholarship Platform (SIH 2026)",
      category: "Full Stack",
      featured: false,
      location: "Ministry of Tribal Affairs",
      description: "Unified scholarship web & mobile application for tribal students (SIH26238) providing transparent application tracking, eligibility checks, and verification workflows.",
      techStack: ["Python", "FastAPI", "Supabase", "Pydantic", "REST APIs", "PostgreSQL"],
      stars: 1,
      demoUrl: null,
      githubUrl: "https://github.com/dreynox/ScholarSetu-ST",
      highlights: [
        "Modular FastAPI backend service with secure role-based access",
        "Supabase cloud database with high-reliability data models",
        "Pydantic validation schemas ensuring rigorous data integrity"
      ]
    }
  ],

  gssocContributions: [
    {
      repo: "DoubtDesk",
      description: "Implemented doubt sorting and resolved authorization flaws across voting and insights flows.",
      tech: "TypeScript / React",
      badge: "Auth & UX"
    },
    {
      repo: "Pathfinder-AI",
      description: "Shipped API endpoints, schema-stability fixes, and industry salary-insights features.",
      tech: "JavaScript / API",
      badge: "Backend & Data"
    },
    {
      repo: "Rezumix",
      description: "Enhanced application security posture with strict session validation across GET routes.",
      tech: "Security & Sessions",
      badge: "Security"
    },
    {
      repo: "100 Days 100 Web Projects",
      description: "Resolved collision issues, optimized game loops, and improved physics responsiveness.",
      tech: "JavaScript / Game Dev",
      badge: "Performance"
    }
  ],

  skillsByCategory: {
    frontend: [
      { name: "React", level: 90, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "JavaScript", level: 92, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "TypeScript", level: 85, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
      { name: "HTML5", level: 95, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS3", level: 92, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "Tailwind CSS", level: 90, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "Expo Go / Mobile", level: 75, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" }
    ],
    backend: [
      { name: "Python", level: 90, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "FastAPI", level: 88, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
      { name: "Node.js", level: 85, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "PostgreSQL", level: 84, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "C & C++", level: 80, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
      { name: "Docker", level: 78, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" }
    ],
    toolsAndSystems: [
      { name: "Git", level: 92, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "GitHub", level: 95, icon: "https://skillicons.dev/icons?i=github" },
      { name: "Google Cloud (GCP)", level: 82, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg" },
      { name: "Arduino IDE", level: 80, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg" },
      { name: "MATLAB Simulink", level: 75, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matlab/matlab-original.svg" },
      { name: "Oracle VirtualBox", level: 80, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" }
    ]
  }
};
