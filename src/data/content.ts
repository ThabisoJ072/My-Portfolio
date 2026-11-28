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
    "I'm a software developer and Computer Science student at TUT, where Java has been my main language. I enjoy building complete systems, and I have a soft spot for the side most people never see: the APIs, databases and logins that quietly keep everything running. Right now I'm a developer intern in a Scrum team, working across frontend, backend and testing, and learning something new every week.",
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
      caption: "Frontend development on the City of Tshwane bus service pages.",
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
        "The landing page of UniSync, the university attendance system. I worked on the backend (secure login, registration and OTP in the Identity service) and on testing.",
      tags: ["Backend", "Testing", "C#", "ASP.NET Core", "PostgreSQL"],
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
      caption: "Backend development, in progress.",
      tags: ["Backend", "In progress"],
    },
    {
      title: "Motsekha Construction",
      address: "Motsekha Construction",
      image: "/images/motsekha-construction",
      imageWidth: 1317,
      imageHeight: 630,
      imageAlt: 'Motsekha Construction home page: "Built with precision. Finished with care." beside photos of a finished ceiling and a sliding barn door',
      caption: "A website for Motsekha Construction, a building and interior finishing company: services, projects and quote requests.",
      tags: ["Website"],
    },
  ] satisfies Project[],
};

export const experience = {
  eyebrow: "Experience",
  title: "Where I've worked",
  description:
    "Six months in a real Scrum team, working in sprints with a Scrum Master across frontend, backend and testing.",
  roles: [
    {
      role: "Developer Intern (Work Placement)",
      organisation: "ICEP, ICT Department",
      period: "July 2026 – December 2026",
      summary:
        "My first professional role: a six-month placement where I've moved from frontend work to backend development and testing, mostly in C# and ASP.NET Core.",
      milestones: [
        { period: "July 2026", text: "Frontend development on a bus ticket purchasing system for Tshwane." },
        { period: "Aug – Nov 2026", text: "Backend developer and tester on UniSync, a university attendance management system." },
        { period: "December 2026", text: "Backend development on a Smart Campus system." },
      ],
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
    { icon: "code" as IconName, title: "Languages", items: ["Java", "C#", "JavaScript", "SQL"] },
    { icon: "database" as IconName, title: "Backend", items: ["ASP.NET Core", "REST APIs", "PostgreSQL", "Microservices", "Clean Architecture", "CQRS (MediatR)"] },
    { icon: "browser" as IconName, title: "Frontend", items: ["HTML", "CSS", "React", "Vite"] },
    { icon: "check-square" as IconName, title: "Testing", items: ["Functional testing", "Writing test cases"] },
    { icon: "wrench" as IconName, title: "Tools & practices", items: ["Git", "GitHub", "VS Code", "Render", "Figma", "Scrum / Agile"] },
  ],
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
