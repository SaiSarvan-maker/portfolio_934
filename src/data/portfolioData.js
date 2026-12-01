/**
 * Portfolio content source of truth.
 * Keep project status and claims evidence-based; update this file as work ships.
 */

export const portfolioData = {
  identity: {
    name: "Challa T Sri Rama Chandra Sai Sarvan",
    displayName: "Sarvan Challa",
    title: "AI & Data Science Undergraduate · Full-Stack Developer",
    positioning: "I build practical software products, explore applied AI, and turn data into useful decisions. My work spans full-stack development, product engineering, data analytics, and early-stage intelligent systems.",
    shortBio: "Second-year B.Tech student in Artificial Intelligence & Data Science at Parul University. I learn by building: shipping web applications, analysing real datasets, testing backend systems, and experimenting with AI-powered workflows.",
    longStory: [
      "I am a second-year B.Tech Artificial Intelligence & Data Science student at Parul University. I am interested in the space where software engineering, data, and intelligent systems meet.",
      "I prefer learning through implementation. I have built and deployed full-stack applications, worked with PostgreSQL-backed APIs, prepared signed Android release builds, and strengthened applications through integration testing and security-focused changes.",
      "My data work includes cleaning and analysing an e-commerce dataset of 99,441 orders, extracting customer and revenue KPIs, and building audit and validation scripts for a logistics dataset. These projects have helped me connect technical work with measurable business questions.",
      "I am continuing to deepen my foundations in Python, data science, software engineering, and agentic AI. I am looking for an internship where I can contribute to real product work, learn from experienced engineers, and take responsibility for meaningful tasks."
    ],
    roles: [
      "AI & Data Science Undergraduate",
      "Full-Stack Developer",
      "Independent Product Builder"
    ],
    education: {
      institution: "Parul University",
      degree: "Bachelor of Technology (B.Tech)",
      branch: "Artificial Intelligence & Data Science",
      status: "Second-year undergraduate",
      dates: "2025 – Present"
    },
    location: "India · Open to remote opportunities",
    languages: ["English", "Telugu", "Hindi"],
    statusBadge: "Open to Software, AI & Data Internships"
  },

  contact: {
    email: "therogguyhp934@gmail.com",
    phone: "+91 8309399416",
    linkedin: "https://www.linkedin.com/in/the-rog-guy-hp-58301b346/",
    github: "https://github.com/SaiSarvan-maker",
    portfolio: "https://saisarvan934.dpdns.org",
    resumeUrl: '/resume.pdf',
    resumeAvailable: true
  },

  proofPoints: [
    { value: "99,441", label: "orders analysed", detail: "E-commerce dataset" },
    { value: "22/22", label: "API tests passed", detail: "Detsbee integration tests" },
    { value: "APK + AAB", label: "signed release builds", detail: "Detsbee Android" }
  ],

  skills: {
    programming: [
      { name: "Python", level: "Data work, scripting, validation and AI integrations", tags: ["Pandas", "Automation", "APIs"] },
      { name: "JavaScript & TypeScript", level: "Application development and frontend logic", tags: ["ES6+", "Async", "TypeScript"] },
      { name: "C++", level: "Programming and data-structures foundations", tags: ["OOP", "DSA", "Problem Solving"] },
      { name: "SQL", level: "Relational data querying and analysis", tags: ["PostgreSQL", "Joins", "Aggregations"] }
    ],
    development: [
      { name: "React", level: "Component-based web application development", tags: ["Hooks", "Vite", "Framer Motion"] },
      { name: "Node.js & REST APIs", level: "Backend integration and application services", tags: ["HTTP", "JSON", "Authentication"] },
      { name: "PostgreSQL & Prisma", level: "Relational data modelling and persistence", tags: ["Schema Design", "Migrations", "Queries"] },
      { name: "React Native / Expo", level: "Mobile application prototyping", tags: ["TypeScript", "Android", "Expo Go"] },
      { name: "Deployment & Version Control", level: "Shipping and maintaining projects", tags: ["Git", "GitHub", "Vercel"] }
    ],
    dataScience: [
      { name: "Pandas", level: "Data cleaning, transformation and feature engineering", tags: ["DataFrames", "Missing Values", "Grouping"] },
      { name: "Exploratory Data Analysis", level: "Investigating datasets and summarising patterns", tags: ["Data Audits", "Validation", "Profiling"] },
      { name: "Business KPI Analysis", level: "Turning transaction data into measurable insights", tags: ["Revenue", "AOV", "Customer Retention"] }
    ],
    aiSkills: [
      { name: "LLM API Integration", level: "Connecting language models to application workflows", tags: ["OpenRouter", "Prompt Design", "Structured Outputs"] },
      { name: "Voice AI Prototyping", level: "Speech capture and transcription experiments", tags: ["faster-whisper", "SoundDevice", "STT"] },
      { name: "Agentic AI", level: "Currently deepening practical foundations", tags: ["Tool Use", "Workflow Design", "LLM Agents"] },
      { name: "Local LLM Experimentation", level: "Running and evaluating models locally", tags: ["Ollama", "Qwen"] }
    ],
    tools: [
      { name: "Git & GitHub" },
      { name: "VS Code / Cursor" },
      { name: "Vercel" },
      { name: "Android Studio / ADB" },
      { name: "Expo" },
      { name: "Ollama" }
    ]
  },

  projects: [
    {
      id: "detsbee",
      title: "Detsbee",
      subtitle: "A full-stack social discovery platform",
      tagline: "A deployed web product with account flows, response collection, and an Android release build.",
      role: "Product Builder · Full-Stack Development",
      timeline: "2026",
      featured: true,
      category: "Full-Stack Product",
      problem: "Detsbee explores a consent-based way for people to learn more about friends and connections through personalised question links and structured responses.",
      thinking: "Built the product around separate web and API applications, PostgreSQL persistence, account authentication, response workflows, and a mobile-friendly experience. Product feedback was used to identify improvements to question organisation, response editing, and response export.",
      building: "Worked across React and TypeScript frontend flows, Node-based API services, PostgreSQL and Prisma data access, authentication, email verification, password reset behaviour, CORS restrictions, and retention logic. Also integrated the web experience into an Android application and configured release signing.",
      outcome: "Deployed the web application to Vercel. Built signed Android APK and AAB release artifacts. Completed a production-readiness pass that included 22/22 API integration tests, successful build and type checks, and an npm audit with zero reported vulnerabilities at the time of the check.",
      learning: "Learned how frontend, backend, database, authentication, deployment, mobile packaging, security controls, and user feedback fit together in a real product lifecycle.",
      techStack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Vercel", "Android"],
      metricsPlaceholder: {
        status: "Web app deployed · Android release builds signed",
        stage: "Production deployment and release preparation",
        keyFeatures: ["Authentication", "Email Verification", "Response Flows", "Android Build"]
      },
      links: {
        demo: "https://detsbee-1.vercel.app/",
        github: null,
        paper: null
      }
    },
    {
      id: "ecommerce-analytics",
      title: "E-commerce Analytics",
      subtitle: "Order, revenue and customer behaviour analysis",
      tagline: "Analysed 99,441 orders to derive revenue, order-value and repeat-customer KPIs.",
      role: "Data Analyst · Project Work",
      timeline: "2026",
      featured: true,
      category: "Data Science & Analytics",
      problem: "Raw transaction data is difficult to interpret without cleaning, consistent metrics, and a structured view of customer and revenue behaviour.",
      thinking: "Created a cleaning and feature-engineering workflow, then calculated business-facing metrics to understand order volume, observed revenue, average order value, unique customers, and repeat purchasing.",
      building: "Used Python and Pandas to clean and transform the dataset, engineer analysis-ready fields, and calculate summary KPIs. The analysis covered 99,441 orders, 112,650 items, 96,096 unique customers, and repeat-customer behaviour.",
      outcome: "Calculated observed revenue of ₹13,591,643.70, average order value of ₹136.68, and 2,997 repeat customers (3.12%). Repeat-customer revenue was ₹778,821.97, representing 5.73% of observed revenue.",
      learning: "Practised data cleaning, feature engineering, aggregation, metric definitions, and translating transaction-level data into concise business findings.",
      techStack: ["Python", "Pandas", "Data Cleaning", "Feature Engineering", "KPI Analysis"],
      metricsPlaceholder: {
        status: "Analysis completed",
        stage: "99,441 orders analysed",
        keyFeatures: ["Revenue Analysis", "AOV", "Repeat Customers", "Customer Metrics"]
      },
      links: { demo: null, github: null, paper: null }
    },
    {
      id: "logilens",
      title: "LogiLens",
      subtitle: "Logistics dataset audit and validation workflow",
      tagline: "Built Python scripts to inspect data quality in a 2,000-row shipment dataset.",
      role: "Data Engineering · Project Work",
      timeline: "2026",
      featured: true,
      category: "Data Engineering",
      problem: "Shipment datasets can contain missing or inconsistent values that undermine later analysis and operational reporting.",
      thinking: "Started with a repeatable audit and validation workflow before attempting downstream analysis, so data issues could be understood explicitly rather than hidden.",
      building: "Worked with a CSV containing 2,000 shipment records and 11 columns. Created and ran Python scripts for data auditing and validation, inspecting schema, shape, and missing-value counts.",
      outcome: "The initial audit identified 32 missing Delivery_Date values and 41 missing Cost values. The audit and validation scripts were executed; this portfolio entry describes that completed stage rather than claiming a finished predictive system.",
      learning: "Strengthened practical experience with dataset inspection, file paths, Python environments, missing-value analysis, and validation-first workflows.",
      techStack: ["Python", "Pandas", "CSV", "Data Auditing", "Data Validation"],
      metricsPlaceholder: {
        status: "Audit and validation stage completed",
        stage: "2,000 rows · 11 columns",
        keyFeatures: ["Schema Audit", "Missing Values", "Validation Scripts"]
      },
      links: { demo: null, github: null, paper: null }
    },
    {
      id: "jarvis-assistant",
      title: "Jarvis Assistant",
      subtitle: "Local voice interaction and AI assistant prototype",
      tagline: "Explored a hands-free assistant using speech capture, local transcription and LLM APIs.",
      role: "Developer · AI Prototyping",
      timeline: "2026",
      featured: true,
      category: "Applied AI & Voice",
      problem: "A voice assistant needs to reliably capture speech, transcribe it, interpret the request, and route it to the right tool or model.",
      thinking: "Built the work as a modular assistant experiment, separating microphone capture, speech-to-text, model access, and task handling so each layer could be tested independently.",
      building: "Set up Python audio capture with SoundDevice at 16 kHz mono and tested faster-whisper transcription on CPU using the base.en model. Integrated an OpenRouter-backed model layer and tested multi-key configuration and service recovery behaviour.",
      outcome: "Successfully recorded and transcribed a test phrase: ‘Hey Jarvis, can you hear me?’ The voice capture and transcription pipeline was tested; broader assistant automation remains an ongoing prototype rather than a finished product.",
      learning: "Gained practical experience with audio sampling, speech recognition, CPU inference, environment configuration, API credits, and failure handling in AI-powered applications.",
      techStack: ["Python", "SoundDevice", "faster-whisper", "OpenRouter", "LLM APIs"],
      metricsPlaceholder: {
        status: "Voice pipeline prototype tested",
        stage: "Speech capture + transcription proof of concept",
        keyFeatures: ["Microphone Input", "Speech-to-Text", "LLM Integration"]
      },
      links: { demo: null, github: null, paper: null }
    },
    {
      id: "finwing",
      title: "FinWing",
      subtitle: "Mobile-first personal finance product concept",
      tagline: "Exploring a minimal finance experience with structured financial insights and a mobile-first interface.",
      role: "Product Concept · Mobile Development",
      timeline: "2026",
      featured: false,
      category: "FinTech & Mobile",
      problem: "Personal finance tools can feel fragmented and overly complex. FinWing explores a focused mobile experience for understanding everyday financial activity.",
      thinking: "The product direction prioritises a mobile-only experience, clear information hierarchy, and a minimal interface. The current work is at an early foundation and prototyping stage.",
      building: "Created an Expo project using the blank TypeScript template and prepared the Android development environment with Android Studio, platform tools, and Expo Go for device testing.",
      outcome: "Initial project scaffolding and development environment are ready. The product is an early-stage concept and should not be interpreted as a completed finance application.",
      learning: "Established a foundation for React Native and Expo development, Android device testing, and mobile product planning.",
      techStack: ["React Native", "Expo", "TypeScript", "Android Studio"],
      metricsPlaceholder: {
        status: "Early-stage concept and scaffold",
        stage: "Mobile foundation prepared",
        keyFeatures: ["Mobile-First UX", "TypeScript", "Expo Setup"]
      },
      links: { demo: null, github: null, paper: null }
    },
    {
      id: "phishshield-ai",
      title: "PhishShield AI",
      subtitle: "Phishing-domain detection concept",
      tagline: "Exploring how domain registration signals can support early identification of suspicious websites.",
      role: "Hackathon Concept · Research",
      timeline: "2026",
      featured: false,
      category: "Cybersecurity & Data",
      problem: "Phishing websites can imitate trusted services. Identifying suspicious domains early requires examining signals beyond the visible page content.",
      thinking: "Explored WHOIS information as one source of domain intelligence that could contribute to a phishing-domain detection workflow.",
      building: "Developed the project direction around WHOIS-based domain inspection and phishing detection for a hackathon context. The available project scope is an early concept, so no model accuracy or production capability is claimed.",
      outcome: "A project concept and problem direction were established. Further implementation and evaluation would be needed before describing it as a working detection system.",
      learning: "Considered how domain registration metadata can be used as one feature source in a broader security classification problem, and why detection systems need careful evaluation.",
      techStack: ["WHOIS", "Domain Intelligence", "Phishing Detection Concepts"],
      metricsPlaceholder: {
        status: "Hackathon concept / early exploration",
        stage: "Problem framing and data-source exploration",
        keyFeatures: ["WHOIS Signals", "Domain Analysis", "Threat Detection"]
      },
      links: { demo: null, github: null, paper: null }
    },
    {
      id: "aegis-ai",
      title: "Aegis AI",
      subtitle: "Adaptive learning and recommendation architecture",
      tagline: "An AI learning-system architecture focused on modelling progress and personalising recommendations.",
      role: "Project Architecture · AI Systems",
      timeline: "2026",
      featured: false,
      category: "AI Systems",
      problem: "A learning platform needs more than static lessons: it should represent learner progress, identify mistakes, and adapt the next learning step.",
      thinking: "Outlined a modular architecture with learner profiles, learner models, recommendation and assessment engines, mistake analysis, and longitudinal analytics.",
      building: "Worked on the system architecture and project repository, organising the concept into distinct components so learner state, assessment results, recommendations, and progress analytics could evolve independently.",
      outcome: "Architecture and repository work were developed and deployed. This entry focuses on the system design and prototype scope rather than claiming a fully validated adaptive-learning product.",
      learning: "Practised decomposing an AI-enabled product into modular services and connecting assessment signals to learner modelling and recommendations.",
      techStack: ["AI Systems Design", "Python", "Data Modelling", "Recommendation Concepts"],
      metricsPlaceholder: {
        status: "Architecture / prototype work",
        stage: "Modular system design",
        keyFeatures: ["Learner Model", "Assessment Engine", "Mistake Analysis"]
      },
      links: { demo: null, github: null, paper: null }
    }
  ],

  certifications: [
    {
      title: "Data Science Internship Completion",
      issuer: "Internwave",
      date: "05 Aug – 05 Oct 2026",
      badge: "Internship · Data Science",
      certificateId: "INT727",
      certificateUrl: "/certificates/internwave-data-science-certificates.pdf#page=1",
      description: "Completed a Data Science internship with Internwave. The certificate recognises problem-solving, communication, creative thinking, work ethic, and willingness to learn."
    },
    {
      title: "Data Science Course Completion",
      issuer: "Internwave",
      date: "05 Aug – 05 Oct 2026",
      badge: "Course · Data Science",
      certificateId: "INT728",
      certificateUrl: "/certificates/internwave-data-science-certificates.pdf#page=2",
      description: "Successfully completed Internwave's Data Science course. The certificate notes an enthusiastic and keen approach to the course."
    },
    {
      title: "Linux Command System Certification",
      issuer: "Red Hat Academy",
      date: "Certified",
      badge: "Linux & Systems",
      description: "Training and assessment covering Linux terminal operations, system navigation, file permissions, shell environments, and command-line tools."
    },
    {
      title: "Frontend Engineer Certification",
      issuer: "freeCodeCamp",
      date: "Certified",
      badge: "Web Development",
      description: "Coursework covering HTML, CSS, responsive web design, JavaScript fundamentals, and interactive web interfaces."
    },
    {
      title: "Full Stack Engineer Certification",
      issuer: "EthnoTech Academy",
      date: "Certified",
      badge: "Full-Stack Development",
      description: "Training in end-to-end web application development, frontend frameworks, backend API integration, and database fundamentals."
    }
  ],

  trajectory: [
    {
      year: "2025",
      stage: "University Foundations",
      title: "Started AI & Data Science",
      description: "Began the B.Tech programme at Parul University and developed foundations in programming, mathematics, and computing."
    },
    {
      year: "2025–26",
      stage: "Independent Builder",
      title: "From Learning to Building",
      description: "Expanded into React, TypeScript, Python, databases, deployment, and AI-assisted development by working on independent products."
    },
    {
      year: "2026",
      stage: "Product Engineering",
      title: "Detsbee Release Work",
      description: "Built and deployed a full-stack product, completed API integration testing, addressed production-readiness issues, and generated signed Android release artifacts."
    },
    {
      year: "2026",
      stage: "Applied Data Work",
      title: "Analytics & Validation",
      description: "Analysed 99,441 e-commerce orders and developed audit and validation scripts for a logistics dataset."
    },
    {
      year: "Now",
      stage: "Growing in AI Systems",
      title: "Deepening Agentic AI Foundations",
      description: "Continuing to strengthen software engineering and data science fundamentals while learning how LLMs, tools, and agent workflows can solve practical problems."
    }
  ],

  testimonials: {
    available: false,
    placeholderNotice: "References and recommendations can be added here when available."
  }
};
