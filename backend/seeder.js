require('dotenv').config();
const dns = require('node:dns');
const mongoose = require('mongoose');

dns.setServers(['1.1.1.1', '8.8.8.8']);

const url = process.env.MONGODB_URI;

const profileData = {
  name: "Krunal Ivolkar",
  headline: "Next.js / Full Stack Developer",
  bio: "I am a Full Stack Developer specializing in modern web technologies. I focus on creating premium, high-performance applications with React, Next.js, and NestJS.",
  specializations: ["Next.js", "React", "NestJS", "MongoDB"],
  currentFocus: ["Next.js", "TypeScript", "NestJS Architecture"],
  futureGoals: "Building scalable full-stack applications",
};

const skillsData = [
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

const projectsData = [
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

const experienceData = [
  {
    role: "Full Stack Developer",
    organization: "Tech Innovators",
    startDate: "2024",
    endDate: "Present",
    isCurrent: true,
    responsibilities: ["Spearheading the development of highly scalable web applications..."],
    technologies: ["Next.js", "NestJS", "TypeScript"],
  },
  {
    role: "Frontend Developer",
    organization: "Creative Solutions",
    startDate: "2023",
    endDate: "2024",
    isCurrent: false,
    responsibilities: ["Built dynamic user interfaces and optimized core web vitals."],
    technologies: ["React.js", "JavaScript", "Tailwind"],
  }
];

async function seed() {
  try {
    await mongoose.connect(url);
    console.log("Connected to MongoDB for Seeding!");

    const db = mongoose.connection.db;

    await db.collection('profiles').deleteMany({});
    await db.collection('profiles').insertOne(profileData);
    console.log("Profile seeded");

    await db.collection('skills').deleteMany({});
    await db.collection('skills').insertMany(skillsData);
    console.log("Skills seeded");

    await db.collection('projects').deleteMany({});
    await db.collection('projects').insertMany(projectsData);
    console.log("Projects seeded");

    await db.collection('experiences').deleteMany({});
    await db.collection('experiences').insertMany(experienceData);
    console.log("Experiences seeded");

    console.log("All data seeded successfully!");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
