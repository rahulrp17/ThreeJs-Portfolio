import {
  css,
  express,
  git,
  github,
  html,
  javascript,
  mongodb,
  motion,
  mui,
  nextjs,
  nodejs,
  react,
  redux,
  sass,
  tailwindcss,
  mySql,
  contact,
  linkedin,
} from "../assets/icons/index.js";

import aureliastay from "../assets/projects/aureliastay.webp";
import genzrides from "../assets/projects/genzrides.webp";
import craftai from "../assets/projects/craftai.webp";
import foodDelivery from "../assets/projects/food-delivery.webp";
import portfolioShot from "../assets/projects/portfolio.webp";
import authifyShot from "../assets/projects/authify.webp";
import threejsPortfolio from "../assets/projects/threejs-portfolio.webp";
import todoShot from "../assets/projects/todo.webp";
import weatherShot from "../assets/projects/weather.webp";
import rahul from "../assets/projects/rahul.webp";

export const site = {
  name: "Rahul",
  role: "MERN Stack Developer",
  tagline: "I build fast, accessible web apps with React, Node.js and a little 3D.",
  email: "rahulrp4021@gmail.com",
  phone: "+91 93428 30199",
  whatsapp: "919342830199",
  location: "Tamil Nadu, India",
  availability: "Available for freelance & full-time",
  github: "https://github.com/rahulrp17",
  linkedin: "https://www.linkedin.com/in/rahulrp4021",
  instagram: "https://www.instagram.com/_rahul._rp",
  resume: "/resume.pdf",
};

export const stats = [
  { label: "Projects shipped", value: "09" },
  { label: "Experience", value: "2+ yrs" },
  { label: "Core stack", value: "MERN" },
  { label: "Based in", value: "Tamil Nadu" },
];

export const services = [
  {
    title: "Full-stack web apps",
    tagline: "Idea to production",
    description:
      "End-to-end MERN products: authentication, dashboards, payments and databases that stay easy to grow.",
    points: ["React + Node", "REST APIs", "MongoDB models"],
    deliverables: ["Database model", "REST API", "Admin dashboard", "Deploy"],
    timeline: "4–8 weeks",
    accent: "#0072ff",
  },
  {
    title: "Front-end & UI",
    tagline: "Pixel-accurate builds",
    description:
      "Responsive interfaces built with React and Tailwind, with motion that supports the content instead of fighting it.",
    points: ["Design systems", "Tailwind CSS", "Accessible markup"],
    deliverables: ["Component library", "Responsive pages", "Motion polish"],
    timeline: "2–4 weeks",
    accent: "#00c6ff",
  },
  {
    title: "3D & motion",
    tagline: "Pages people remember",
    description:
      "Interactive Three.js scenes and scroll animation that make a product feel alive without slowing it down.",
    points: ["Three.js", "React Three Fiber", "Framer Motion"],
    deliverables: ["Optimised 3D scene", "Scroll choreography", "Mobile fallback"],
    timeline: "1–3 weeks",
    accent: "#370be8",
  },
  {
    title: "APIs & integrations",
    tagline: "Glue that holds up",
    description:
      "JWT auth, email delivery, media uploads and AI integrations wired into clean, documented endpoints.",
    points: ["JWT", "Cloudinary", "OpenRouter AI"],
    deliverables: ["Auth flow", "Third-party wiring", "API docs"],
    timeline: "1–2 weeks",
    accent: "#0092db",
  },
  {
    title: "Performance & maintenance",
    tagline: "Fast, stable, boring",
    description:
      "Audits and fixes for slow pages, leaking queries and brittle builds — plus ongoing care once you launch.",
    points: ["Core Web Vitals", "Query tuning", "Bug fixes"],
    deliverables: ["Audit report", "Optimised bundle", "Monthly support"],
    timeline: "3–7 days",
    accent: "#0072ff",
  },
  {
    title: "Product design",
    tagline: "Wireframe before code",
    description:
      "Flows, wireframes and UI direction for products that are still a sketch, so development starts from clarity.",
    points: ["User flows", "Wireframes", "UI direction"],
    deliverables: ["Flow map", "Hi-fi screens", "Handoff notes"],
    timeline: "1–2 weeks",
    accent: "#00c6ff",
  },
];

