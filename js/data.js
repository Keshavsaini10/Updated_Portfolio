/**
 * Portfolio Data Configuration
 * Keshav Saini - Web Developer
 * 
 * Edit this file to easily update your portfolio information, projects, skills, and links.
 */

const PORTFOLIO_DATA = {
  personal: {
    name: "Keshav Saini",
    shortName: "Keshav",
    role: "Web Developer",
    tagline: "Building high-performance, aesthetically stunning, and user-centric web applications.",
    bio: "I'm a passionate Web Developer focused on crafting pixel-perfect, interactive digital experiences. With a blend of modern frontend artistry and robust full-stack architecture, I turn complex ideas into seamless, scalable web products.",
    email: "keshavsaini10@gmail.com",
    location: "India (Open to Remote Worldwide)",
    status: "Available for Hire & Freelance Projects",
    avatar: "assets/images/keshav-avatar.png",
    socials: {
      github: "https://github.com/Keshavsaini10",
      linkedin: "https://www.linkedin.com/in/keshav-saini-568205332/",
      emailMailto: "mailto:keshavsaini10@gmail.com"
    }
  },

  stats: [
    { label: "Completed Projects", value: "15+", icon: "folder-code" },
    { label: "Client Satisfaction", value: "99%", icon: "award" },
    { label: "Years Experience", value: "2+", icon: "calendar" },
    { label: "Modern Tech Stacks", value: "12+", icon: "layers" }
  ],

  skills: [
    // Frontend
    { name: "HTML5 & Semantic Web", category: "frontend", level: 95, icon: "html5" },
    { name: "CSS3 & Modern Layouts", category: "frontend", level: 92, icon: "css3" },
    { name: "JavaScript (ES6+)", category: "frontend", level: 90, icon: "javascript" },
    { name: "React.js", category: "frontend", level: 88, icon: "react" },
    { name: "Next.js", category: "frontend", level: 85, icon: "nextjs" },
    { name: "TypeScript", category: "frontend", level: 82, icon: "typescript" },
    { name: "Tailwind CSS", category: "frontend", level: 90, icon: "tailwind" },
    
    // Backend
    { name: "Node.js", category: "backend", level: 84, icon: "nodejs" },
    { name: "Express.js", category: "backend", level: 86, icon: "express" },
    { name: "RESTful APIs", category: "backend", level: 90, icon: "api" },
    { name: "GraphQL", category: "backend", level: 75, icon: "graphql" },

    // Databases & Cloud
    { name: "MongoDB", category: "database", level: 85, icon: "mongodb" },
    { name: "PostgreSQL", category: "database", level: 78, icon: "postgresql" },
    { name: "Firebase", category: "database", level: 82, icon: "firebase" },
    { name: "Vercel & Netlify", category: "database", level: 90, icon: "cloud" },

    // Tools & Design
    { name: "Git & GitHub", category: "tools", level: 92, icon: "git" },
    { name: "Figma to Code", category: "tools", level: 88, icon: "figma" },
    { name: "Responsive Design", category: "tools", level: 96, icon: "responsive" },
    { name: "Web Performance (CWV)", category: "tools", level: 88, icon: "performance" }
  ],

  experience: [
    {
      role: "Full-Stack Web Developer",
      company: "Freelance / Independent Consultant",
      period: "2023 - Present",
      location: "Remote",
      description: "Architected and delivered custom full-stack web applications, e-commerce storefronts, and high-converting landing pages for international clients and startups.",
      highlights: [
        "Built responsive SPAs using React, Next.js, and Node.js with sub-second page loads.",
        "Integrated secure payment gateways (Stripe, Razorpay) and headless CMS platforms.",
        "Increased client conversion rates by an average of 34% through intuitive UX redesigns."
      ],
      skills: ["React", "Next.js", "Node.js", "MongoDB", "Tailwind CSS", "Figma"]
    },
    {
      role: "Frontend Developer",
      company: "Web Solutions Studio",
      period: "2022 - 2023",
      location: "Hybrid",
      description: "Collaborated in an agile engineering team building interactive user interfaces, accessible design systems, and client portals.",
      highlights: [
        "Converted 40+ complex Figma design prototypes into pixel-perfect, accessible HTML/CSS/React components.",
        "Optimized bundle size and Core Web Vitals, reducing LCP by 45%.",
        "Wrote clean, modular, and maintainable JavaScript components following best practices."
      ],
      skills: ["JavaScript", "HTML5", "CSS3", "React", "REST APIs", "Git"]
    }
  ],

  education: [
    {
      degree: "Bachelor of Technology in Computer Science",
      institution: "State University of Technology",
      period: "2020 - 2024",
      grade: "First Class with Distinction",
      description: "Comprehensive engineering curriculum with focus on software engineering, web development, data structures, algorithm design, and database systems."
    },
    {
      degree: "Higher Secondary Certificate (PCM)",
      institution: "Senior Secondary School",
      period: "2018 - 2020",
      grade: "Grade: Excellence",
      description: "Core coursework in Physics, Chemistry, Mathematics, and Computer Science."
    }
  ],

  projects: [
    {
      id: "devpulse",
      title: "DevPulse AI",
      category: "fullstack",
      subtitle: "AI-Powered Developer Analytics & Telemetry Dashboard",
      description: "A dark-mode analytics platform that aggregates GitHub commit telemetry, team velocity, pull request cycles, and AI-driven code review suggestions in real time.",
      tags: ["React", "Node.js", "Tailwind CSS", "Chart.js", "OpenAI API"],
      featured: true,
      demoUrl: "https://github.com/Keshavsaini10",
      githubUrl: "https://github.com/Keshavsaini10",
      imageGrad: "linear-gradient(135deg, #1f1412 0%, #30170e 50%, #0d0c11 100%)",
      badge: "Full Stack"
    },
    {
      id: "novacommerce",
      title: "NovaCommerce 3D",
      category: "frontend",
      subtitle: "Next-Gen Headless E-Commerce Storefront",
      description: "Ultra-fast online shopping experience featuring interactive 3D product visualizer, fluid animations, instant filtering, and responsive Stripe checkout.",
      tags: ["Next.js", "TypeScript", "Three.js", "Stripe API", "CSS Modules"],
      featured: true,
      demoUrl: "https://github.com/Keshavsaini10",
      githubUrl: "https://github.com/Keshavsaini10",
      imageGrad: "linear-gradient(135deg, #1b120f 0%, #2e1808 50%, #110e17 100%)",
      badge: "E-Commerce"
    },
    {
      id: "cloudsync",
      title: "CloudSync Hub",
      category: "fullstack",
      subtitle: "Real-time Team Workspace & Kanban Engine",
      description: "Collaborative project management tool with drag-and-drop Kanban boards, live presence via WebSockets, file attachments, and activity history.",
      tags: ["React", "Express.js", "Socket.io", "MongoDB", "Tailwind"],
      featured: true,
      demoUrl: "https://github.com/Keshavsaini10",
      githubUrl: "https://github.com/Keshavsaini10",
      imageGrad: "linear-gradient(135deg, #141018 0%, #2b140d 50%, #0a090f 100%)",
      badge: "Real-Time"
    },
    {
      id: "cryptoorbit",
      title: "CryptoOrbit Pro",
      category: "frontend",
      subtitle: "Live Market Intelligence & Portfolio Tracker",
      description: "High-frequency crypto market surveillance dashboard offering interactive candle charts, live orderbook streaming, and customizable price alerts.",
      tags: ["JavaScript", "WebSockets", "CoinGecko API", "Chart.js", "CSS3"],
      featured: false,
      demoUrl: "https://github.com/Keshavsaini10",
      githubUrl: "https://github.com/Keshavsaini10",
      imageGrad: "linear-gradient(135deg, #18151f 0%, #2e160a 50%, #0d0c13 100%)",
      badge: "FinTech"
    },
    {
      id: "auraui",
      title: "AuraUI Design System",
      category: "uiux",
      subtitle: "Accessible Glassmorphic Component Library",
      description: "A hand-crafted modern UI kit with accessible glassmorphism, micro-animations, customizable tokens, and WCAG AA compliance.",
      tags: ["HTML5", "Vanilla CSS", "JavaScript", "Figma", "a11y"],
      featured: false,
      demoUrl: "https://github.com/Keshavsaini10",
      githubUrl: "https://github.com/Keshavsaini10",
      imageGrad: "linear-gradient(135deg, #24130d 0%, #3d1b0d 50%, #14121b 100%)",
      badge: "UI Library"
    },
    {
      id: "codesnip",
      title: "CodeSnip Vault",
      category: "fullstack",
      subtitle: "Cloud Developer Snippet Manager",
      description: "Organize, tag, search, and share code snippets with one-click copy, syntax highlighting for 50+ languages, and GitHub Gist synchronization.",
      tags: ["React", "Firebase", "Monaco Editor", "Tailwind"],
      featured: false,
      demoUrl: "https://github.com/Keshavsaini10",
      githubUrl: "https://github.com/Keshavsaini10",
      imageGrad: "linear-gradient(135deg, #1c1110 0%, #2d1808 50%, #0b0a10 100%)",
      badge: "Productivity"
    }
  ],

  services: [
    {
      id: "custom-web",
      title: "Full-Stack Web Development",
      icon: "code",
      description: "End-to-end web applications crafted from scratch using modern stacks like React, Next.js, Node.js, and MongoDB. Fast, scalable, and secure.",
      deliverables: ["Custom Web Architecture", "REST / GraphQL APIs", "Database Design", "Production Deployment"]
    },
    {
      id: "frontend-engineering",
      title: "Interactive Frontend Engineering",
      icon: "layout",
      description: "Pixel-perfect translations of design files into clean, responsive, and fluid web experiences with interactive micro-animations and accessibility.",
      deliverables: ["Figma to Pixel-Perfect Code", "Responsive Across All Devices", "Smooth CSS & JS Animations", "WCAG Accessibility"]
    },
    {
      id: "performance-seo",
      title: "Performance & SEO Optimization",
      icon: "zap",
      description: "Turbocharge your site speed, achieve 90+ Google Lighthouse scores, optimize Core Web Vitals, and implement modern search engine optimization.",
      deliverables: ["LCP & CWV Optimization", "Code Splitting & Lazy Loading", "Metadata & Structured Schema", "Asset Compression"]
    },
    {
      id: "ecommerce",
      title: "E-Commerce & Payment Setup",
      icon: "shopping-bag",
      description: "High-converting online store architectures with seamless product catalogs, dynamic carts, and frictionless checkout integrations with Stripe or PayPal.",
      deliverables: ["Cart & Checkout Flows", "Payment Gateway Integration", "Inventory Management Hooks", "Security & Encryption"]
    },
    {
      id: "api-backend",
      title: "API Development & Integrations",
      icon: "server",
      description: "Robust, well-documented backend microservices and RESTful APIs connecting third-party services, webhooks, and secure user authentication.",
      deliverables: ["JWT / OAuth Authentication", "Third-Party API Integrations", "Database Indexing & Queries", "API Documentation"]
    },
    {
      id: "uiux-prototyping",
      title: "UI/UX & Design Systems",
      icon: "palette",
      description: "Designing coherent design systems, intuitive wireframes, and interactive prototypes tailored to your brand identity.",
      deliverables: ["Component Design Systems", "High-Fidelity Wireframes", "Interactive Prototyping", "Design Token Guides"]
    }
  ],

  certifications: [
    {
      title: "Meta Front-End Developer Specialization",
      issuer: "Meta / Coursera",
      date: "2024",
      credentialId: "META-FED-8842",
      verifyUrl: "https://www.linkedin.com/in/keshav-saini-568205332/",
      skills: ["React", "JavaScript", "HTML/CSS", "Version Control", "UX Design"]
    },
    {
      title: "Responsive Web Design Certification",
      issuer: "freeCodeCamp",
      date: "2023",
      credentialId: "FCC-RWD-9912",
      verifyUrl: "https://www.linkedin.com/in/keshav-saini-568205332/",
      skills: ["Semantic HTML", "Flexbox", "CSS Grid", "Media Queries", "Accessibility"]
    },
    {
      title: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      date: "2023",
      credentialId: "FCC-JS-7731",
      verifyUrl: "https://www.linkedin.com/in/keshav-saini-568205332/",
      skills: ["ES6+", "OOP", "Functional Programming", "Algorithm Design"]
    }
  ],

  testimonials: [
    {
      quote: "Working with Keshav was an absolute pleasure! His attention to detail, sleek design sense, and deep technical knowledge brought our product to life faster than anticipated.",
      author: "Alex Rivera",
      role: "Founder & Product Lead",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
    },
    {
      quote: "Keshav delivers exceptional code quality. Our web application's performance improved dramatically, and the UI animations look incredibly premium.",
      author: "Sophia Patel",
      role: "Engineering Director",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
    }
  ]
};

// Export for module use or window attachment
if (typeof module !== "undefined" && module.exports) {
  module.exports = PORTFOLIO_DATA;
} else {
  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
}
