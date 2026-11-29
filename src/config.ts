export const config = {
    developer: {
        name: "Rayhaan",
        fullName: "Rayhaan Shaikh",
        title: "Full-Stack Developer & Systems Builder",
        description: "Computer Science & Engineering student at Vishwakarma University, Pune (SGPA 9.4). Full-stack developer and builder passionate about distributed systems, clinical AI, and engineering high-impact open-source software."
    },
    social: {
        github: "https://github.com/dreynox",
        email: "rayhaan.atwork@gmail.com",
        location: "Pune, Maharashtra, India"
    },
    about: {
        title: "About Me",
        description: "Computer Science & Engineering undergraduate at Vishwakarma University, Pune with a 9.4 First-Year SGPA. I bridge software engineering, system architecture, and practical AI to build high-performance products that solve real-world problems. From proctored assessment platforms and smart healthcare kiosks to electric vehicle battery state-of-charge models, I focus on building robust, complete solutions from concept to deployment."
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
                "Contributed UI components and optimizations to 100 Days 100 Web Projects"
            ],
            technologies: ["JavaScript", "TypeScript", "React", "Node.js", "Git", "Security"]
        },
        {
            position: "Lead Full-Stack Developer",
            company: "Smart India Hackathon (SIH 2026)",
            period: "2026",
            location: "Pune, India",
            description: "Engineered MediKiosk for the Ministry of Ayush (PS: SIH26047) and ScholarSetu-ST for the Ministry of Tribal Affairs (PS: SIH26238).",
            responsibilities: [
                "Developed conversational AI patient case-taking pipeline compliant with ABDM/FHIR standards",
                "Built modular Python FastAPI backend services with Supabase database integrations",
                "Designed automated clinical red-flag triage algorithms for pre-consultation summaries"
            ],
            technologies: ["FastAPI", "Python", "TypeScript", "React", "FHIR", "Supabase", "Docker"]
        },
        {
            position: "1st Place Winner",
            company: "INCOGNITO — IEEE Student Branch, VU",
            period: "2025",
            location: "Pune, India",
            description: "Secured 1st Place with Team Shadow Hunters in the flagship technical treasure hunt organized by the IEEE Student Branch at Vishwakarma University.",
            responsibilities: [
                "Solved complex algorithmic riddles, cryptographic challenges, and technical clues under strict time constraints",
                "Led strategic puzzle breakdown and rapid debugging across distributed problem checkpoints",
                "Demonstrated competitive problem-solving and rapid systems navigation"
            ],
            technologies: ["Algorithms", "Cryptography", "Problem Solving", "Logical Reasoning"]
        },
        {
            position: "Google Arcade Champion & CSE Student",
            company: "Vishwakarma University (SGPA 9.4)",
            period: "2025 - 2029",
            location: "Pune, India",
            description: "B.Tech in Computer Science & Engineering (Second Year). Achieved Google Arcade 2026 Champion Tier (95 Points) and completed Google Cloud Study Jams 2025.",
            responsibilities: [
                "Maintained 9.4 SGPA in First Year with focus on algorithms, logic, and systems foundations",
                "Earned 95 Google Cloud points achieving Champion Tier in the Arcade program",
                "Published twice in The Times of India (School Edition) for creative writing and philosophy"
            ],
            technologies: ["Python", "C", "C++", "PostgreSQL", "Google Cloud", "Docker"]
        }
    ],
    projects: [
        {
            id: 1,
            title: "SkillSprint (31+ Stars)",
            category: "Full-Stack & EdTech",
            technologies: "Python, FastAPI, React, Docker, PostgreSQL, SQLAlchemy, JWT",
            image: "/images/project-1.webp",
            link: "https://dreynox.github.io/SkillSprint/"
        },
        {
            id: 2,
            title: "MediKiosk (SIH 2026)",
            category: "Healthcare & Clinical AI",
            technologies: "FastAPI, React, Natural Voice AI, ABDM/FHIR, Supabase",
            image: "/images/project-2.webp",
            link: "https://github.com/dreynox/MediKiosk"
        },
        {
            id: 3,
            title: "EV Battery SOC Estimation",
            category: "Engineering & Battery Systems",
            technologies: "MATLAB, Simulink, Coulomb Counting, Extended Kalman Filter (EKF)",
            image: "/images/project-3.webp",
            link: "https://github.com/dreynox"
        },
        {
            id: 4,
            title: "Urban Air Quality Intelligence (UAQI)",
            category: "Data & Environmental AI",
            technologies: "FastAPI, scikit-learn, Leaflet.js, Chart.js, OpenAQ API",
            image: "/images/project-4.webp",
            link: "https://dreynox.github.io/UAQI-Project/"
        },
        {
            id: 5,
            title: "ScholarSetu-ST",
            category: "Full-Stack & Public Tech",
            technologies: "Python, FastAPI, Supabase, Pydantic, PostgreSQL, React",
            image: "/images/project-5.webp",
            link: "https://github.com/dreynox/ScholarSetu-ST"
        },
        {
            id: 6,
            title: "GlucoMitra (ग्लूकोमित्र)",
            category: "Healthcare & Mobile",
            technologies: "TypeScript, React, SVG Analytics, ICMR-NIN Diet Guidelines",
            image: "/images/project-6.webp",
            link: "https://github.com/dreynox/GlucoMitra"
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
            title: "DEVELOPMENT",
            description: "Full-stack development, modern web & cloud platforms",
            details: "Engineering end-to-end applications from performant backends with FastAPI and Node.js to reactive web frontends with React and TypeScript. Architecting resilient APIs, SQL/PostgreSQL databases, and containerized Docker environments.",
            tools: ["Python", "FastAPI", "React", "TypeScript", "JavaScript", "Node.js", "Docker", "PostgreSQL", "Google Cloud", "Git"]
        },
        design: {
            title: "SYSTEMS & ENGINEERING",
            description: "System design, MATLAB/Simulink, clinical AI & IoT",
            details: "Designing electric vehicle battery models with MATLAB & Simulink, integrating ABDM/FHIR healthcare standards, building IoT prototypes with Arduino/ESP32, and developing security-hardened backend services.",
            tools: ["MATLAB & Simulink", "System Design", "ABDM / FHIR", "Extended Kalman Filter", "Arduino / ESP32", "Supabase", "Linux", "REST APIs"]
        }
    }
};
