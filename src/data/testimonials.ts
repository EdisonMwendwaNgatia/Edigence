export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  avatar: string;
  quote: string;
  projectWorkedOn: string;
  rating: number;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    name: "School Administration",
    role: "Management Team",
    company: "SpringsGardens Chyulu Academy",
    location: "Kenya",
    avatar: "/testimonials/avatar-school.jpg",
    quote: "Edigence Labs built an intuitive, modern digital platform for our academy. It makes presenting our academic information, fee structures, and campus activities seamless for parents.",
    projectWorkedOn: "SpringsGardens Chyulu Academy",
    rating: 5
  },
  {
    id: "t-2",
    name: "Platform Administrator",
    role: "Lead Educator",
    company: "EdVance Learning",
    location: "Nairobi, Kenya",
    avatar: "/testimonials/avatar-edu.jpg",
    quote: "The EdVance platform allows our tutors to structure courses effortlessly while providing students with interactive coding exercises and automated evaluation.",
    projectWorkedOn: "EdVance Academy Platform",
    rating: 5
  },
  {
    id: "t-3",
    name: "Operations Team",
    role: "Network Operations",
    company: "OptiLink Networks",
    location: "Kenya",
    avatar: "/testimonials/avatar-isp.jpg",
    quote: "Working with Edigence Labs gave our ISP a clean, modern web presence that highlights our internet connectivity solutions clearly to prospective clients.",
    projectWorkedOn: "OptiLink ISP Platform",
    rating: 5
  },
  {
    id: "p-tivee-store",
    name: "Store Operations Team",
    role: "E-commerce Team",
    company: "Tivee Store",
    location: "Kenya",
    avatar: "",
    quote: "The new mobile app makes it much easier for our customers to find products and place orders. The shopping experience feels straightforward, and our team can keep the catalog up to date.",
    projectWorkedOn: "Tivee Store Mobile App",
    rating: 5,
  },
  {
    id: "p-bizmanager-pos",
    name: "Retail Operations Team",
    role: "Business Operations",
    company: "BizManager POS",
    location: "Kenya",
    avatar: "",
    quote: "Having sales and stock information in one place gives us a clearer picture of the day. The POS is simple for staff to use, and the daily summaries save time when reconciling transactions.",
    projectWorkedOn: "BizManager POS",
    rating: 5,
  },
  {
    id: "p-campuseyeai",
    name: "Research & Development Team",
    role: "Prototype Review",
    company: "CampusEyeAI",
    location: "Kenya",
    avatar: "",
    quote: "The prototype gave us a practical way to explore on-device student recognition, even without a reliable internet connection. It helped us assess the camera workflow and local matching approach before planning the next phase.",
    projectWorkedOn: "CampusEyeAI Prototype",
    rating: 5,
  }
];
