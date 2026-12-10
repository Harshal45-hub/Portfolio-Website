import {
  FaReact, FaNodeJs, FaGitAlt, FaMobileAlt
} from 'react-icons/fa'
import {
  SiTypescript, SiJavascript, SiRedux, SiFirebase,
  SiMongodb, SiExpress, SiAndroidstudio
} from 'react-icons/si'
import { TbApi } from 'react-icons/tb'
import { BiNetworkChart } from 'react-icons/bi'
import { VscVscode } from 'react-icons/vsc'

export const navLinks = [
  { id: 'about', title: 'About' },
  { id: 'tech', title: 'Tech Stack' },
  { id: 'projects', title: 'Projects' },
  { id: 'experience', title: 'Experience' },
  { id: 'contact', title: 'Contact' }
]

export const heroDetails = {
  greeting: "Hi, I'm Harshal Sonar",
  subtitle: "React Native CLI Mobile Developer",
  tags: ["React Native", "TypeScript", "Node.js", "MongoDB"]
}

export const socialLinks = {
  github: import.meta.env.VITE_GITHUB_PROFILE,
  linkedin: import.meta.env.VITE_LINKEDIN_PROFILE,
  twitter: import.meta.env.VITE_TWITTER_PROFILE
}

export const aboutDetails = {
  bio: "I'm a passionate Mobile Developer specializing in React Native CLI and the MERN stack. I build high-performance, cross-platform mobile applications with cinematic, smooth, and intuitive user experiences. Currently pursuing my Computer Engineering degree at Vidyavardhini College of Engineering & Technology, Vasai.",
  location: "Mumbai, Maharashtra",
  email: "sonarharshal18@gmail.com",
  education: "B.Tech — Computer Engineering",
  cgpa: "7.0 – 8.0 CGPA"
}

export const techStack = [
  { name: 'React Native', icon: FaReact, color: '#61DAFB' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
  { name: 'Redux Toolkit', icon: SiRedux, color: '#764ABC' },
  { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
  { name: 'Node.js', icon: FaNodeJs, color: '#339933' },
  { name: 'Express.js', icon: SiExpress, color: '#FFFFFF' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  { name: 'REST API', icon: TbApi, color: '#00E676' },
  { name: 'Socket.IO', icon: BiNetworkChart, color: '#010101' },
  { name: 'React Navigation', icon: FaMobileAlt, color: '#8A2BE2' },
  { name: 'Git', icon: FaGitAlt, color: '#F05032' },
  { name: 'Android Studio', icon: SiAndroidstudio, color: '#3DDC84' },
  { name: 'VS Code', icon: VscVscode, color: '#007ACC' },
]

export const projects = [
  {
    id: 'dripnxt',
    title: 'Basic-E-Commerce',
    type: 'Premium On-Demand App',
    description: 'A basic e-commerce app that allows users to explore products, browse categories, and save favorite items.Features a clean interface with responsive design for an enjoyable mobile shopping experience.',
    features: [
      'User Authentication',
      'Service Booking',
      'Live Order Tracking',
      'Push Notifications',
      'Firebase Backend',
      'Admin Dashboard'
    ],
    tech: ['React Native', 'TypeScript', 'Redux Toolkit', 'Firebase', 'Maps'],
    images: [
      "/images/basicEcommerce1.png",
      "/images/basicEcommerce2.png"
    ],
    color: 'from-blue-500/20 to-violet-500/20',
    githubUrl: import.meta.env.VITE_GITHUB_DRIPNXT
  },
  {
    id: 'farmlink',
    title: 'FarmLink',
    type: 'Smart Farming Platform',
    description: 'A smart farming solution connecting farmers directly with buyers. Helps farmers sell products, get AI crop suggestions, and access agricultural services.',
    features: [
      'Farmer Marketplace',
      'Crop Recommendation',
      'Product Listings',
      'Weather Integration',
      'Agriculture Dashboard'
    ],
    tech: ['React Native', 'Node.js', 'MongoDB', 'AI API'],
    images: [
      "/images/Farmlink1.png",
      "/images/Farmlink2.png"
    ],
    color: 'from-emerald-500/20 to-teal-500/20',
    githubUrl: import.meta.env.VITE_GITHUB_FARMLINK
  },
  {
    id: 'videostreaming',
    title: 'Velora',
    type: 'Video Streaming Platform',
    description: 'A modern video streaming mobile application built with React Native. Features seamless video playback, personalized recommendations, and a sleek dark-mode UI.',
    features: [
      'Video Playback',
      'Categories',
      'User Profiles',
      'Search functionality',
      'Watch History',
      'Custom Video Player'
    ],
    tech: ['React Native', 'TypeScript', 'Node.js', 'MongoDB'],
    images: [
      "/images/Velora1.png"
    ],
    color: 'from-purple-500/20 to-pink-500/20',
    githubUrl: import.meta.env.VITE_GITHUB_VELORA
  },
  {
    id: 'netless',
    title: 'NetLess',
    type: 'Offline-First AI Knowledge Assistant',
    description: 'An AI-powered knowledge assistant designed for students with limited or unreliable internet connectivity. NetLess uses Retrieval-Augmented Generation (RAG) to retrieve relevant information from offline knowledge packs and generate intelligent, context-aware answers using the Gemma 3 model. It provides reliable, source-backed responses without requiring constant internet connectivity.',
    features: [
      'Offline-First AI Assistance',
      'Retrieval-Augmented Generation (RAG)',
      'Offline Knowledge Packs',
      'Gemma 3 Language Model',
      'Semantic Search',
      'Context-Aware Responses',
      'Source-Cited Answers',
      'Low-End Device Optimization'
    ],
    tech: [
      'React Native',
      'TypeScript',
      'Gemma 3',
      'pgvector',
      'RAG'
    ],
    images: [
      "/images/Netless1.webp",
      "/images/Netless2.webp",
      "/images/Netless3.webp",
      "/images/Netless4.webp",
      "/images/Netless5.webp",
      "/images/Netless6.webp",
      "/images/Netless7.webp",
      "/images/Netless8.webp",
      "/images/Netless9.webp",
      "/images/Netless10.webp",
      "/images/Netless11.webp",
      "/images/Netless12.webp",
    ],
    color: 'from-cyan-500/20 to-blue-500/20',
    githubUrl: import.meta.env.VITE_GITHUB_NETLESS || 'https://github.com/Harshal45-hub/AIbot'
  }
]

export const stats = [
  { id: 1, title: "Projects Completed", value: 10, suffix: "+" },
  { id: 2, title: "Technologies Learned", value: 15, suffix: "+" },
  { id: 3, title: "Successful Apps", value: 4, suffix: "" },
  { id: 4, title: "Years of Learning", value: 2, suffix: "+" },
]

export const experience = [
  {
    id: 1,
    role: "Mobile App Developer",
    company: "Freelance",
    duration: "2025 - Present",
    desc: "Building cross-platform mobile apps for various clients using React Native CLI and TypeScript. Focused on high-performance animations and seamless UI/UX."
  },
  {
    id: 2,
    role: "Full Stack MERN Developer",
    company: "Personal Projects",
    duration: "2024 - 2025",
    desc: "Architected RESTful APIs and connected them to mobile frontends. Handled JWT authentication, MongoDB schema modeling, and real-time sockets."
  }
]