export const serviceProcess = [
  {
    step: "01",
    title: "Discover",
    description:
      "A short call, your goal in one sentence, and the constraints I actually need — scope, deadline, budget, existing code.",
  },
  {
    step: "02",
    title: "Shape",
    description:
      "Wireframes or a technical plan: data model, routes, screens and the risky parts flagged before any code is written.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Weekly demos on a live link. You see progress in the browser, not in a status message, from the first week.",
  },
  {
    step: "04",
    title: "Ship",
    description:
      "Deployment, handover notes and two weeks of free fixes so launch week does not land on you alone.",
  },
];

export const engagements = [
  {
    title: "Project build",
    price: "Fixed scope",
    description:
      "A defined product shipped end to end. Best for launches, redesigns and new features with a clear finish line.",
    points: ["Written scope", "Weekly demo", "Deploy + handover"],
  },
  {
    title: "Monthly retainer",
    price: "Ongoing",
    description:
      "A block of hours each month for improvements, fixes and new pages without re-scoping every request.",
    points: ["Reserved hours", "Priority replies", "Monthly summary"],
  },
  {
    title: "Code & UX audit",
    price: "One-off",
    description:
      "A focused review of what you already have: performance, accessibility, structure and the fixes worth doing first.",
    points: ["Recorded walkthrough", "Ranked issue list", "Fix estimates"],
  },
];

export const journey = [
  {
    year: "2023",
    title: "Started building for the web",
    description:
      "Learned HTML, CSS and JavaScript by rebuilding real interfaces, then moved into React component architecture.",
  },
  {
    year: "2024",
    title: "Went full-stack",
    description:
      "Added Node.js, Express and MongoDB, and shipped the first complete apps with authentication and dashboards.",
  },
  {
    year: "2025",
    title: "Product thinking",
    description:
      "Focused on UX, responsive layouts and performance while building booking, commerce and utility products.",
  },
  {
    year: "2026",
    title: "AI + 3D experiences",
    description:
      "Exploring AI-assisted workflows and Three.js scenes to build portfolios and products that feel memorable.",
  },
];

export const skills = [
  { imageUrl: html, name: "HTML", type: "Frontend" },
  { imageUrl: css, name: "CSS", type: "Frontend" },
  { imageUrl: javascript, name: "JavaScript", type: "Frontend" },
  { imageUrl: react, name: "React", type: "Frontend" },
  { imageUrl: redux, name: "Redux", type: "Frontend" },
  { imageUrl: tailwindcss, name: "Tailwind CSS", type: "Frontend" },
  { imageUrl: mui, name: "MUI", type: "Frontend" },
  { imageUrl: sass, name: "SASS", type: "Frontend" },
  { imageUrl: nextjs, name: "Next.js", type: "Frontend" },
  { imageUrl: nodejs, name: "Node.js", type: "Backend" },
  { imageUrl: express, name: "Express.js", type: "Backend" },
  { imageUrl: mongodb, name: "MongoDB", type: "Database" },
  { imageUrl: mySql, name: "MySQL", type: "Database" },
  { imageUrl: git, name: "Git", type: "Version Control" },
  { imageUrl: github, name: "GitHub", type: "Version Control" },
  { imageUrl: motion, name: "Framer Motion", type: "Animation" },
];

export const socialLinks = [
  {
    name: "Contact",
    iconUrl: contact,
    link: "/contact",
  },
  {
    name: "Github",
    iconUrl: github,
    link: site.github,
  },
  {
    name: "LinkedIn",
    iconUrl: linkedin,
    link: site.linkedin,
  },
];

