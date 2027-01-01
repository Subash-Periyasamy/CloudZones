/**
 * Everything you are likely to edit lives in this file.
 */

// TODO: fill these in before publishing. Anything left empty is not shown.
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
  { href: "/#about", label: "About" },
  { href: "/#courses", label: "Courses" },
  { href: "/#internships", label: "Internships" },
  { href: "/#services", label: "Services" },
];

export const highlights = [
  { figure: "1000+", label: "Students Trained" },
  { figure: "100+", label: "Projects Delivered" },
  { figure: "Placement", label: "Support" },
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

/** `focus` is the part of the photo kept in view when it is cropped: across, then down. */
export const photos = [
  {
    src: "/images/training-session.jpg",
    alt: "A trainer holding a laptop and smiling while guiding students around a table",
    width: 1440,
    height: 1005,
    focus: "55% 40%",
  },
  {
    src: "/images/internship-group.jpg",
    alt: "A mentor sketching an idea on paper for a group of students sitting around a laptop",
    width: 900,
    height: 1000,
    focus: "50% 30%",
  },
  {
    src: "/images/classroom-mentor.jpg",
    alt: "A trainer walking between rows of students who are coding on laptops",
    width: 1200,
    height: 675,
    focus: "42% 50%",
  },
  {
    src: "/images/classroom-practice.jpg",
    alt: "A classroom of students practising on laptops with a trainer at the front",
    width: 1200,
    height: 675,
    focus: "60% 50%",
  },
];

/** The YouTube channel shown on the home page and in the footer. */
export const youtube = {
  name: "TalkToAI",
  handle: "@krishsanthiya",
  channel: "https://www.youtube.com/@krishsanthiya",
  videos: "140",
  text: "Want to become a Cloud Engineer? Watch tutorials, real-time projects and interview preparation from CloudZones, many of them in Tamil.",
  topics: ["AWS", "Kubernetes", "DevOps", "Terraform", "Linux", "Python", "Agentic AI", "Next.js", "React", "MERN Stack"],
};

export const leaders = [
  {
    id: "santhiya",
    name: "Mrs. Santhiya",
    role: "Founder & CEO",
    photo: "/images/santhiya.jpg",
    alt: "Mrs. Santhiya seated at a desk with a laptop, wearing a navy blazer",
    short: "Acclaimed educator, industry trainer and EdTech entrepreneur who has mentored thousands of students.",
    bio: [
      "Mrs. Santhiya is an acclaimed educator and EdTech entrepreneur who has mentored thousands of students through technology-focused, innovative and transformative programs.",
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

export const interests = ["Internship Programs", "Courses & Training", "Business Idea", "Something Else"] as const;
export type Interest = (typeof interests)[number];
