/** Portfolio content shared across pages — sourced from Umair Ahmed's resume. */
import notepadImg from "@/assets/projects/notepad_preview.jpg";
import weatherImg from "@/assets/projects/weather_preview.jpg";
import quizImg from "@/assets/projects/quiz_preview.jpg";
import avoImg from "@/assets/projects/avo_preview.jpg";
import cafedineImg from "@/assets/projects/cafedine_preview.jpg";
import heptaImg from "@/assets/projects/hepta_preview.jpg";

export const PROFILE = {
  name: "Umair Ahmed",
  role: "Web Developer",
  tagline: "WordPress • Shopify • React JS • Figma",
  location: "Sialkot, Punjab, Pakistan",
  timezone: "Asia/Karachi",
  timezoneLabel: "PKT / UTC+5",
  email: "7umairahmed7@gmail.com",
  phone: "+92 370 7360782",
  phoneHref: "tel:+923707360782",
  whatsappHref: "https://wa.me/923707360782",
  github: "github.com/7umair-ahmed7",
  githubUrl: "https://github.com/7umair-ahmed7",
  linkedinUrl: "https://www.linkedin.com/in/7umair-ahmed7",
  portfolioUrl: "https://umair-ahmed-developer.vercel.app/",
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
  { label: "LinkedIn", href: PROFILE.linkedinUrl },
  { label: "Email", href: `mailto:${PROFILE.email}` },
  { label: "WhatsApp", href: PROFILE.whatsappHref },
];

export const WORK_FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "wordpress", label: "WordPress" },
  { id: "react", label: "React JS" },
  { id: "javascript", label: "JavaScript Apps" },
  { id: "clone", label: "Website Clones" },
];

export const WORK_PROJECTS = [
  {
    title: "Waiwant Restaurant Website",
    category: "wordpress",
    categoryLabel: "WordPress",
    image: "/images/waiwant-home.png",
    badgeIcon: "restaurant",
    badge: "Figma → WordPress",
    context: "UI/UX & WordPress Build",
    year: "2025",
    summary:
      "Complete 4-page restaurant website (Home, Menu, News, and Reservation) designed end-to-end in Figma and built in WordPress with Elementor.",
    highlights: [
      "Full UI/UX prototype created in Figma before WordPress implementation",
      "Custom menu sections, news/FAQ accordion, and online table reservation form",
    ],
    stack: ["WordPress", "Elementor", "Figma", "Responsive Design"],
    screenshots: [
      { label: "Home Page", src: "/images/waiwant-home.png" },
      { label: "Menu Page", src: "/images/waiwant-menu.png" },
      { label: "News & FAQs", src: "/images/waiwant-news.png" },
      { label: "Reservation Page", src: "/images/waiwant-reservation.png" },
    ],
    driveUrl: "https://drive.google.com/file/d/1GkBAXuF6_dh37ntPBDFnsGabaGGNwMiJ/view?usp=sharing",
  },
 
  {
    title: "Notepad React App",
    category: "react",
    categoryLabel: "React JS",
    image: notepadImg,
    badgeIcon: "edit_note",
    badge: "Notes + To-dos",
    context: "Personal Project",
    year: "2025",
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
    year: "2025",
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
    year: "2025",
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
    icon: "web",
    title: "CMS & E-Commerce",
    items: [
      "WordPress",
      "Custom Theme Development",
      "Elementor",
      "WooCommerce",
      "Shopify",
      "Plugin Integration",
    ],
  },
  {
    icon: "code",
    title: "Frontend Development",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React JS", "Tailwind CSS", "DOM Manipulation"],
  },
  {
    icon: "palette",
    title: "UI/UX & Design",
    items: ["Figma", "Wireframing", "Interface Design", "Prototyping", "Responsive Web Design"],
  },
  {
    icon: "rocket_launch",
    title: "Deployment & Version Control",
    items: [
      "Git",
      "GitHub",
      "Vercel",
      "Shared Hosting",
      "WordPress Deployment",
      "Domain & DNS Setup",
      "Website Migration",
    ],
  },
  {
    icon: "psychology",
    title: "Soft Skills",
    items: ["Problem-solving", "Attention to detail", "Quick learning", "Time management"],
  },
];

export const EXPERIENCE = [
  {
    years: "Oct 2025",
    title: "WordPress Developer Intern (Remote)",
    company: "Innova Corex Institute",
    place: "Karachi, Pakistan",
    points: [
      "Developed B-Writes, a custom WordPress theme built from scratch to implement core template hierarchy and theme file structure.",
      "Built UrbanWear Hub, a mini e-commerce website using WordPress, Elementor, custom styling, and plugin integrations.",
      "Worked hands-on with WordPress templates, custom CSS, theme customization, and CMS site architecture.",
    ],
    tags: ["WordPress", "Custom Themes", "Elementor", "WooCommerce"],
  },
  {
    years: "Jul 2025",
    title: "Frontend Developer Intern (Remote)",
    company: "Innova Corex Institute",
    place: "Karachi, Pakistan",
    points: [
      "Engineered interactive frontend modules using HTML5, CSS3, and JavaScript, including Eslider, fi-count, authentication UI, parallax effects, Serpro, and you-calculate.",
      "Consolidated all standalone modules into a unified multi-feature capstone web project hosted on GitHub.",
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "Git & GitHub"],
  },
  {
    years: "Jan 2025 — Jun 2025",
    title: "Frontend Developer Intern (Remote)",
    company: "Ezitech Institute",
    place: "Rawalpindi, Pakistan",
    points: [
      "Built and deployed responsive, user-friendly website clones (Avo, Cafedine, Hepta) using semantic HTML5, CSS3, and JavaScript.",
      "Gained practical experience in Flexbox, media queries, interactivity, and responsive UI development.",
      "Deployed projects to live URLs using Vercel and followed structured Git workflows.",
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "Vercel"],
  },
];

export const EDUCATION = [
  {
    title: "BS Computer Science (BSCS)",
    school: "University of Management and Technology (UMT), Sialkot",
    year: "2026 — Present",
    score: "1st Semester",
  },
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
  {
    title: "Frontend Developer Internship Certificate",
    issuer: "Innova Corex Institute",
    year: "2025",
  },
  { title: "Internship Certificate", issuer: "Ezitech Institute", year: "2025" },
];

export const LANGUAGES = [
  { name: "Urdu", level: "Native" },
  { name: "English", level: "Intermediate" },
];