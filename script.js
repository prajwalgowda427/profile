// Data for the profile – plain objects, no JSX
const aboutData = {
  name: "Prajwal",
  tagline: "Frontend Developer | React Enthusiast | Problem Solver",
  description:
    "I build accessible, performant, and beautiful web interfaces. I love turning complex requirements into simple, elegant user experiences. Currently mastering advanced React patterns, TypeScript, and modern CSS techniques. Always exploring new tools and frameworks to improve my workflow.",
  stats: [
    { number: "5", label: "Projects Delivered" },
    { number: "2", label: "Years Experience" },
    { number: "4.8", label: "Client Rating" },
  ],
};

const skillsData = [
  { name: "HTML5", proficiency: 90 },
  { name: "CSS3 / SASS", proficiency: 85 },
  { name: "JavaScript (ES6+)", proficiency: 80 },
  { name: "React & React Hooks", proficiency: 75 },
  { name: "TypeScript", proficiency: 70 },
  { name: "Responsive Design", proficiency: 80 },
  { name: "Git & Version Control", proficiency: 80 },
  { name: "CSS Animations", proficiency: 65 },
];

const experienceData = [
  {
    title: "Frontend Developer",
    company: "Tech Solutions Inc.",
    period: "Jan 2024 – Present",
    points: [
      "Developed responsive web applications using React and TypeScript.",
      "Collaborated with UX/UI designers to implement pixel‑perfect interfaces.",
      "Optimized application performance, reducing load time by 30%.",
      "Implemented CI/CD pipelines using GitHub Actions.",
    ],
  },
  {
    title: "Junior Web Developer",
    company: "StartUpXYZ",
    period: "Jun 2022 – Dec 2023",
    points: [
      "Built and maintained company website and marketing landing pages.",
      "Created interactive components with vanilla JavaScript and jQuery.",
      "Assisted in migrating a legacy PHP application to a modern React stack.",
      "Participated in code reviews and wrote unit tests using Jest.",
    ],
  },
];

const objectivesData = [
  "Deliver high‑quality, maintainable code that scales with the product.",
  "Continuously learn emerging technologies and integrate them into practical solutions.",
  "Mentor junior developers and share knowledge through code reviews and talks.",
  "Contribute to open‑source projects and build a public portfolio of innovative experiments.",
  "Focus on accessibility and performance to ensure optimal user experiences on all devices.",
];

const projectsData = [
  {
    title: "E‑Commerce Dashboard",
    description: "A full‑stack dashboard for managing products, orders, and analytics built with React, TypeScript, and Chart.js.",
    tags: ["React", "TypeScript", "Chart.js", "Node.js"],
    link: "https://github.com/prajwal/ecommerce-dashboard",
  },
  {
    title: "Task Management App",
    description: "A collaborative task manager with drag‑and‑drop functionality, real‑time updates using Socket.io, and user authentication.",
    tags: ["React", "Socket.io", "Drag‑and‑Drop", "Auth0"],
    link: "https://github.com/prajwal/task-manager",
  },
  {
    title: "Portfolio Website",
    description: "This very portfolio! A responsive, markdown‑driven site showcasing projects, skills, and blog posts.",
    tags: ["React", "Markdown", "Vite", "CSS Animations"],
    link: "https://github.com/prajwal/portfolio",
  },
];

/* ------------------------------------------------------------------ *
 *  Helper functions that use React.createElement instead of JSX       *
 * ------------------------------------------------------------------ */

function Header() {
  const li = (text, href) =>
    React.createElement(
      "li",
      { className: "nav-links a" },
      React.createElement("a", { href: href }, text)
    );

  const navLinks = [
    li("About", "#about"),
    li("Skills", "#skills"),
    li("Experience", "#experience"),
    li("Objectives", "#objectives"),
    li("Projects", "#projects"),
    li("Contact", "#contact"),
  ];

  const ul = React.createElement("ul", { className: "nav-links" }, ...navLinks);

  return React.createElement(
    "header",
    { className: "fixed top-0 w-full bg-[rgba(15,15,35,0.8)] backdrop-blur border-b border-white/10 z-50" },
    React.createElement("div", { className: "logo" }, "Prajwal.dev"),
    ul
  );
}

function AboutSection() {
  const statItem = (num, label) =>
    React.createElement(
      "div",
      { className: "stat" },
      React.createElement("div", { className: "stat-number" }, num),
      React.createElement("div", { className: "stat-label" }, label)
    );

  const stats = aboutData.stats.map((s) => statItem(s.number, s.label));

  return React.createElement(
    "section",
    { id: "about", className: "about" },
    React.createElement("div", { className: "section-header" }, React.createElement("h2", {}, "About Me")),
    React.createElement(
      "div",
      { className: "about-content" },
      React.createElement("div", { className: "about-text" }, [
        React.createElement("h3", {}, aboutData.name),
        React.createElement("p", {}, aboutData.tagline),
        React.createElement("p", {}, aboutData.description),
      ]),
      React.createElement("div", { className: "about-stats" }, ...stats)
    )
  );
}

