// This file mimics the future MongoDB data models.
// It will be replaced by API calls in Phase 13.

export const profileData = {
  name: "Krunal Ivolkar",
  headline: "Next.js / Full Stack Developer",
  bio: "I am a Full Stack Developer specializing in modern web technologies. I focus on creating premium, high-performance applications with React, Next.js, and NestJS.",
  specializations: ["Next.js", "React", "NestJS", "MongoDB"],
  currentFocus: ["Next.js", "TypeScript", "NestJS Architecture"],
  futureGoals: "Building scalable full-stack applications",
};

export const skillsData = [
  { name: "Next.js", category: "Frontend", proficiency: 90 },
  { name: "React.js", category: "Frontend", proficiency: 90 },
  { name: "Tailwind CSS", category: "Frontend", proficiency: 95 },
  { name: "Node.js", category: "Backend", proficiency: 85 },
  { name: "NestJS", category: "Backend", proficiency: 80 },
  { name: "Express", category: "Backend", proficiency: 85 },
  { name: "MongoDB", category: "Database", proficiency: 85 },
  { name: "TypeScript", category: "Language", proficiency: 90 },
  { name: "JavaScript", category: "Language", proficiency: 95 },
];

export const projectsData = [
  {
    title: "EdealIndia",
    slug: "edeal-india",
    shortDescription: "A full-scale e-commerce platform with authentication, cart management, and seamless checkouts.",
    technologies: ["Next.js", "NestJS", "MongoDB", "Tailwind CSS"],
    githubUrl: "#",
    liveUrl: "#",
    featured: true,
  },
  {
    title: "Smart Expense Manager",
    slug: "smart-expense-manager",
    shortDescription: "A comprehensive dashboard for tracking personal finance, generating insights, and budgeting.",
    technologies: ["React Node", "Express", "MongoDB", "Chart.js"],
    githubUrl: "#",
    liveUrl: "#",
    featured: true,
  },
  {
    title: "Women Safety System",
    slug: "women-safety-system",
    shortDescription: "A real-time distress alert application integrated with geolocation tracking.",
    technologies: ["React Native", "Node.js", "Socket.io"],
    githubUrl: "#",
    liveUrl: "#",
    featured: false,
  },
];

export const experienceData = [
  {
    role: "Full Stack Developer",
    organization: "Tech Innovators",
    startDate: "2024",
    endDate: "Present",
    isCurrent: true,
    description: "Spearheading the development of highly scalable web applications...",
    technologies: ["Next.js", "NestJS", "TypeScript"],
  },
  {
    role: "Frontend Developer",
    organization: "Creative Solutions",
    startDate: "2023",
    endDate: "2024",
    isCurrent: false,
    description: "Built dynamic user interfaces and optimized core web vitals.",
    technologies: ["React.js", "JavaScript", "Tailwind"],
  }
];
