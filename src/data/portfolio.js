/** Portfolio content shared across pages — sourced from Umair Ahmed's resume. */
import notepadImg from "@/assets/projects/notepad_preview.jpg";
import weatherImg from "@/assets/projects/weather_preview.jpg";
import quizImg from "@/assets/projects/quiz_preview.jpg";
import avoImg from "@/assets/projects/avo_preview.jpg";
import cafedineImg from "@/assets/projects/cafedine_preview.jpg";
import heptaImg from "@/assets/projects/hepta_preview.jpg";

export const PROFILE = {
  name: "Umair Ahmed",
  role: "Frontend Developer",
  tagline: "React JS • Tailwind CSS • Figma",
  location: "Sialkot, Punjab, Pakistan",
  timezone: "Asia/Karachi",
  timezoneLabel: "PKT / UTC+5",
  email: "7umairahmed7@gmail.com",
  phone: "+92 370 7360782",
  phoneHref: "tel:+923707360782",
  whatsappHref: "https://wa.me/923707360782",
  github: "github.com/7umair-ahmed7",
  githubUrl: "https://github.com/7umair-ahmed7",
  avatar: "https://github.com/7umair-ahmed7.png",
};

export const CONTACT_EMAIL = PROFILE.email;

export const NAV_LINKS = [
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/contact", label: "Contact" },
];

export const SOCIAL_LINKS = [
  { label: "GitHub", href: PROFILE.githubUrl },
  { label: "Email", href: `mailto:${PROFILE.email}` },
  { label: "WhatsApp", href: PROFILE.whatsappHref },
];

export const WORK_FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "react", label: "React JS" },
  { id: "javascript", label: "JavaScript Apps" },
  { id: "clone", label: "Website Clones" },
];

export const WORK_PROJECTS = [
  {
    title: "Notepad React App",
    category: "react",
    categoryLabel: "React JS",
    image: notepadImg,
    badgeIcon: "edit_note",
    badge: "Notes + To-dos",
    context: "Personal Project",
    year: "",
    summary:
      "A multifunctional note-taking and to-do list app built with React.js and Tailwind CSS.",
    highlights: [
      "State management with React hooks for notes and tasks",
      "Dynamic UI updates and instant search across notes",
    ],
    stack: ["React JS", "Tailwind CSS", "Hooks"],
    repo: "https://github.com/7umair-ahmed7/notepad-REACT-JS",
    live: "https://notepad-react-js.vercel.app",
  },
  {
    title: "Weather App",
    category: "javascript",
    categoryLabel: "JavaScript Apps",
    image: weatherImg,
    badgeIcon: "cloud",
    badge: "Live weather API",
    context: "Personal Project",
    year: "",
    summary:
      "A weather app that fetches live data from an external API with city search and error handling.",
    highlights: [
      "Fetches live weather data from an external API",
      "Dynamic city search with clear error states",
    ],
    stack: ["JavaScript", "HTML5", "CSS3", "REST API"],
    repo: "https://github.com/7umair-ahmed7/weather-app-JS",
    live: "https://weather-app-js-gold-gamma.vercel.app",
  },
  {
    title: "Quiz App",
    category: "javascript",
    categoryLabel: "JavaScript Apps",
    image: quizImg,
    badgeIcon: "quiz",
    badge: "Score tracking",
    context: "Personal Project",
    year: "",
    summary:
      "An interactive quiz with dynamic question rendering, score tracking and real-time answer feedback.",
    highlights: [
      "Questions rendered dynamically with vanilla JavaScript",
      "Responsive UI with instant right / wrong feedback",
    ],
    stack: ["JavaScript", "HTML5", "CSS3", "DOM"],
    repo: "https://github.com/7umair-ahmed7/quiz-app-JS",
  },
  {
    title: "Avo Clone",
    category: "clone",
    categoryLabel: "Website Clones",
    image: avoImg,
    badgeIcon: "devices",
    badge: "Responsive replica",
    context: "Ezitech Internship",
    year: "2025",
    summary: "A modern business website replica built with semantic HTML and responsive CSS.",
    highlights: ["Semantic, accessible page structure", "Responsive layouts across screen sizes"],
    stack: ["HTML5", "CSS3", "Responsive Design"],
    repo: "https://github.com/7umair-ahmed7/avo-clone",
    live: "https://avo-clone.vercel.app",
  },
  {
    title: "Cafedine Clone",
    category: "clone",
    categoryLabel: "Website Clones",
    image: cafedineImg,
    badgeIcon: "restaurant",
    badge: "Restaurant site",
    context: "Ezitech Internship",
    year: "2025",
    summary: "A restaurant-style responsive website built with flex layouts and media queries.",
    highlights: [
      "Flexbox layouts for menus and sections",
      "Media queries for mobile, tablet and desktop",
    ],
    stack: ["HTML5", "CSS3", "Flexbox", "Media Queries"],
    repo: "https://github.com/7umair-ahmed7/cafedine-clone",
    live: "https://cafedine-clone.vercel.app",
  },
  {
    title: "Hepta Clone",
    category: "clone",
    categoryLabel: "Website Clones",
    image: heptaImg,
    badgeIcon: "web",
    badge: "Interactive clone",
    context: "Ezitech Internship",
    year: "2025",
    summary: "A responsive recreation of the Hepta website with interactivity added in JavaScript.",
    highlights: [
      "Pixel-close recreation of the original layout",
      "JavaScript interactions and responsive UI",
    ],
    stack: ["HTML5", "CSS3", "JavaScript"],
    repo: "https://github.com/7umair-ahmed7/hepta-clone",
    live: "https://hepta-clone-mocha.vercel.app",
  },
];

export const SKILL_GROUPS = [
  {
    icon: "code",
    title: "Languages & Tools",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "Git", "GitHub", "WordPress"],
  },
  { icon: "deployed_code", title: "Frameworks & Libraries", items: ["React JS", "Tailwind CSS"] },
  {
    icon: "palette",
    title: "Design & UI/UX",
    items: ["Figma", "Responsive Web Design", "DOM Manipulation"],
  },
  { icon: "rocket_launch", title: "Deployment", items: ["Vercel"] },
  {
    icon: "psychology",
    title: "Soft Skills",
    items: ["Problem-solving", "Attention to detail", "Quick learning", "Time management"],
  },
];

export const EXPERIENCE = [
  {
    years: "Jan 2025 — Jun 2025",
    title: "Frontend Developer Intern (Remote)",
    company: "Ezitech Institute",
    place: "Rawalpindi, Pakistan",
    points: [
      "Built and deployed responsive, user-friendly website clones using HTML, CSS, and JavaScript.",
      "Gained practical experience in layout design, interactivity, and responsive UI development.",
      "Deployed projects using Vercel.",
      "Contributed to multiple frontend projects under mentorship and learned to follow best development practices.",
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "Vercel"],
  },
];

export const EDUCATION = [
  {
    title: "Intermediate — Computer Science",
    school: "Superior Group of Colleges, Sialkot",
    year: "2026",
    score: "87.7%",
  },
  {
    title: "Matriculation — Computer Science",
    school: "American Grammar School, Sialkot",
    year: "2024",
    score: "92%",
  },
];

export const CERTIFICATIONS = [
  { title: "Internship Certificate", issuer: "Ezitech Institute", year: "2025" },
];

export const LANGUAGES = [
  { name: "Urdu", level: "Native" },
  { name: "English", level: "Intermediate" },
];
