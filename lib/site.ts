/**
 * Everything you are likely to edit lives in this file.
 */

// TODO: fill these in before publishing. While empty, the site shows a [placeholder].
export const contact = {
  phone: "", // e.g. "+91 00000 00000"
  email: "",
  address: "",
};

/**
 * Where the enquiry form is sent. A static site has no server of its own, so
 * paste the URL of a form service here (Formspree, Getform, Basin and so on).
 * If this is empty, the form opens the visitor's email app addressed to
 * `contact.email` instead.
 */
export const formEndpoint = "";

export const nav = [
  { href: "/about/", label: "About us" },
  { href: "/#internships", label: "Internships" },
  { href: "/#courses", label: "Courses" },
  { href: "/#services", label: "Services" },
];

export const highlights = [
  { figure: "1000+", label: "Students trained" },
  { figure: "100+", label: "Projects delivered" },
  { figure: "Placement", label: "support" },
];

/** The four fields CloudZones both teaches and delivers. */
export const zones = [
  { id: "cloud", name: "Cloud" },
  { id: "ai", name: "AI and Machine Learning" },
  { id: "devops", name: "DevOps" },
  { id: "software", name: "Software Development" },
];

export const internshipPoints = [
  "Hands-on project work",
  "Guidance from people with IT experience",
  "Teamwork and problem-solving practice",
  "Career preparation and placement support",
];

export const courses = [
  { id: "cloud", name: "Cloud Computing", text: "Understand how to build and manage cloud infrastructure." },
  { id: "devops", name: "DevOps", text: "Learn automation, deployment and scaling." },
  { id: "ai", name: "AI and Machine Learning", text: "Explore how intelligent solutions are built." },
  { id: "software", name: "Software Development", text: "Create applications through practical exercises." },
];

export const services = [
  { id: "cloud", name: "Cloud Solutions", text: "Secure, scalable infrastructure" },
  { id: "devops", name: "DevOps Services", text: "Faster and more reliable releases" },
  { id: "ai", name: "AI and Machine Learning", text: "Smarter, data-driven solutions" },
  { id: "software", name: "Software Development", text: "Applications built around your needs" },
  { id: "consulting", name: "IT Consulting", text: "Clear technology strategy and guidance" },
];

export const leaders = [
  {
    id: "sandhiya",
    name: "Dr. Sandhiya",
    role: "Educator and EdTech entrepreneur",
    photo: "/images/dr-sandhiya.jpg",
    alt: "Dr. Sandhiya seated at a desk with a laptop, wearing a navy blazer",
    short: "Acclaimed educator, industry trainer and EdTech entrepreneur who has mentored thousands of students.",
    bio: [
      "Dr. Sandhiya is an acclaimed educator and EdTech entrepreneur who has mentored thousands of students through technology-focused, innovative and transformative programs.",
      "Her vision guides CloudZones in its mission to equip the next generation with the skills and confidence to build successful careers at leading technology companies and multinational corporations.",
    ],
  },
  {
    id: "subash",
    name: "Subash P",
    role: "Co-Founder",
    photo: "/images/subash.jpg",
    alt: "Subash P smiling, wearing a black suit and white shirt",
    short: "IT professional with over six years of experience, leading operations and business.",
    bio: [
      "Subash is an IT professional and Co-Founder of CloudZones, with over six years of experience in the IT industry. He is passionate about teaching and training students in leading technologies and preparing them for the expectations of top companies. His vision is to guide students towards rewarding careers at leading organisations.",
      "At CloudZones, Subash leads operations and business. He also focuses on delivering valuable services to companies, helping them strengthen their products and take their businesses to the next level.",
    ],
  },
];

export const interests = ["Internship programs", "Courses and training", "IT services", "Something else"] as const;
export type Interest = (typeof interests)[number];