export const project = [
  {
    title: "AureliaStay Hotel Booking",
    category: "Full Stack",
    year: "2026",
    featured: true,
    image: aureliastay,
    description:
      "A secure hotel booking platform with customer and admin dashboards, reviews and email notifications.",
    tech: ["React", "Tailwind CSS", "Express", "Framer Motion", "MongoDB", "JWT"],
    features: [
      "Hotel booking flow",
      "Customer dashboard",
      "Admin dashboard",
      "JWT authentication",
      "Ratings and reviews",
      "Email notifications",
    ],
    github: "https://github.com/rahulrp17/AureliaStay",
    demo: "https://aureliastay.vercel.app/",
  },
  {
    title: "GenZRides Cab Booking",
    category: "Full Stack",
    year: "2026",
    featured: true,
    image: genzrides,
    description:
      "A responsive cab booking product with live ride tracking, driver tools and a full admin dashboard.",
    tech: ["React", "Tailwind CSS", "Framer Motion", "Express", "MongoDB", "Cloudinary"],
    features: [
      "Ride booking",
      "Live ride tracking",
      "Driver dashboard",
      "Customer dashboard",
      "Admin dashboard",
      "Ride history",
    ],
    github: "https://github.com/rahulrp17/GenZRides",
    demo: "https://genzrides.vercel.app/",
  },
  {
    title: "CraftAI Marketplace",
    category: "Full Stack",
    year: "2026",
    featured: true,
    image: craftai,
    description:
      "An AI-assisted handmade marketplace with Cloudinary uploads, WhatsApp ordering and an admin dashboard.",
    tech: ["React", "Tailwind CSS", "Express", "MongoDB", "JWT", "OpenRouter AI"],
    features: [
      "AI chat assistant",
      "Admin dashboard",
      "Cloudinary uploads",
      "WhatsApp ordering",
      "JWT authentication",
      "Responsive storefront",
    ],
    github: "https://github.com/rahulrp17/CraftAI",
    demo: "https://craftai-qb66.onrender.com/",
  },
  {
    title: "Food Delivery App",
    category: "Full Stack",
    year: "2025",
    image: foodDelivery,
    description:
      "A food ordering experience with menu browsing, cart management and a clean responsive layout.",
    tech: ["React", "CSS", "Framer Motion", "Express", "MongoDB"],
    features: ["Food ordering", "Shopping cart", "Product listing", "Responsive layout"],
    github: "https://github.com/rahulrp17/Food-Delivery",
    demo: "https://food-delivery-frontend-c5f4.onrender.com",
  },
  {
    title: "Rahul-Portfolio",
    category: "Frontend",
    year: "2025",
    image: rahul,
    description:
      "Animated portfolio built with React, Vite, Tailwind CSS and Framer Motion.",
    tech: ["React", "Vite", "Tailwind", "Framer Motion"],
    features: [
      "Animated Portfolio",
      "Responsive Design",
      "Project Showcase",
      "Contact Form",
    ],
    github: "https://github.com/rahulrp17/Rahul-Portfolio",
    demo: "https://rahul-portfolio-krhj.onrender.com/",
  },
  {
    title: "Three.js Portfolio",
    category: "Frontend",
    year: "2025",
    image: threejsPortfolio,
    description:
      "An experimental animated portfolio exploring 3D, motion and interactive web experiences.",
    tech: ["React", "Three.js", "Framer Motion", "Tailwind CSS"],
    features: ["3D visuals", "Scroll animation", "Project showcase", "Contact form"],
    github: "https://github.com/rahulrp17/ThreeJs-Portfolio",
    demo: "https://threejs-portfolio-oih3.onrender.com/",
  },
  {
    title: "Portfolio Website",
    category: "Frontend",
    year: "2025",
    image: portfolioShot,
    description:
      "A premium personal portfolio built to showcase projects, skills and experience with polished motion.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    features: ["Responsive design", "Project showcase", "Contact form"],
    github: "https://github.com/rahulrp17/Rahul",
    demo: "https://rahul-17-dev.vercel.app/",
  },
  {
    title: "Authify",
    category: "Full Stack",
    year: "2026",
    image: authifyShot,
    description:
      "A JWT authentication system with secure registration, login and protected routes.",
    tech: ["React", "Tailwind CSS", "JWT", "REST API"],
    features: ["JWT authentication", "Login and registration", "Protected routes"],
    github: "https://github.com/rahulrp17/Authify",
    demo: "https://authify-for-security.vercel.app",
  },
  {
    title: "Weather App",
    category: "API",
    year: "2025",
    image: weatherShot,
    description:
      "A real-time weather app with location search, live forecasts and a responsive interface.",
    tech: ["React", "Weather API", "CSS"],
    features: ["Live weather data", "Location search", "Responsive UI"],
    github: "https://github.com/rahulrp17/Weather-App",
    demo: "https://weather-app-cvzb.onrender.com/",
  },
  {
    title: "Todo Application",
    category: "Frontend",
    year: "2025",
    image: todoShot,
    description:
      "A focused task manager with create, edit and delete flows and a clean responsive UI.",
    tech: ["React", "Tailwind CSS"],
    features: ["Add tasks", "Edit tasks", "Delete tasks", "Responsive UI"],
    github: "https://github.com/rahulrp17/Todo_Applicaton",
    demo: "https://todo-applicaton.onrender.com/",
  },
];

export const projectCategories = ["All", "Full Stack", "Frontend", "API"];

export default skills;
