export const config = {
    developer: {
        name: "Rayhaan",
        fullName: "Rayhaan Shaikh",
        title: "Full Stack Developer",
        description: "Full-stack engineer crafting scalable web applications, clinical AI platforms, and open-source systems. Focused on performance, resilient architecture, and intuitive human experiences."
    },
    social: {
        github: "dreynox",
        email: "rayhaan.atwork@gmail.com",
        location: "Pune, India"
    },
    about: {
        title: "About Me",
        description: "Computer Science & Engineering student at Vishwakarma University, Pune. I specialize in building modern, high-performance web applications with Python, FastAPI, React, Node.js, and cutting-edge cloud architectures. Active open-source contributor with 20+ production PRs merged across high-impact repositories."
    },
    experiences: [
        {
            position: "Open Source Contributor",
            company: "GirlScript Summer of Code (GSSoC '26)",
            period: "2026",
            location: "Remote",
            description: "Shipped 20+ merged pull requests across 5+ production repositories, focusing on API schema stability, session authentication, and frontend performance optimizations.",
            responsibilities: [
                "Resolved authorization and sorting issues on DoubtDesk voting and insights flows",
                "Implemented salary-insights features and schema validation on Pathfinder-AI",
                "Hardened security posture on Rezumix with strict session validation across GET routes",
                "Optimized game physics, loops, and collision mechanics on 100 Days 100 Web Projects"
            ],
            technologies: ["JavaScript", "TypeScript", "React", "Node.js", "Git", "Security"]
        },
        {
            position: "Lead Full-Stack Developer",
            company: "Smart India Hackathon (SIH 2026)",
            period: "2026",
            location: "Pune, India",
            description: "Engineered MediKiosk for the Ministry of Ayush (PS: SIH26047) and ScholarSetu for the Ministry of Tribal Affairs (PS: SIH26238).",
            responsibilities: [
                "Developed conversational AI patient case-taking pipeline compliant with ABDM/FHIR standards",
                "Built modular Python FastAPI backend services with Supabase database integrations",
                "Designed automated clinical red-flag triage algorithms for pre-consultation summaries"
            ],
            technologies: ["FastAPI", "Python", "TypeScript", "React", "FHIR", "Supabase", "Docker"]
        },
        {
            position: "Google Arcade Champion & CSE Student",
            company: "Vishwakarma University",
            period: "2025 - 2029",
            location: "Pune, India",
            description: "Pursuing undergraduate degree in Computer Science & Engineering. Reached Champion Tier with 95 points in Google Arcade 2026 and completed Google Cloud Study Jams 2025.",
            responsibilities: [
                "Mastering core foundations in Algorithms, Systems Architecture, and Database Design",
                "Google Arcade 2026 Champion Tier (95 Points via the Facilitator program)",
                "Completed Google Cloud Study Jams 2025 hands-on labs"
            ],
            technologies: ["Python", "C", "C++", "PostgreSQL", "Google Cloud", "Docker"]
        }
    ],
    projects: [
        {
            id: 1,
            title: "SkillSprint (31+ Stars)",
            category: "Full Stack",
            technologies: "Python, FastAPI, React, Docker, PostgreSQL, SQLAlchemy, JWT",
            image: "/images/project-1.webp",
            link: "https://dreynox.github.io/SkillSprint/"
        },
        {
            id: 2,
            title: "MediKiosk (SIH 2026)",
            category: "Healthcare & AI",
            technologies: "TypeScript, Natural Voice AI, ABDM/FHIR, React, Node.js",
            image: "/images/project-2.webp",
            link: "https://github.com/dreynox/MediKiosk"
        },
        {
            id: 3,
            title: "GlucoMitra (ग्लूकोमित्र)",
            category: "Healthcare & Mobile",
            technologies: "TypeScript, React, SVG Analytics, ICMR-NIN Diet Guidelines",
            image: "/images/project-3.webp",
            link: "https://github.com/dreynox/GlucoMitra"
        },
        {
            id: 4,
            title: "Urban Air Quality Intelligence (UAQI)",
            category: "Data & ML",
            technologies: "FastAPI, scikit-learn, Leaflet.js, Chart.js, OpenAQ API",
            image: "/images/project-4.webp",
            link: "https://dreynox.github.io/UAQI-Project/"
        },
        {
            id: 5,
            title: "ScholarSetu-ST",
            category: "Full Stack",
            technologies: "Python, FastAPI, Supabase, Pydantic, PostgreSQL",
            image: "/images/project-5.webp",
            link: "https://github.com/dreynox/ScholarSetu-ST"
        }
    ],
    contact: {
        email: "rayhaan.atwork@gmail.com",
        github: "https://github.com/dreynox",
        linkedin: "https://www.linkedin.com/in/rayhaan-shaikh-a25b67378",
        twitter: "https://x.com/dreynoxdev",
        instagram: "https://instagram.com",
        phone: "+91 9923359395"
    },
    skills: {
        develop: {
            title: "DEVELOP",
            description: "Full-stack development with modern web & cloud technologies",
            details: "Building scalable web applications, RESTful APIs, and distributed systems. Specializing in Python, FastAPI, React, TypeScript, and Docker containerization.",
            tools: ["Python", "FastAPI", "React", "TypeScript", "JavaScript", "Node.js", "Docker", "PostgreSQL", "Google Cloud", "Git"]
        },
        design: {
            title: "SYSTEMS & AI",
            description: "System design, clinical AI tools, and open source",
            details: "Designing resilient database architectures, FHIR/ABDM medical data integrations, and automated developer tooling with deep focus on accessibility and security.",
            tools: ["REST APIs", "Database Design", "FHIR Standards", "Supabase", "Machine Learning", "Figma", "Linux", "CI/CD"]
        }
    }
};
