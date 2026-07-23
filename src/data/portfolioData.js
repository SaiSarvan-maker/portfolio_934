/**
 * Portfolio Content CMS & Structured Data Store
 * Ch Sai Sarvan — AI & Data Science Engineer
 * 
 * Instructions to add/update content:
 * 1. To add a new project, add an entry to the `projects` array below following the established schema.
 * 2. To add a new skill, append to the appropriate section under `skills`.
 * 3. To add certifications or timeline events, update `certifications` or `trajectory`.
 */

export const portfolioData = {
  identity: {
    name: "Ch Sai Sarvan",
    title: "AI & Data Science Engineer",
    positioning: "An AI & Data Science engineering student who transforms curiosity into digital products through code, artificial intelligence, and creative problem solving.",
    shortBio: "Engineering student specializing in AI and Data Science with experience building web applications and AI-powered projects. I combine programming, rapid learning, and creative thinking to develop practical solutions.",
    longStory: [
      "I started as a student who knew almost nothing about programming, but possessed an intense desire to change my future and support my family.",
      "Joining university with the goal of building a high-impact career, I embraced an aggressive self-taught discipline — leveraging free resources, open-source communities, and modern AI tools to accelerate my learning velocity.",
      "Rather than remaining trapped in theoretical concepts, I immediately applied what I learned: crafting independent projects, architecting AI workflows, and building solutions for real-world problems around me.",
      "My journey is an active evolution. I am seeking opportunities where I can grow rapidly, contribute meaningful engineering solutions, and continue transforming bold ideas into production digital products."
    ],
    roles: [
      "AI & Data Science Engineer",
      "Full Stack Web Developer",
      "Product Builder & Tinkerer"
    ],
    education: {
      institution: "Parul University",
      degree: "Bachelor of Technology (B.Tech)",
      branch: "Artificial Intelligence & Data Science",
      status: "Undergraduate Student",
      dates: "2025 – Present"
    },
    location: "India (Open to Remote & Global Relocation)",
    languages: ["English", "Telugu", "Hindi"],
    statusBadge: "Available for High-Impact Roles & Collaborations"
  },

  contact: {
    email: "therogguyhp934@gmail.com",
    phone: "+91 8309399416",
    linkedin: "https://www.linkedin.com/in/the-rog-guy-hp-58301b346/",
    github: "https://github.com/SaiSarvan-maker",
    resumeUrl: null, // Placeholder for resume file (e.g. '/resume.pdf' or external URL)
    resumeAvailable: false // Toggle to show "Resume Available Upon Request" or download button
  },

  skills: {
    programming: [
      { name: "C++", level: "Core Foundations & Problem Solving", tags: ["Data Structures", "Algorithms"] },
      { name: "Python", level: "Data Science & Scripting", tags: ["Automation", "AI APIs", "Pandas"] },
      { name: "JavaScript (ES6+)", level: "Modern Web Engineering", tags: ["Async JS", "DOM", "State"] },
      { name: "HTML5 / CSS3", level: "Semantic Layouts & Styling", tags: ["Responsive", "CSS Variables", "Flex/Grid"] }
    ],
    development: [
      { name: "React", level: "Frontend Component Systems", tags: ["Hooks", "Context", "Vite", "Framer Motion"] },
      { name: "Vite", level: "Build Tooling & Dev Environments", tags: ["HMR", "Bundling", "Modules"] },
      { name: "Node.js", level: "Backend Services & Scripting", tags: ["NPM", "REST APIs", "Runtime"] },
      { name: "Full-Stack Web Dev", level: "End-to-End Application Design", tags: ["Architecture", "State", "UI/UX"] }
    ],
    dataScience: [
      { name: "NumPy", level: "Numerical Computing", tags: ["Vector Operations", "Arrays", "Matrices"] },
      { name: "Pandas", level: "Data Analysis & Manipulation", tags: ["DataFrames", "Cleaning", "Aggregations"] },
      { name: "Data Analysis Foundations", level: "Exploratory Data Processing", tags: ["Insights", "Visualization"] }
    ],
    aiSkills: [
      { name: "AI-Assisted Development", level: "Accelerated Engineering", tags: ["Code Generation", "Debugging", "Refactoring"] },
      { name: "Prompt Engineering", level: "Contextual AI Guidance", tags: ["System Prompts", "Few-Shot", "Agentic Pipelines"] },
      { name: "AI Workflow Design", level: "Product Integration", tags: ["LLM APIs", "Voice Agents", "RAG Concepts"] }
    ],
    tools: [
      { name: "GitHub / Git", level: "Version Control & Collaboration" },
      { name: "VS Code / Cursor", level: "Primary IDE Ecosystem" },
      { name: "Node Ecosystem", level: "Package Management & Scripts" }
    ]
  },

  projects: [
    {
      id: "start-pack",
      title: "START PACK",
      subtitle: "AI-Powered Interactive Student Learning Assistant",
      tagline: "Bridging the gap between passive studying and active, personalized AI mastery.",
      role: "Founder / Lead Developer",
      timeline: "2026",
      featured: true,
      category: "AI & Education",
      problem: "Students frequently struggle with deep conceptual understanding, passive revision cycles, and a lack of immediate, 24/7 personalized academic guidance.",
      thinking: "Designed a multi-modal learning environment combining natural conversational voice, structured flashcards, automated quizzes, and real-time revision analytics to turn studying into an active feedback loop.",
      building: "Architected a modular React application powered by AI APIs for dynamic quiz generation, concept simplification, voice assistant integration, and continuous progress tracking dashboards.",
      outcome: "Prototype developed with full core feature architecture established. Ready for user beta testing.",
      learning: "Gained hands-on experience in prompt optimization, managing asynchronous AI streaming states, and building intuitive user experiences for educational tech.",
      techStack: ["React", "AI APIs", "Web Speech API", "Vite", "CSS3 Design System"],
      metricsPlaceholder: {
        status: "Prototype Active",
        stage: "User Testing Phase",
        keyFeatures: ["AI Tutor", "Voice Assistant", "Smart Flashcards", "Revision Analytics"]
      },
      links: {
        demo: null,
        github: "https://github.com/SaiSarvan-maker",
        paper: null
      }
    },
    {
      id: "finwing",
      title: "FinWing",
      subtitle: "AI-Powered Financial Intelligence & Portfolio Manager Concept",
      tagline: "Autonomous financial tracking, predictive analytics, and smart wealth decision support.",
      role: "Founder / Lead Architect",
      timeline: "2026",
      featured: true,
      category: "FinTech & AI",
      problem: "Modern personal finance tools are often static ledger books that track past spending without providing proactive intelligence or actionable future insights.",
      thinking: "Envisioned an intelligent financial assistant that analyzes portfolio trends, categorizes transactions dynamically, and provides conversational AI financial advisory.",
      building: "Designing an intuitive web interface with interactive visualizations, responsive portfolio analytics, and secure local client-side data state.",
      outcome: "Architectural blueprint and core UI/UX prototypes completed.",
      learning: "Deepened understanding of data structure organization for real-time calculations and modular state management.",
      techStack: ["React", "Data Analysis", "Chart Visualization", "Node.js", "Vanilla CSS"],
      metricsPlaceholder: {
        status: "In Development",
        stage: "Architecture & UI Phase",
        keyFeatures: ["Portfolio Insights", "AI Category Engine", "Expense Forecasting"]
      },
      links: {
        demo: null,
        github: "https://github.com/SaiSarvan-maker",
        paper: null
      }
    },
    {
      id: "jarvis-lite",
      title: "Jarvis Lite",
      subtitle: "Personal AI Desktop & Web Voice Interface",
      tagline: "A hands-free digital co-pilot executing system commands and contextual web queries.",
      role: "Developer",
      timeline: "2025",
      featured: true,
      category: "AI & Voice Interfaces",
      problem: "Interacting with computer interfaces traditional requires heavy manual context switching between search engines, tools, and local utilities.",
      thinking: "Explored natural voice interaction models to trigger computer tasks, retrieve rapid information summaries, and automate routine user workflows.",
      building: "Created a Python & JavaScript utility integrating voice recognition, natural language processing, and local task dispatchers.",
      outcome: "Functional functional prototype executing speech-to-intent queries and automated search tasks.",
      learning: "Mastered practical audio stream processing, intent parser patterns, and low-latency API handling.",
      techStack: ["Python", "JavaScript", "Voice Recognition APIs", "AI Prompt Pipelines"],
      metricsPlaceholder: {
        status: "Prototype Completed",
        stage: "V1 Functional",
        keyFeatures: ["Voice Intent Handler", "Web Synthesis", "Task Automation"]
      },
      links: {
        demo: null,
        github: "https://github.com/SaiSarvan-maker",
        paper: null
      }
    }
  ],

  certifications: [
    {
      title: "Linux Command System Certification",
      issuer: "Red Hat Academy",
      date: "Certified",
      badge: "Red Hat Enterprise System",
      description: "Demonstrated proficiency in Linux terminal operations, system navigation, file permissions, shell environments, and administrative command-line tools."
    },
    {
      title: "Frontend Engineer Certification",
      issuer: "freeCodeCamp",
      date: "Certified",
      badge: "Web Engineering",
      description: "Validated competencies in HTML5, CSS3 layout systems, responsive web design, JavaScript algorithms, and interactive DOM manipulation."
    },
    {
      title: "Full Stack Engineer Certification",
      issuer: "EthnoTech Academy",
      date: "Certified",
      badge: "Full-Stack Development",
      description: "Comprehensive training in end-to-end web software architecture, frontend frameworks, backend API integration, and database fundamentals."
    }
  ],

  trajectory: [
    {
      year: "2025",
      stage: "Student & Explorer",
      title: "The Genesis",
      description: "Discovered passion for software engineering. Embarked on an intense self-directed learning journey utilizing open resources, documentation, and foundational C++ and Python experimentation."
    },
    {
      year: "2025",
      stage: "Learner & Architect",
      title: "AI Integration & Web Mastery",
      description: "Acquired certifications from Red Hat Academy, freeCodeCamp, and EthnoTech. Integrated modern AI development tools into daily workflows to drastically expand project execution velocity."
    },
    {
      year: "2026",
      stage: "Independent Builder",
      title: "Product Ecosystems",
      description: "Architected and built full-scale applications including START PACK, FinWing, and Jarvis Lite. Focused on human-centered AI interface design and data workflows."
    },
    {
      year: "Future Horizon",
      stage: "AI & Software Engineer",
      title: "High-Impact Engineering",
      description: "Targeting high-growth opportunities to engineer scalable AI systems, data products, and full-stack applications that solve critical real-world problems."
    }
  ],

  testimonials: {
    available: false,
    placeholderNotice: "Endorsements & Recommendations Section (Open for future mentor & collaborator testimonials)."
  }
};
