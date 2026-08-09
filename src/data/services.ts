export interface ServiceItem {
  id: string;
  slug: string;
  iconName: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  useCases: string[];
  deliverables: string[];
  techStack: string[];
  targetAudience: string;
  accentGradient: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "business-websites",
    slug: "business-websites",
    iconName: "Globe",
    title: "Business Websites",
    shortDescription: "High-performance company sites, landing pages, corporate portals, and custom web experiences engineered for conversions.",
    fullDescription: "Your website is your 24/7 digital storefront. We design and build ultra-fast, search-optimized websites tailored to Kenyan market dynamics, helping corporate enterprises, schools, hotels, and professional service providers convert visitors into loyal clients.",
    useCases: [
      "Corporate & Enterprise Websites",
      "Schools & University Portals",
      "Hotels, Resorts & Restaurant Sites",
      "Professional Service & Agency Sites",
      "High-converting Campaign Landing Pages"
    ],
    deliverables: [
      "Custom responsive design (Mobile-first)",
      "Speed optimization (Sub-second page loads)",
      "Local SEO & Google Business optimization",
      "CMS integration (Sanity / Headless)",
      "WhatsApp & Lead capture integration"
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    targetAudience: "Companies, Institutions & Hospitality seeking strong digital presence.",
    accentGradient: "from-cyan-500 to-blue-600"
  },
  {
    id: "web-applications",
    slug: "web-applications",
    iconName: "Layout",
    title: "Web Applications",
    shortDescription: "Custom management systems, analytics dashboards, customer portals, and cloud software built for complex operational workflows.",
    fullDescription: "Replace spreadsheets and disconnected tools with tailored web applications. We build secure, multi-tenant web platforms that centralize your data, streamline user permissions, and give leadership real-time visibility into business operations.",
    useCases: [
      "School Management & Student Information Systems",
      "ISP Billing & Bandwidth Management Dashboards",
      "Client Self-Service & Member Portals",
      "Custom Enterprise Resource Planning (ERP)",
      "Real Estate & Property Management Dashboards"
    ],
    deliverables: [
      "Role-based access control (RBAC)",
      "Real-time analytics & reporting dashboards",
      "REST & GraphQL API architecture",
      "Automated PDF & Excel report generation",
      "Database schema & security configuration"
    ],
    techStack: ["React", "Next.js", "Node.js", "PostgreSQL", "Supabase", "Redis"],
    targetAudience: "Growing enterprises needing tailored internal tools and SaaS systems.",
    accentGradient: "from-emerald-400 to-teal-600"
  },
  {
    id: "mobile-applications",
    slug: "mobile-applications",
    iconName: "Smartphone",
    title: "Mobile Applications",
    shortDescription: "Native and cross-platform iOS & Android mobile apps engineered for reliability, offline support, and M-Pesa integration.",
    fullDescription: "Put your services directly in your customers' hands with intuitive mobile applications. Designed for low data usage and intermittent connectivity common across East Africa, our mobile apps deliver butter-smooth performance and seamless M-Pesa payments.",
    useCases: [
      "Customer Order & Loyalty Apps",
      "Field Staff & Delivery Tracking Apps",
      "Utility & Micro-billing Consumer Apps",
      "Healthcare & Appointment Booking Apps",
      "Fintech & Micro-loans Interfaces"
    ],
    deliverables: [
      "Cross-platform iOS & Android build",
      "Offline data synchronization",
      "Push notification architecture",
      "M-Pesa Express & STK Push integration",
      "Google Play Store & Apple App Store deployment"
    ],
    techStack: ["React Native", "Flutter", "TypeScript", "Firebase", "SQLite"],
    targetAudience: "Brands, delivery networks, and services expanding to mobile-first consumers.",
    accentGradient: "from-violet-500 to-purple-600"
  },
  {
    id: "e-commerce",
    slug: "e-commerce",
    iconName: "ShoppingCart",
    title: "E-commerce & Stores",
    shortDescription: "High-converting online stores with instant M-Pesa STK Push, order management, automated receipting, and inventory syncing.",
    fullDescription: "Turn browsers into buyers with custom e-commerce experiences built specifically for Kenyan commerce. Integrated directly with Safaricom M-Pesa, card gateways, local courier logistics, and SMS notifications.",
    useCases: [
      "Retail Stores & Fashion Outlets",
      "Wholesale & B2B Ordering Platforms",
      "Fresh Produce & Grocery Delivery",
      "Electronics & Gadget Shops",
      "Subscription & Recurring Billing Services"
    ],
    deliverables: [
      "Custom store design & product catalog",
      "Automated M-Pesa Express (STK Push) checkout",
      "Real-time inventory & stock tracking",
      "Order status SMS notifications",
      "Merchant analytics & daily payout reports"
    ],
    techStack: ["Next.js", "Tailwind CSS", "Shopify / Custom Backend", "M-Pesa Daraja API", "PostgreSQL"],
    targetAudience: "Retailers and wholesalers scaling online sales in Kenya and East Africa.",
    accentGradient: "from-amber-400 to-orange-600"
  },
  {
    id: "business-automation",
    slug: "business-automation",
    iconName: "Cpu",
    title: "Business Automation",
    shortDescription: "POS systems, automated invoicing, inventory management, SMS dispatchers, and workflow engines that eliminate manual work.",
    fullDescription: "Free your staff from repetitive manual data entry. We design end-to-end automation pipelines that connect your sales channels, POS hardware, accounting software, SMS alerts, and WhatsApp business channels into one frictionless workflow.",
    useCases: [
      "Point of Sale (POS) Hardware & Software Suites",
      "Automated SMS & WhatsApp Invoice Reminders",
      "Multi-branch Inventory Syncing",
      "KRA TIMS / ETIMS Tax Device Integration",
      "Automated Staff Shift & Attendance Tracking"
    ],
    deliverables: [
      "Custom POS application with receipt printing",
      "Automated KRA eTIMS invoice generation",
      "SMS & WhatsApp automated notification triggers",
      "Branch-level stock transfer workflows",
      "Executive summary automated email reports"
    ],
    techStack: ["Node.js", "Python", "PostgreSQL", "Twilio / Africa's Talking", "Docker"],
    targetAudience: "Multi-branch retail, restaurants, hardware stores, and service businesses.",
    accentGradient: "from-blue-500 to-indigo-600"
  },
  {
    id: "deployment-support",
    slug: "deployment-support",
    iconName: "Server",
    title: "Deployment & Support",
    shortDescription: "Cloud hosting, domain setup, database management, security hardening, and 24/7 maintenance to keep systems rock-solid.",
    fullDescription: "Software requires proactive management to stay fast, secure, and available. We handle infrastructure management, automated database backups, security patches, domain management, and high-availability cloud deployments so you can focus on growing your business.",
    useCases: [
      "AWS / GCP / Vercel Cloud Migration",
      "Domain (.co.ke & .com) & SSL Management",
      "Database Backup & Disaster Recovery Setup",
      "24/7 SLA Technical Support & Maintenance",
      "Legacy Codebase Refactoring & Optimization"
    ],
    deliverables: [
      "CI/CD deployment pipelines",
      "99.9% uptime SLA monitoring & alerts",
      "Automated daily encrypted database backups",
      "Web Application Firewall (WAF) & SSL config",
      "Dedicated technical support desk"
    ],
    techStack: ["Vercel", "AWS", "Google Cloud", "Docker", "Cloudflare", "GitHub Actions"],
    targetAudience: "Businesses requiring reliable infrastructure and ongoing technical care.",
    accentGradient: "from-teal-400 to-emerald-600"
  }
];
