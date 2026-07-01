// ============================================================
// portfolioData.js — Centralized configuration for Vignesh Palawar's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Vignesh Palawar",
  firstName: "Vignesh",
  brandName: "Vignesh Palawar",
  title: "AI & Full Stack Developer",
  location: "Hyderabad, India",
  phone: "+91-8328044152",
  emails: {
    primary: "vigneshviggu1806@gmail.com",
    secondary: "",
  },
  summary:
    "Data-driven Information Technology graduate with strong foundations in Python, Artificial Intelligence, and Web Development. Skilled in developing AI-based applications, backend systems, and data-driven solutions to solve real-world problems. Passionate about leveraging AI, analytics, and software engineering to improve business efficiency, automation, and decision-making outcomes.",
  resumeUrl: "#", // Add your resume link here later
};

export const socialLinks = {
  github: "https://github.com/vignesh-075",
  linkedin: "https://www.linkedin.com/in/palawar-vignesh-0640862bb/",
  instagram: "",
};

export const heroContent = {
  greeting: "Hi, I'm Vignesh Palawar",
  titleHighlight: "AI & Full Stack Developer",
  subtitle:
    "I build intelligent systems, machine learning models, and scalable web applications.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:vigneshviggu1806@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Vignesh,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "#" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Vignesh Palawar</span>, a Data-driven Information Technology graduate based in Hyderabad, India, dedicated to crafting AI-based applications, backend systems, and data-driven solutions to solve real-world problems.`,
  techStack: ["Python", "FastAPI", "React (Basics)"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world applications",
  description:
    "I follow a structured, creative, and highly technical approach to turn ideas into robust full-stack and AI applications.",
  cards: [
    {
      number: "01",
      title: "Analyze",
      text: "I start by analyzing the problem, understanding data requirements, and defining technical constraints for an optimal solution.",
    },
    {
      number: "02",
      title: "Design",
      text: "Crafting scalable architectures, designing intelligent models, and planning clean backend structures.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Building intelligent systems and responsive frontends using modern tech stacks like Python, FastAPI, and React.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Rigorous testing and seamless deployment to ensure scalable and reliable real-world applications.",
    },
  ],
  endText: "Ready to innovate!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "Python", level: 90 },
        { name: "C", level: 80 },
        { name: "JavaScript", level: 85 },
        { name: "SQL", level: 85 }
      ]
    },
    {
      title: "AI & Data Technologies",
      skills: [
        { name: "Machine Learning", level: 85 },
        { name: "Data Analysis", level: 88 },
        { name: "Feature Engineering", level: 80 }
      ]
    },
    {
      title: "Web Development",
      skills: [
        { name: "HTML/CSS", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "React (Basics)", level: 75 },
        { name: "FastAPI", level: 85 }
      ]
    },
    {
      title: "Tools & Platforms",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "Jupyter Notebook", level: 85 },
        { name: "VS Code", level: 95 },
        { name: "Excel", level: 80 }
      ]
    },
    {
      title: "Concepts",
      skills: [
        { name: "Artificial Intelligence", level: 88 },
        { name: "Data Analytics", level: 85 },
        { name: "Backend Development", level: 86 },
        { name: "REST APIs", level: 90 }
      ]
    }
  ]
};

export const contentCreation = null;

export const leadershipList = [];

export const internshipsList = [
  {
    organization: "GenAI Lakes",
    role: "GenAI Intern - AI Enterprise Search Assistant",
    duration: "Internship",
    skills: ["RAG", "FastAPI", "Semantic Search", "Backend Development"],
    tech: ["Python", "FastAPI", "AI Techniques"]
  },
  {
    organization: "GenAI Lakes",
    role: "Live Industry Project - FastJob-99 Platform",
    duration: "Project",
    skills: ["Backend Development", "REST APIs", "Authentication", "Role-based Access Control"],
    tech: ["FastAPI", "PostgreSQL", "Agile"]
  }
];

export const softSkillsList = [
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down complex engineering tasks into clean, logical pieces." },
  { name: "Analytical Thinking", icon: "🧠", desc: "Data-driven approach to solving problems." },
  { name: "Team Collaboration", icon: "🤝", desc: "Working effectively in agile development environments." },
  { name: "Communication", icon: "💬", desc: "Clear and concise interaction in technical contexts." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to pick up new technologies and frameworks." }
];

export const projects = [
  {
    id: "club-management",
    number: "01",
    badge: "Web Development",
    title: "Club Management System",
    description:
      "Developed a web-based club management application to manage member registrations and activities. Implemented user interface and backend logic for efficient data handling. Improved organization workflow by digitizing manual club operations.",
    techTags: ["Web Development", "Frontend", "Backend"],
    links: {
      github: "#",
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "job-sequencing",
    number: "02",
    badge: "Algorithms",
    title: "Job Sequencing with Deadlines",
    description:
      "Implemented Job Sequencing with Deadlines algorithm to maximize profit using greedy strategy. Optimized task scheduling based on deadlines and profit constraints. Demonstrated practical application of Design and Analysis of Algorithms concepts.",
    techTags: ["C", "Python", "Algorithms", "Greedy Strategy"],
    links: {
      github: "#",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "transmission-simulator",
    number: "03",
    badge: "Networking",
    title: "Transmission Mode Simulator",
    description:
      "Developed a simulator demonstrating simplex, half-duplex, and full-duplex transmission modes. Visualised data communication processes to enhance understanding of networking concepts. Applied networking principles for educational simulation purposes.",
    techTags: ["Python", "Networking", "Simulation"],
    links: {
      github: "#",
      demo: null,
    },
    isFlagship: false,
  },
];

export const certificates = {
  featured: [
    {
      name: "Data Fundamentals Credential",
      issuer: "IBM SkillsBuild",
      icon: "📊",
    },
    {
      name: "Clean, Refine & Visualize Data",
      issuer: "IBM SkillsBuild",
      icon: "📈",
    },
    {
      name: "Overview of Data Tools & Languages",
      issuer: "IBM SkillsBuild",
      icon: "🛠️",
    },
    {
      name: "Internship Completion Certificate",
      issuer: "GenAI Lakes",
      icon: "💼",
    },
    {
      name: "Devnovate Hackathon Certification",
      issuer: "Devnovate",
      icon: "🏆",
    },
  ],
  viewAllUrl: "#",
};

export const education = {
  degree: "B.Tech in Computer Science",
  institution: "Aurora Deemed To Be University, Hyderabad, Telangana",
  cgpa: "3.5/4",
  graduation: "2027",
  twelfth: "Higher Secondary (Class XII) - 63.8%",
  tenth: "Secondary (Class X) - GPA: 10.0",
};

export const footerContent = {
  taglines: [
    "AI & Web Development",
    "Python · FastAPI · React",
    "Data-Driven Solutions",
  ],
  credential: "B.Tech CSE · CGPA 3.5/4",
  copyright: `© ${new Date().getFullYear()} Vignesh Palawar | Built with React`,
};

// EmailJS Configuration
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
