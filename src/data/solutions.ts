export interface SolutionItem {
  id: string;
  slug: string;
  industry: string;
  headline: string;
  description: string;
  keyFeatures: string[];
  iconName: string;
  accentColor: string;
}

export const SOLUTIONS: SolutionItem[] = [
  {
    id: "sol-education",
    slug: "education-schools",
    industry: "Education & Schools",
    headline: "Digital Portals, CBC Gradebooks & M-Pesa Fee Automation",
    description: "Empower school administrators, teachers, parents, and students with custom web and mobile school portals built for Kenyan primary, secondary, and tertiary institutions.",
    keyFeatures: [
      "M-Pesa STK Push Instant Fee Receipts",
      "CBC & 8-4-4 Digital Report Card Generator",
      "SMS Parent Attendance & Result Dispatcher",
      "Student Admission & Clearance Portal",
      "Library & Asset Management Module"
    ],
    iconName: "GraduationCap",
    accentColor: "from-cyan-500 to-blue-600"
  },
  {
    id: "sol-retail",
    slug: "retail-pos-inventory",
    industry: "Retail & Wholesale",
    headline: "Multi-Branch Cloud POS & KRA eTIMS Tax Automation",
    description: "Eliminate stock leakages and streamline daily retail checkout with custom POS hardware software integrations, branch stock transfer workflows, and automated KRA tax reporting.",
    keyFeatures: [
      "Fast Offline-First POS Checkout",
      "KRA eTIMS Automatic Payload Signing",
      "Barcode & Thermal Printer Integration",
      "Branch-to-Branch Stock Transfers",
      "Daily Profitability & Margin Analytics"
    ],
    iconName: "ShoppingBag",
    accentColor: "from-emerald-400 to-teal-600"
  },
  {
    id: "sol-hospitality",
    slug: "hospitality-tourism",
    industry: "Hospitality & Tourism",
    headline: "Direct Booking Engines, M-Pesa Checkout & Guest CRM",
    description: "Bypass high OTA commission fees with lightning-fast lodge websites, tour package booking engines, and automated guest reservation channels.",
    keyFeatures: [
      "Direct Room & Tour Reservation System",
      "Multi-Currency (USD/EUR/KES) Checkout",
      "M-Pesa & International Card Gateways",
      "Automated Guest Booking Confirmations",
      "Low-bandwidth Mobile Web Optimization"
    ],
    iconName: "Compass",
    accentColor: "from-amber-400 to-orange-600"
  },
  {
    id: "sol-isp-telecom",
    slug: "isp-telecom",
    industry: "ISPs & Telecom",
    headline: "Automated PPPoE Billing & Instant Mikrotik Line Control",
    description: "Scale your fiber or wireless ISP network with automated monthly M-Pesa subscription renewals and instant automated line unlock systems.",
    keyFeatures: [
      "Mikrotik Router API Automation",
      "Automated M-Pesa Renewal Webhooks",
      "Subscriber Self-Service WiFi Portal",
      "SMS Expiry & Reminder Triggers",
      "Bandwidth Speed-Tier Management"
    ],
    iconName: "Wifi",
    accentColor: "from-violet-500 to-purple-600"
  },
  {
    id: "sol-healthcare",
    slug: "healthcare-clinics",
    industry: "Healthcare & Clinics",
    headline: "Electronic Medical Records & Insurance Claim Systems",
    description: "Modernize clinic operations with secure EMR software, doctor queue management, drug inventory tracking, and insurance claims processing.",
    keyFeatures: [
      "Encrypted Patient Medical Histories",
      "Doctor Outpatient Queue Scheduler",
      "Pharmacy Drug Stock & Expiry Alerts",
      "NHIF / Private Insurance Billing",
      "Patient SMS Lab Result Alerts"
    ],
    iconName: "Activity",
    accentColor: "from-blue-500 to-indigo-600"
  },
  {
    id: "sol-logistics",
    slug: "logistics-transport",
    industry: "Logistics & Fleet",
    headline: "Dispatch Management, GPS Tracking & Waybill Automation",
    description: "Track shipments, automate driver payouts, and optimize fleet delivery schedules across Kenya with custom dispatch web and mobile portals.",
    keyFeatures: [
      "Driver Mobile App & GPS Tracking",
      "Customer Waybill Tracking Portal",
      "Automated Fuel & Expense Logs",
      "M-Pesa Driver Payout Integration",
      "POD (Proof of Delivery) Digital Signatures"
    ],
    iconName: "Truck",
    accentColor: "from-teal-400 to-emerald-600"
  }
];
