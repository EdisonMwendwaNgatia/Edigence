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
  }
];
