export const portfolioData = {
  name: "Armaandeep Singh",
  role: "Aspiring Software Engineer,Web Developer & AI Enthusiast",
  profileImage: "/dp.jpg",
  largeIntro: "I am an engineering student at UIET Kurukshetra, specializing in Electrical and Computer Engineering. I build elegant, high-performance web applications and continuously explore the frontiers of Artificial Intelligence and Machine Learning. My goal is to engineer solutions that bridge the gap between complex backend logic and seamless user experiences.",
  skills: [
    "JavaScript",
    "TypeScript",
    "Python",
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "Tailwind CSS",
    "MySQL",
    "Prisma",
    "C/C++",
    "Machine Learning",
    "AutoCAD / CAD"
  ],
  education: [
    {
      degree: "B.Tech in Electrical and Computer Engineering (ECO)",
      institution: "UIET Kurukshetra",
      duration: "Expected Graduation: [2029]",
      details: "Focusing on core electronics, programming, and computer architecture. Actively exploring AI/ML alongside my coursework."
    }
  ],
  experience: [
    {
      role: "Campus Ambassador",
      company: "TechLeap Academy",
      duration: "Dec 2025 - Jan 2026",
      description: "Driving campus engagement, organizing tech initiatives, and connecting students with industry-relevant learning resources."
    }
  ],
  projects: [
    {
      id: "whofollowsme",
      title: "WhoFollowsMe",
      image: "/p1.jpg",
      description: "100% client-side, privacy-first Instagram relationship and unfollower analytics web app. Processes official Meta JSON exports directly in the browser using JSZip and IndexedDB (Dexie.js), supporting multi-account isolation, snapshot diff tracking, whitelisting, and CSV/TXT/JSON exports with zero server uploads.",
      tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Dexie.js", "JSZip"],
      link: "https://whofollowsme.vercel.app/",
      github: "https://github.com/workwitharmaandeep/whofollowsme"
    },
    {
      id: "e-mandi",
      title: "e-Mandi Procurement Portal",
      image: "/projects/e-mandi.png",
      description: "Digital agricultural procurement portal selected in the Smart India Hackathon (SIH) 2026 Internal Round at UIET Kurukshetra. Connects farmers, Arhtiyas, and APMC mandis with Aadhaar/PAN onboarding, QR gate passes, real-time Socket.IO queue tracking, quality testing, and direct-bank-transfer (DBT) MSP settlement ledgers.",
      tech: ["Next.js", "TypeScript", "Express", "Prisma", "Socket.IO", "Redis"],
      link: "https://e-mandi-frontend.vercel.app/",
      github: "https://github.com/workwitharmaandeep/e-mandi-frontend",
      backendGithub: "https://github.com/workwitharmaandeep/e-mandi-backend"
    },
    {
      id: "e-opd",
      title: "E-OPD Virtual Queue System",
      image: "/projects/e-opd.svg",
      description: "Virtual OPD queue management system for government hospitals built with Team NEXORA in 12 hours at E-Summit Hackathon 2026 (UIET Kurukshetra), securing 6th position. Provides real-time token tracking, dynamic consultation wait-time estimates, priority queues for elderly and emergency patients, and staff analytics dashboards.",
      tech: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Prisma", "Redis"],
      github: "https://github.com/workwitharmaandeep/e-opd"
    },
    {
      id: "naukrilink",
      title: "NaukriLink (NEXAURA)",
      image: "/projects/naukrilink.svg",
      description: "AI-powered internship discovery and career guidance platform built while leading Team NEXAURA at the HackShift offline finals (E-Cell IIIT Delhi). Features statutory company verification (GSTIN checksum, CIN, DNS/WHOIS), timed skill quizzes, AI-assisted role interviews, weighted matching, and mentorship scheduling.",
      tech: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Prisma", "Docker"],
      github: "https://github.com/workwitharmaandeep/naukrilink"
    },
    {
      id: "eventconnector",
      title: "EventConnector",
      image: "/projects/eventconnector.png",
      description: "Centralized hackathon and college technical event discovery platform aggregating organizer, Unstop, and Devpost listings. Offers geospatial event search, interactive Leaflet campus maps with custom venue markers, bookmarking, and organizer dashboards backed by Express, Prisma, and Firebase Admin.",
      tech: ["Next.js", "React", "TypeScript", "Leaflet", "Express", "Prisma"],
      link: "https://eventconnector-frontend.vercel.app/",
      github: "https://github.com/workwitharmaandeep/eventconnector-frontend",
      backendGithub: "https://github.com/workwitharmaandeep/eventconnector-backend"
    },
    {
      id: "sangam",
      title: "Sangam — Hybrid AI Agent System",
      image: "/projects/sangam.svg",
      description: "Hybrid Gemini AI and offline Ollama desktop and multilingual voice assistant (English, Hindi, Hinglish, Punjabi) using the Google Gen AI SDK (Interactions API) with automatic local failover and Private Offline Mode. Combines a sub-50ms fast intent router, SQLite + FTS5 memory, offline Faster-Whisper/Vosk STT, neural screen perception, a floating 3D desktop HUD widget, desktop/app automation, a FastAPI/WebSocket dashboard, and a Telegram gateway.",
      tech: ["Python", "Gemini AI", "Ollama", "FastAPI", "WebSockets", "Faster-Whisper"],
      github: "https://github.com/workwitharmaandeep/anureet-personal-ai-assistant"
    },
    {
      id: "schematic-search",
      title: "Schematic-search bar",
      image: "/projects/schematic-search.png",
      description: "High-performance full-stack search engine built to aggregate and index over 26,000 electronic schematics from schematicsforfree.com. Engineered with a custom Node.js data pipeline into MySQL and a fast, accessible Next.js + Tailwind CSS frontend bypassing the original site's bandwidth limits.",
      tech: ["Next.js", "Tailwind CSS", "Node.js", "MySQL"],
      link: "https://schematic-search.vercel.app/",
      github: "https://github.com/workwitharmaandeep/schematic-search"
    },
    {
      id: "ecommerce",
      title: "E-commerce website",
      image: "/projects/ecommerce.png",
      description: "Responsive full-stack e-commerce application tailored for Gen Z fashion (Armaan Collection). Built with Next.js and Tailwind CSS, delivering dynamic product routing, category filtering, a custom shopping cart, Google OAuth via NextAuth, and Firebase mobile OTP logins.",
      tech: ["Next.js", "Tailwind CSS", "NextAuth", "Firebase"],
      link: "https://armaancollection.vercel.app/",
      github: "https://github.com/workwitharmaandeep/e-comm"
    }
  ],
  funprojects: [
    {
      id: "proposesite",
      title: "Proposesite using particles",
      image: "/projects/proposesite.png",
      description: "A fun interactive website where a cluster of 3D particles joins together to build your custom message, built using React and Three.js.",
      tech: ["React", "Three.js", "JavaScript"],
      link: "https://site143.vercel.app/",
      github: "https://github.com/workwitharmaandeep/Proposesite"
    }
  ],
  certificates: [
    {
      id: "sih-2026",
      title: "Smart India Hackathon (SIH) 2026 — Internal Round",
      type: "Certificate of Participation",
      issuer: "UIET, Kurukshetra University (IIC, AICTE & E-Cell UIET KUK)",
      date: "16 Sep 2026",
      image: "/c1.jpg",
      description: "Participated in the internal round of Smart India Hackathon 2026 held at UIET, Kurukshetra University, where our team's agricultural procurement solution (e-Mandi) was selected.",
      solutionProject: {
        id: "e-mandi",
        name: "e-Mandi Procurement Portal"
      }
    },
    {
      id: "esummit-2026",
      title: "E-Summit Hackathon 2026 — 6th Position",
      type: "Certificate of Achievement",
      issuer: "E-Cell & IIC, UIET Kurukshetra University",
      date: "2026",
      image: "/c3.jpg",
      description: "Secured 6th position with Team NEXORA in the 12-hour E-Summit 2026 innovation and problem-solving hackathon at UIET Kurukshetra by building the E-OPD virtual hospital queue system.",
      solutionProject: {
        id: "e-opd",
        name: "E-OPD Virtual Queue System"
      }
    },
    {
      id: "hackshift-iiitd",
      title: "HackShift — Cmd+Shift+Create",
      type: "Certificate of Participation",
      issuer: "Unstop · Indraprastha Institute of Information Technology (IIIT), Delhi",
      date: "Oct 2026",
      image: "/c4.jpg",
      description: "Competed in the HackShift offline finals (Oct 17–18) organized by E-Cell IIIT Delhi as Team Nexaura, building NaukriLink (NEXAURA) under the Entrepreneurship & Employment theme.",
      solutionProject: {
        id: "naukrilink",
        name: "NaukriLink (NEXAURA)"
      }
    },
    {
      id: "hackoverflow-nitd",
      title: "Hackoverflow 10.0 of Aarohan",
      type: "Certificate of Participation",
      issuer: "Unstop · National Institute of Technology (NIT), Durgapur",
      date: "2026",
      image: "/c2.jpg",
      description: "Participated in Hackoverflow 10.0 during Aarohan, organized by National Institute of Technology (NIT), Durgapur via Unstop as Team panditaryanpandit0013.",
      solutionProject: null
    }
  ],
  contact: {
    email: "workwitharmaandeep@gmail.com",
    github: "https://github.com/workwitharmaandeep",
    linkedin: "https://in.linkedin.com/in/armaandeep-singh-2a67b6370"
  }
};
