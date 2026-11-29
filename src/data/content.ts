// All the words and links on the site live here. Edit this file to change the
// content; the components only handle layout and styling.
import type { IconName } from "../components/icons";

export const site = {
  url: "https://thabiso-bosetsi.onrender.com/", // fallback only; the real address is SITE_URL in render.yaml
  name: "Thabiso Bosetsi",
  title: "Thabiso Bosetsi | Software Developer",
  description:
    "Hi, I'm Thabiso Bosetsi, a software developer and Computer Science student at TUT in South Africa. I work across the stack in Java, C# and JavaScript, with a soft spot for backend systems.",
  jobTitle: "Software Developer",
  country: "ZA",
  github: "https://github.com/ThabisoJ072",
  ogImage: "/og-image.png",
};

export const nav = {
  links: [
    { label: "About me", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
};

// The first screen of the page.
export const intro = {
  greeting: "Hi, I'm",
  firstName: "Thabiso",
  lastName: "Bosetsi",
  welcome: "Welcome to my portfolio",
  role: "Software Developer",
  place: "South Africa",
  photo: "/images/thabiso-bosetsi-seated-square",
  scrollLabel: "Scroll",
};

export const hero = {
  eyebrow: "About me",
  name: "Thabiso Bosetsi",
  role: "Software Developer",
  description:
    "I'm a software developer and Computer Science student at TUT, where Java has been my main language. I enjoy building complete systems, and I have a soft spot for the side most people never see: the APIs and databases that quietly keep everything running. Right now I'm a developer intern in a Scrum team, working on both the frontend and the backend, and learning something new every week.",
  primary: { label: "See what I've built", href: "#projects", icon: "arrow-down" as IconName },
  secondary: { label: "GitHub", href: "https://github.com/ThabisoJ072", icon: "github-logo" as IconName },
  facts: [
    { icon: "map-pin" as IconName, text: "South Africa" },
    { icon: "graduation-cap" as IconName, text: "Computer Science, TUT" },
    { icon: "users-three" as IconName, text: "Scrum team player" },
  ],
  photo: "/images/thabiso-bosetsi-seated",
  photoAlt: "Photo of Thabiso Bosetsi",
};

export type Project = {
  title: string;
  address: string;
  caption: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  /** Pixel size of the full-size screenshot (made by `npm run images`). */
  imageWidth?: number;
  imageHeight?: number;
  /** Which part stays visible when the screenshot is cropped to the frame (CSS object-position). */
  imagePosition?: string;
  /** The project shown in front when the page loads. */
  start?: boolean;
};

export const projects = {
  eyebrow: "Work gallery",
  title: "A look at the systems",
  description: "Scroll through the projects I've worked on. More screenshots are on the way.",
  comingSoon: "Screenshot coming soon",
  labels: {
    previous: "Previous project",
    next: "Next project",
    region: "Work gallery, scroll sideways to see more projects",
  },
  items: [
    {
      title: "Tshwane Bus Ticket Purchase System",
      address: "Tshwane Bus Ticket Purchase System",
      image: "/images/tshwane-bus-service",
      imageWidth: 1256,
      imageHeight: 706,
      imageAlt: "City of Tshwane bus service page: the City of Tshwane logo, a note about the Connector card, and Bus, Connector Card and Tshwane Bus Service buttons",
      caption:
        "Bus tickets, minus the queue. This system takes Tshwane bus ticket purchases online, so commuters can buy tickets and top up their cards from anywhere, for themselves or for their loved ones. I worked on the frontend, the part commuters see and use.",
      tags: ["Frontend"],
    },
    {
      title: "UniSync",
      address: "UniSync, Tshwane University of Technology",
      image: "/images/unisync-landing",
      imageWidth: 1341,
      imageHeight: 610,
      imageAlt: 'UniSync landing page: "Welcome to UniSync" with Get started and Learn more buttons over a photo of students',
      caption:
        "Attendance in a single tap, built to run across TUT for 46,000+ students. Seven ASP.NET Core services on .NET 10, each split into Clean Architecture layers, talk over HTTP and store data in PostgreSQL through Entity Framework Core, secured with JWT sign-in and role-based access. Students tap their NFC card on an Android terminal using Web NFC, or scan a QR code that rotates every 5 seconds and is stored only as a SHA-256 hash. I worked on the backend.",
      tags: ["Backend", "ASP.NET Core", ".NET 10", "EF Core", "PostgreSQL", "React", "Docker"],
      start: true,
    },
    {
      title: "Smart Campus System",
      address: "TUT Smart Campus",
      image: "/images/smart-campus",
      imageWidth: 1329,
      imageHeight: 465,
      imagePosition: "left center",
      imageAlt: 'TUT Smart Campus landing page: "One campus. Every system. One sign-in." over a photo of TUT banners among green trees',
      caption:
        "One sign-in for the whole campus. Smart Campus brings the university's systems together in one place: you log in once and get straight into every system your role allows, UniSync included. It's role-based and session-based, and I worked on the backend.",
      tags: ["Backend", "Role-based access", "Single sign-in", "In progress"],
    },
    {
      title: "Motsekha Construction",
      address: "Motsekha Construction",
      image: "/images/motsekha-construction",
      imageWidth: 1317,
      imageHeight: 630,
      imageAlt: 'Motsekha Construction home page: "Built with precision. Finished with care." beside photos of a finished ceiling and a sliding barn door',
      caption:
        "A home online for a small building and interior finishing company. Customers can browse a gallery of finished work and request a quotation in just a few clicks. I built it for Motsekha Construction as a client project.",
      tags: ["Website", "Client project", "Quotations", "Work gallery"],
    },
  ] satisfies Project[],
};

export const experience = {
  eyebrow: "Experience",
  title: "Where I've worked",
  description: "The experience behind the projects.",
  roles: [
    {
      role: "Developer Intern (Work Placement)",
      organisation: "ICEP, ICT Department",
      period: "July 2026 – December 2026",
      summary:
        "Six months in a Scrum team, working in sprints with a Scrum Master. I started on the frontend and moved into backend development.",
    },
  ],
  // Shown on the timeline after the roles. Add a degree name and years when known.
  education: [{ title: "Computer Science student", organisation: "Tshwane University of Technology (TUT)" }],
};

export const skills = {
  eyebrow: "Skills",
  title: "What I work with",
  description: "My toolbox, grouped by where I use it.",
  groups: [
    { icon: "code" as IconName, title: "Languages", items: ["Java", "C#", "Python", "JavaScript", "TypeScript"] },
    { icon: "database" as IconName, title: "Backend", items: ["ASP.NET Core", "Entity Framework Core", "FastAPI", "Node.js", "PostgreSQL", "MySQL"] },
    { icon: "browser" as IconName, title: "Frontend", items: ["HTML", "CSS", "React", "Vite"] },
    { icon: "wrench" as IconName, title: "Tools", items: ["Git", "GitHub", "VS Code", "NetBeans", "Docker", "Render", "Neon", "Figma"] },
  ],
  // Logo for each skill, in public/logos/ (Devicon, MIT; Render from Simple
  // Icons, CC0). Every skill listed above needs one.
  logos: {
    Java: "java",
    "C#": "csharp",
    Python: "python",
    JavaScript: "javascript",
    TypeScript: "typescript",
    "ASP.NET Core": "dotnet",
    "Entity Framework Core": "efcore",
    FastAPI: "fastapi",
    "Node.js": "nodejs",
    PostgreSQL: "postgresql",
    MySQL: "mysql",
    HTML: "html",
    CSS: "css",
    React: "react",
    Vite: "vite",
    Git: "git",
    GitHub: "github",
    "VS Code": "vscode",
    NetBeans: "netbeans",
    Docker: "docker",
    Render: "render",
    Neon: "neon",
    Figma: "figma",
  } as Record<string, string>,
  codeCard: {
    fileName: "Thabiso.cs",
    variable: "me",
    className: "Developer",
    fields: [
      { key: "Name", value: '"Thabiso Bosetsi"' },
      { key: "Role", value: '"Software Developer"' },
      { key: "Languages", value: '["Java", "C#", "JavaScript"]' },
      { key: "Studies", value: '"Computer Science, TUT"' },
      { key: "Learning", value: "true" },
    ],
  },
};

export const contact = {
  eyebrow: "Say hi",
  title: "Let's build something together",
  description:
    "Have a role, a project or a question? I'd love to hear from you. For now, the best place to find me and my code is GitHub.",
  actions: [
    { label: "View my GitHub", href: "https://github.com/ThabisoJ072", icon: "github-logo" as IconName },
    { label: "Back to projects", href: "#projects" },
  ],
  footerLinks: [
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "GitHub", href: "https://github.com/ThabisoJ072" },
  ],
  copyright: "© 2026 Thabiso Bosetsi",
};