function SkillsSection() {
  const skillCard = (skill) =>
    React.createElement(
      "div",
      { className: "skill-card" },
      React.createElement("h3", {}, skill.name),
      React.createElement(
        "div",
        { className: "skill-bar" },
        React.createElement("div", {
          className: "skill-progress",
          style: { width: `${skill.proficiency}%` },
        })
      )
    );

  const skillCards = skillsData.map(skillCard);

  return React.createElement(
    "section",
    { id: "skills", className: "skills" },
    React.createElement("div", { className: "section-header" }, React.createElement("h2", {}, "Skills")),
    React.createElement("div", { className: "skills-grid" }, ...skillCards)
  );
}

function ExperienceSection() {
  const expCard = (exp) =>
    React.createElement(
      "div",
      { className: "experience-card" },
      React.createElement("h3", {}, `${exp.title} at ${exp.company}`),
      React.createElement("p", { className: "period" }, exp.period),
      React.createElement(
        "ul",
        null,
        ...exp.points.map((p) =>
          React.createElement("li", { key: p }, p)
        )
      )
    );

  const expCards = experienceData.map(expCard);

  return React.createElement(
    "section",
    { id: "experience", className: "experience" },
    React.createElement("div", { className: "section-header" }, React.createElement("h2", {}, "Experience")),
    React.createElement("div", { className: "experience-list" }, ...expCards)
  );
}

function ObjectivesSection() {
  const objectiveItem = (text) =>
    React.createElement(
      "div",
      { className: "objective-item" },
      React.createElement("span", { className: "check-icon" }, "✓ "),
      React.createElement("span", {}, text)
    );

  const objectives = objectivesData.map(objectiveItem);

  return React.createElement(
    "section",
    { id: "objectives", className: "objectives" },
    React.createElement("div", { className: "section-header" }, React.createElement("h2", {}, "Objectives")),
    React.createElement("div", { className: "objectives-list" }, ...objectives)
  );
}

function ProjectsSection() {
  const projectTag = (tag) =>
    React.createElement(
      "span",
      { className: "tag" },
      tag
    );

  const projectCard = (proj) =>
    React.createElement(
      "article",
      { className: "project-card" },
      React.createElement(
        "div",
        { className: "project-info" },
        React.createElement("h3", {}, proj.title),
        React.createElement("p", {}, proj.description),
        React.createElement(
          "div",
          { className: "project-tags" },
          ...proj.tags.map(projectTag)
        )
      ),
      React.createElement(
        "div",
        { className: "project-link" },
        React.createElement(
          "a",
          { href: proj.link, target: "_blank", rel: "noopener" },
          "View on GitHub"
        )
      )
    );

  const projectCards = projectsData.map(projectCard);

  return React.createElement(
    "section",
    { id: "projects", className: "projects" },
    React.createElement("div", { className: "section-header" }, React.createElement("h2", {}, "Projects")),
    React.createElement("div", { className: "projects-grid" }, ...projectCards)
  );
}

function ContactSection() {
  const Li = (text, href) =>
    React.createElement(
      "li",
      null,
      React.createElement("a", { href: href }, text)
    );

  return React.createElement(
    "footer",
    { id: "contact" },
    React.createElement(
      "div",
      { className: "footer-content" },
      React.createElement("div", { className: "footer-logo" }, "Prajwal.dev"),
      React.createElement(
        "ul",
        { className: "footer-links" },
        Li("Email", "mailto:prajwal@example.com"),
        Li("GitHub", "https://github.com/prajwal"),
        Li("LinkedIn", "https://linkedin.com/in/prajwal")
      ),
      React.createElement("p", { className: "copyright" }, "2026 Prajwal. All rights reserved.")
    )
  );
}

/* ------------------------------------------------------------------ *
 *  Root component – combines all sections                             *
 * ------------------------------------------------------------------ */

function App() {
  return React.createElement(
    "div",
    null,
    React.createElement(Header),
    React.createElement(AboutSection),
    React.createElement(SkillsSection),
    React.createElement(ExperienceSection),
    React.createElement(ObjectivesSection),
    React.createElement(ProjectsSection),
    React.createElement(ContactSection)
  );
}

/* ------------------------------------------------------------------ *
 *  Mount the app once the DOM is ready                                 *
 * ------------------------------------------------------------------ */

if (typeof window !== "undefined") {
  const rootEl = document.getElementById("root");
  if (rootEl) {
    ReactDOM.createRoot(rootEl).render(React.createElement(App));
  }
}

// Mouse‑driven tilt for the whole profile
document.addEventListener('mousemove', (e) => {
  const x = e.clientX / window.innerWidth - 0.5; // -0.5 → 0.5
  const y = e.clientY / window.innerHeight - 0.5;
  document.documentElement.style.setProperty('--mouse-x', x * 15 + 'deg');
  document.documentElement.style.setProperty('--mouse-y', y * -10 + 'deg');
});