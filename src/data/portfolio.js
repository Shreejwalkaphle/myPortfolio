// src/data/portfolio.js
// All your CV data lives here. Edit this file to update the portfolio.

export const personal = {
  name: "Shreejwal Kaphle",
  nameFirst: "Shreejwal",
  nameLast: "Kaphle",
  role: "Full Stack Developer",
  location: "Kathmandu, Nepal",
  email: "shreejwalkaphle@gmail.com",
  phone: "+977 9842551999",
  linkedin: "https://www.linkedin.com/in/shreejwal-kaphle-b65a3120a/",
  taglines: [
    "Full Stack Developer",
    "Java & Salesforce Engineer",
    "Fintech Solutions Builder",
    "Angular + Spring Boot Dev",
    "Backend Systems Architect",
  ],
};

export const experience = [
  {
    id: "cq",
    company: "ComplianceQuest Nepal",
    role: "Salesforce Developer",
    period: "Jan 2024 — Present",
    periodShort: "2024–Now",
    color: "#4a6fff",
    description:
      "Building enterprise-grade Salesforce applications. Developed a complete Helpdesk System from scratch, upgraded the AS2 Gateway module, and implemented PDF generation using Docker-based Lambda with Puppeteer. Integrated Salesforce tightly with Spring Boot backend services.",
    highlights: [
      "Deployed full Helpdesk System in record time",
      "Integrated Salesforce with Spring Boot backend",
      "Docker-based Lambda for PDF generation",
      "OAuth 2.0 authentication & authorization",
    ],
    tags: [
      "Salesforce",
      "Apex",
      "LWC",
      "Spring Boot",
      "Docker",
      "RabbitMQ",
      "JWT",
      "OAuth2",
    ],
  },
  {
    id: "f1",
    company: "F1Soft International",
    role: "Full Stack Developer — Java / Angular",
    period: "Mar 2022 — May 2023",
    periodShort: "2022–2023",
    color: "#00d4aa",
    description:
      "Key contributor to MeroShare (Nepal's stock market platform) and CASBA (corporate banking system). Built remittance feature portals in Angular 4, designed REST APIs using JAX-RS, implemented the SME Registration Module for corporate banking, and wrote comprehensive Mockito unit tests.",
    highlights: [
      "Remittance feature for MeroShare & CASBA",
      "SME Registration Module for corporate banking",
      "Angular 4 components, routes, lifecycle hooks",
      "TDD with Mockito unit testing",
    ],
    tags: [
      "Java EE",
      "Angular 4",
      "JAX-RS",
      "Spring Boot",
      "Mockito",
      "JPA",
      "Maven",
      "Jira",
    ],
  },
];

export const skills = [
  {
    category: "Backend",
    items: ["Java", "Spring Boot", "Java EE", "ASP.Net Core", "Python", "Apex"],
  },
  {
    category: "Frontend",
    items: ["Angular 4", "JavaScript", "TypeScript", "HTML/CSS"],
  },
  { category: "Salesforce", items: ["LWC", "Apex", "SOQL", "Flows", "JAX-RS"] },
  { category: "Database", items: ["SQL", "PostgreSQL", "DynamoDB", "SOSL"] },
  {
    category: "DevOps",
    items: ["Docker", "Git", "GitHub", "GitLab", "BitBucket"],
  },
  {
    category: "Tools",
    items: ["Jira", "Postman", "Maven", "Tomcat", "RabbitMQ", "JWT"],
  },
];

export const projects = [
  {
    id: "weather",
    title: "My Weather API",
    emoji: "🌦",
    description:
      "Spring Boot + Thymeleaf weather application. Users input country and city name to receive real-time weather data delivered in clean JSON format, with robust error handling for unavailable data scenarios.",
    tags: ["Spring Boot", "Thymeleaf", "REST API", "Java"],
    color: "#4a9eff",
  },
  {
    id: "bus",
    title: "Bus Booking Module",
    emoji: "🚌",
    description:
      "Full-stack bus seat reservation system using Java EE and Angular 4. Implemented atomic transactional database operations to prevent double-booking, with a dynamic JAX-RS API layer and AngularJS frontend.",
    tags: ["Java EE", "Angular 4", "JAX-RS", "JTA", "Transaction Management"],
    color: "#00d4aa",
  },
  {
    id: "tutor",
    title: "Tutor Master Platform",
    emoji: "🎓",
    description:
      "ASP.Net Core MVC platform connecting teachers and students. Features a sophisticated rating-based teacher ranking system, role-based access control, and SQL-backed data layer with a user-friendly interface.",
    tags: ["ASP.Net Core MVC", "C#", "SQL", "MVC Architecture"],
    color: "#a78bfa",
  },
  {
    id: "college",
    title: "College Management System",
    emoji: "🏫",
    description:
      "MVC-based college management system with role-based access for students, teachers, and administrators. Includes attendance tracking, registration module, and full SQL database integration using Servlets and JSP.",
    tags: ["Java", "JSP", "Servlets", "SQL", "MVC"],
    color: "#f59e0b",
  },
  {
    id: "rest",
    title: "REST API — Spring Boot",
    emoji: "⚡",
    description:
      "Comprehensive REST API built with Spring Boot and JAX-RS. Features user registration, data retrieval endpoints, role management, secure JWT authentication, and robust exception handling throughout.",
    tags: ["Spring Boot", "JAX-RS", "JWT", "REST", "Java"],
    color: "#ec4899",
  },
];

export const awards = [
  { title: "Java Basic Certification", issuer: "HackerRank", year: "2022" },
  { title: "C# Basic Certification", issuer: "HackerRank", year: "2022" },
];

export const referees = [
  {
    name: "Bipin Bhattarai",
    role: "Senior Network Engineer",
    org: "Islington College",
    email: "bbhattarai@fortinet.com",
  },
  {
    name: "Kedar Sedai",
    role: "Developer / Sessional Lecturer",
    org: "Deerwalk Institute of Technology",
    email: "kedarsedai05@gmail.com",
  },
  {
    name: "Dipak Bhatta",
    role: "Senior .Net Developer",
    org: "Rigo Nepal Pvt. Ltd",
    email: "dipakprashadbhatt@gmail.com",
  },
];
