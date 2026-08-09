export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  client?: string;
  category: "Web Application" | "Business Automation" | "E-commerce" | "Business Website" | "Mobile Application";
  shortDescription: string;
  fullDescription: string;
  challenge?: string;
  solution?: string;
  features: string[];
  startingPrice: string;
  tags: string[];
  image?: string;
  featured: boolean;
  liveUrl?: string;
  yearCompleted?: string;
  isPrototype?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "edvance-academy",
    title: "EdVance Academy",
    slug: "edvance-academy",
    client: "EdVance Learning",
    category: "Web Application",
    startingPrice: "From KSh 30,000",
    shortDescription: "Interactive e-learning platform with course creation tools for tutors, student enrollment workflows, coding challenges, and AI-assisted assessments.",
    fullDescription: "EdVance Academy is a feature-rich e-learning platform engineered to support interactive course delivery and automated technical assessments. Tutors can build structured courses while students complete lessons, tackle hands-on coding challenges, and receive AI-assisted evaluation.",
    challenge: "Traditional course portals lack interactive code execution and automated assessment feedback for programming students.",
    solution: "Built a responsive web platform using Next.js and Supabase that integrates course creation workflows, student enrollment tracking, coding exercises, and AI-assisted code evaluation.",
    features: [
      "Tutor course creation & curriculum management",
      "Student enrollment & progress tracking",
      "Interactive coding challenges & exercises",
      "AI-assisted coding assessment engine",
      "Payment and enrollment checkout workflow"
    ],
    tags: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS"],
    featured: true,
    yearCompleted: "2025"
  },
  {
    id: "springsgardens-chyulu",
    title: "SpringsGardens Chyulu Academy",
    slug: "springsgardens-chyulu-academy",
    client: "SpringsGardens Chyulu Academy",
    category: "Business Website",
    startingPrice: "From KSh 10,000",
    shortDescription: "Official digital school platform presenting academic programs, campus media galleries, fee structures, and administrative information.",
    fullDescription: "A modern web platform for SpringsGardens Chyulu Academy designed to provide parents, guardians, and visitors with clear information regarding academic programs, campus facilities, digital media, and school fee structures.",
    challenge: "Parents required an easy-to-navigate digital platform to review school admissions, fee schedules, and academic activities online.",
    solution: "Developed a clean, fast website with Express backend APIs and Supabase data storage to present comprehensive school information, image/video galleries, and structured fee downloads.",
    features: [
      "School overview, mission & values presentation",
      "Academic programs & curriculum descriptions",
      "Photo and video campus gallery",
      "Digital fee structure & admissions documentation",
      "Parent inquiry and contact workflows"
    ],
    tags: ["Next.js", "Supabase", "Express", "TypeScript", "Tailwind CSS"],
    featured: true,
    yearCompleted: "2025"
  },
  {
    id: "optilink",
    title: "OptiLink ISP Platform",
    slug: "optilink",
    client: "OptiLink Networks",
    category: "Business Website",
    startingPrice: "From KSh 10,000",
    shortDescription: "Modern, responsive corporate website for an Internet Service Provider showcasing broadband packages and Wi-Fi connectivity solutions.",
    fullDescription: "OptiLink is a clean, fast corporate website for an Internet Service Provider (ISP). It showcases home and business broadband packages, Wi-Fi connectivity options, and customer support channels.",
    challenge: "The ISP needed a clear digital storefront to present service coverage, internet package tiers, and customer onboarding inquiries.",
    solution: "Engineered a modern, responsive website highlighting internet service plans, connectivity features, and streamlined contact forms.",
    features: [
      "Broadband internet package & plan showcase",
      "Home & business Wi-Fi solution guides",
      "Responsive mobile-first layout",
      "Customer service & installation inquiry forms",
      "Fast page performance & optimized SEO"
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    featured: true,
    yearCompleted: "2025"
  },
  {
    id: "tivee-store",
    title: "Tivee Store Mobile App",
    slug: "tivee-store",
    client: "Tivee Store",
    category: "E-commerce",
    startingPrice: "From KSh 25,000",
    shortDescription: "Cross-platform mobile e-commerce application featuring product catalog browsing, cart management, and seamless order checkout.",
    fullDescription: "Tivee Store is a mobile e-commerce application built with React Native and Expo. It allows users to browse product collections, filter items by category, manage their shopping carts, and place orders with Supabase backend synchronization.",
    challenge: "Building a fluid mobile shopping experience across both iOS and Android with real-time product updates.",
    solution: "Created a cross-platform mobile application using React Native, Expo, and Supabase for product catalog management, shopping cart state, and order processing.",
    features: [
      "Product catalog browsing & search",
      "Category filtering & detail views",
      "Interactive shopping cart & checkout flow",
      "Supabase realtime database synchronization",
      "Cross-platform iOS & Android compatibility"
    ],
    tags: ["React Native", "Expo", "Supabase", "TypeScript"],
    featured: true,
    yearCompleted: "2024"
  },
  {
    id: "bizmanager-pos",
    title: "BizManager POS",
    slug: "bizmanager-pos",
    client: "Edigence Labs Software",
    category: "Business Automation",
    startingPrice: "Custom Quote",
    shortDescription: "Business management and Point of Sale system for product cataloging, sales transaction recording, and store inventory tracking.",
    fullDescription: "BizManager POS is a practical management system designed to streamline retail operations. It provides business owners and staff with point-of-sale checkout capabilities, stock inventory tracking, and daily transaction logs.",
    challenge: "Businesses struggle with manual sales recording and lack centralized visibility into stock movements.",
    solution: "Developed an intuitive POS web application for recording cash/mobile sales, updating inventory balances automatically, and summarizing daily transactions.",
    features: [
      "Point of Sale (POS) checkout interface",
      "Product catalog & inventory stock tracking",
      "Sales transaction logging & receipt generation",
      "Daily transaction & sales summaries",
      "Role-based user permissions"
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    featured: true,
    yearCompleted: "2025"
  },
  {
    id: "campuseyeai",
    title: "CampusEyeAI (Facial Recognition Prototype)",
    slug: "campuseyeai",
    client: "Research & Development Prototype",
    category: "Mobile Application",
    startingPrice: "From KSh 50,000",
    shortDescription: "Computer-vision Android prototype leveraging CameraX and MobileFaceNet for local student face embedding generation and matching.",
    fullDescription: "CampusEyeAI is an R&D computer-vision prototype built natively for Android using Kotlin and Jetpack Compose. It uses CameraX for real-time camera frames and TensorFlow Lite / MobileFaceNet models to generate local face embeddings for offline student recognition workflows.",
    challenge: "Prototyping fast, on-device facial recognition without relying on external cloud APIs or high latency connections.",
    solution: "Designed an Android application utilizing CameraX, TensorFlow Lite, MobileFaceNet embeddings, and local Room database storage for student enrollment and face matching.",
    features: [
      "Real-time CameraX video frame processing",
      "TensorFlow Lite & MobileFaceNet facial feature extraction",
      "Student face enrollment & profile binding workflow",
      "On-device local Room database persistence",
      "Native Jetpack Compose UI architecture"
    ],
    tags: ["Kotlin", "Jetpack Compose", "CameraX", "TensorFlow Lite", "Room DB"],
    featured: true,
    yearCompleted: "2025",
    isPrototype: true
  }
];
