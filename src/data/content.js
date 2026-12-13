import publicAssets from "virtual:public-assets";

export const siteContent = {
  assets: publicAssets,

  identity: {
    fullName: "Nadipineni Bindu Mahendra Narahari",
    displayName: "Mahendra Nadipineni",
    monogram: "MN",
    role: "Java Full Stack Developer",
    status:
      "Final-year B.Tech CSE, graduating May 2027, open to software engineering internships and fresher roles",
    location: "Ongole, Andhra Pradesh, India",
    email: "bindumahendra9966@gmail.com",
    links: {
      github: "https://github.com/mahi006x",
      linkedin: "https://linkedin.com/in/bindu-mahendra-narahari",
      leetcode: "https://leetcode.com/u/mahi006x",
      portfolio: "https://mahi006x.github.io",
    },
  },

  nav: [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "achievements", label: "Achievements" },
    { id: "contact", label: "Contact" },
  ],

  hero: {
    headline:
      "I build full-stack web applications, from database to deployment.",
    subline:
      "Final-year CSE student at QIS College of Engineering & Technology, working with Java, React, Node.js and MongoDB.",
    primaryCta: { label: "View projects", href: "#projects" },
    secondaryCta: { label: "Download resume" },
    stats: [
      { value: "170+", label: "LeetCode problems" },
      { value: "2nd place", label: "CodeXL Challenge" },
      { value: "8.46", label: "CGPA" },
    ],
  },

  about: {
    eyebrow: "About",
    heading: "Taking ideas from schema to shipped software.",
    paragraphs: [
      "I'm a final-year Computer Science student who likes taking an idea all the way to a working application. I've built role-based web platforms, a privacy-focused Chrome extension and, during a research internship, a deployed Progressive Web App. My foundation covers data structures and algorithms, OOP, DBMS, operating systems and computer networks.",
    ],
    highlights: [
      { label: "Full Name", value: "Nadipineni Bindu Mahendra Narahari" },
      { label: "Role Focus", value: "Java Full Stack Developer" },
      { label: "Location", value: "Ongole, Andhra Pradesh, India" },
      { label: "Availability", value: "Graduating May 2027 · Internships & Fresher Roles" },
    ],
  },

  skills: {
    eyebrow: "Skills",
    heading: "Tools, languages & core foundations.",
    groups: [
      {
        title: "Languages",
        items: ["Java", "JavaScript", "SQL", "Python (basic)"],
      },
      {
        title: "Frontend",
        items: ["HTML5", "CSS3", "React.js", "Responsive Web Design"],
      },
      {
        title: "Backend",
        items: ["Node.js", "Express.js", "REST APIs", "Firebase Authentication"],
      },
      {
        title: "Databases",
        items: ["MongoDB", "MySQL", "Firebase Firestore"],
      },
      {
        title: "Core CS",
        items: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
      },
      {
        title: "Tools",
        items: ["Git", "GitHub", "VS Code", "Chrome Extension development"],
      },
    ],
  },

  experience: {
    eyebrow: "Experience",
    heading: "Hands-on engineering & training.",
    primary: [
      {
        id: "experience-zen-diary",
        role: "Research Intern (Programmer)",
        organization: "QISCET x Cardiff University",
        period: "Sep 2025 to Oct 2025",
        bullets: [
          "Developed and deployed the Zen Diary PWA in a six-member team, handling programming and implementation",
          "Implemented Firebase Authentication (email/password and Google Sign-In) and diary CRUD with Firestore",
          "Built calendar management, reminder notifications and responsive interfaces",
          "Debugged, tested and deployed the application",
        ],
      },
    ],
    otherTrainingTitle: "Other training",
    otherTraining: [
      {
        title: "EduSkills virtual internship: Java Full Stack Developer",
        detail: "8 weeks, AICTE-recognized",
      },
      {
        title: "EduSkills virtual internship: Google for Developers AI/ML",
        detail: "8 weeks, AICTE-recognized",
      },
      {
        title: "Avishkarana Andhra internship",
        detail: "45 days (MERN, Flutter/Firebase)",
      },
    ],
  },

  projects: {
    eyebrow: "Projects",
    heading: "Selected builds.",
    featured: [
      {
        slug: "campus-placement-drive-management-system",
        title: "Campus Placement Drive Management System",
        badge: "Flagship Project",
        coverTheme: "forest",
        problem:
          "Coordinating campus placement drives across students, placement coordinators, and administrators requires clear role boundaries, eligibility checks, application tracking, and seat management.",
        built:
          "A role-based full-stack platform featuring dedicated workflows for students, administrators, and placement coordinators, powered by REST APIs for applications, eligibility, seat tracking, and drives, with frontend and backend deployed as separate services.",
        highlights: [
          "Role-based access for students, administrators and placement coordinators",
          "REST APIs for applications, eligibility, seat tracking and drive workflows",
          "Frontend and backend deployed as separate services",
        ],
        tech: [
          "React",
          "Node.js",
          "Express",
          "MongoDB",
          "Mongoose",
          "JWT",
          "Tailwind CSS",
        ],
        liveUrl: "https://campus-placement-drive-management-s.vercel.app/",
        repoUrl:
          "https://github.com/mahi006x/Campus-Placement-Drive-Management-system",
        architecture: {
          summary:
            "Decoupled React + Tailwind client communicating over authenticated JWT REST endpoints with an Express/Mongoose API service and MongoDB database.",
          layers: [
            {
              name: "Client (Vercel)",
              items: [
                "React + Tailwind UI",
                "Student, Coordinator & Admin Views",
              ],
            },
            {
              name: "API Service",
              items: [
                "Express REST APIs",
                "JWT & Role-Based Middleware",
                "Eligibility, Seat & Drive Logic",
              ],
            },
            {
              name: "Data Layer",
              items: ["MongoDB + Mongoose Schemas", "Users, Drives & Applications"],
            },
          ],
        },
      },
      {
        slug: "crowdsourced-data-privacy-analyzer",
        title: "Crowdsourced Data Privacy Analyzer",
        badge: "Chrome Extension · MV3",
        coverTheme: "sage",
        problem:
          "Assessing a website's privacy and security posture while browsing is fragmented when suspicious-domain signals and community reports live outside the browser workflow.",
        built:
          "A Manifest V3 Chrome extension backed by Node.js, Express, and MongoDB that analyzes website privacy and security signals using crowdsourced reports, flags suspicious-domain information, and supports admin moderation for user reports.",
        highlights: [
          "Analyzes website privacy and security signals using crowdsourced reports",
          "Website risk analysis including suspicious-domain information",
          "Admin moderation for user reports",
        ],
        tech: [
          "JavaScript",
          "Chrome Extension (Manifest V3)",
          "Node.js",
          "Express",
          "MongoDB",
        ],
        liveUrl: null,
        repoUrl:
          "https://github.com/mahi006x/Crowdsourced-Data-Privacy-Analyzer",
        architecture: {
          summary:
            "Manifest V3 browser extension inspects active tab domain signals and queries an Express/MongoDB backend with community reports and admin moderation.",
          layers: [
            {
              name: "Browser Extension (MV3)",
              items: [
                "Popup & Content Scripts",
                "Domain & Privacy Signal Capture",
              ],
            },
            {
              name: "Backend API",
              items: [
                "Node.js + Express",
                "Risk & Suspicious-Domain Scoring",
                "Admin Moderation Endpoints",
              ],
            },
            {
              name: "Database",
              items: ["MongoDB", "Crowdsourced Reports & Domain Records"],
            },
          ],
        },
      },
      {
        slug: "web-controlled-autonomous-delivery-robot",
        title: "Web-Controlled Autonomous Delivery Robot",
        badge: "Final-year project, in progress",
        coverTheme: "gold",
        problem:
          "Operating an autonomous delivery robot remotely requires authenticated operator dispatch, ordered task queueing, and a simulation environment to validate command flows alongside hardware integration.",
        built:
          "A React operator dashboard connected to a JWT-authenticated Node.js, Express, and MongoDB backend implementing first-in-first-out task dispatch and a built-in ESP32 simulator.",
        highlights: [
          "Operator dashboard",
          "First-in-first-out task dispatch",
          "Built-in ESP32 simulator",
        ],
        tech: ["ESP32", "React", "Node.js", "Express", "MongoDB", "JWT"],
        liveUrl: null,
        repoUrl: null,
        architecture: {
          summary:
            "React operator dashboard submits delivery tasks through JWT-protected Express APIs into a MongoDB FIFO queue consumed by the ESP32 controller or built-in simulator.",
          layers: [
            {
              name: "Operator Dashboard",
              items: ["React Control UI", "Task Submission & Queue Status"],
            },
            {
              name: "Dispatch Server",
              items: [
                "Node.js + Express + JWT",
                "FIFO Task Dispatch Queue",
                "MongoDB Persistence",
              ],
            },
            {
              name: "Target Hardware / Sim",
              items: ["ESP32 Controller", "Built-in ESP32 Simulator"],
            },
          ],
        },
      },
    ],
    moreWorkTitle: "More work",
    moreWork: [
      {
        slug: "zen-diary-pwa",
        title: "Zen Diary PWA",
        tag: "Research internship build",
        description:
          "Progressive Web App built in a six-member QISCET x Cardiff University team with Firebase Authentication, Firestore diary CRUD, calendar management, and reminder notifications.",
        tech: ["JavaScript", "Firebase"],
        href: "#experience-zen-diary",
        hrefLabel: "View in Experience",
      },
      {
        slug: "library-management-system",
        title: "Library Management System",
        tag: "mentor-guided build",
        description:
          "Full-stack library management web application using Spring Boot REST APIs, JWT authentication, a React frontend, and MySQL persistence.",
        tech: ["Spring Boot", "React", "MySQL", "JWT"],
        href: null,
        hrefLabel: null,
      },
      {
        slug: "linkedin-post-generator",
        title: "LinkedIn Post Generator",
        tag: null,
        description:
          "Application focused on drafting and formatting structured LinkedIn posts using an LLM API.",
        tech: ["LLM API"],
        href: null,
        hrefLabel: null,
      },
      {
        slug: "integrated-rail-inspection-trolley",
        title: "Integrated Rail Inspection Trolley",
        tag: "college prototype",
        description:
          "Embedded hardware prototype combining Arduino control with IR sensing, GPS location tracking, and GSM alerting.",
        tech: ["Arduino", "IR", "GPS", "GSM"],
        href: null,
        hrefLabel: null,
      },
    ],
  },

  achievements: {
    eyebrow: "Achievements & Certifications",
    heading: "Milestones & credentials.",
    items: [
      {
        title: "170+ DSA problems solved on LeetCode",
        issuer: "LeetCode",
        kind: "Problem Solving",
        url: "https://leetcode.com/u/mahi006x",
        urlLabel: "View profile",
      },
      {
        title: "2nd place, CodeXL Challenge by ByteXL",
        issuer: "ByteXL",
        kind: "Competition",
        url: null,
        urlLabel: null,
      },
      {
        title: "Programming in Java",
        issuer: "NPTEL",
        kind: "Certification",
        url: null,
        urlLabel: null,
      },
      {
        title: "AI Fundamentals",
        issuer: "IBM SkillsBuild",
        kind: "Certification",
        url: null,
        urlLabel: null,
      },
      {
        title: "Responsive Web Design",
        issuer: "freeCodeCamp",
        kind: "Certification",
        url: null,
        urlLabel: null,
      },
    ],
  },

  education: {
    eyebrow: "Education",
    degree: "B.Tech in Computer Science & Engineering",
    institution: "QIS College of Engineering & Technology",
    location: "Ongole",
    period: "2023 to 2027",
    cgpa: "8.46/10",
  },

  contact: {
    eyebrow: "Contact",
    heading: "Let's talk.",
    subtext:
      "Open to software engineering internships and fresher roles. Feel free to send a note using the form, copy my email, or connect on GitHub and LinkedIn.",
  },

  footer: {
    name: "Mahendra Nadipineni",
    fullName: "Nadipineni Bindu Mahendra Narahari",
    year: 2026,
  },
};
