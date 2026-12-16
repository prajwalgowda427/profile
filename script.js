// Data for the profile – plain objects, no JSX
const aboutData = {
  name: "Prajwal S",
  tagline: "Results‑driven IT professional | CloudOps & Software Engineering",
  description:
    "I build accessible, performant, and beautiful web interfaces. I love turning complex requirements into simple, elegant user experiences. Currently mastering advanced React patterns, TypeScript, and modern CSS techniques. Always exploring new tools and frameworks to improve my workflow.",
  stats: [
    { number: "5", label: "Projects Delivered" },
    { number: "2", label: "Years Experience" },
    { number: "4.8", label: "Client Rating" },
  ],
};

const skillsData = [
  { name: "HTML5", proficiency: 85 },
  { name: "CSS3 / SASS", proficiency: 80 },
  { name: "JavaScript (ES6+)", proficiency: 75 },
  { name: "React.js (basics)", proficiency: 70 },
  { name: "TypeScript", proficiency: 65 },
  { name: "Java & Spring Boot", proficiency: 80 },
  { name: "Python", proficiency: 70 },
  { name: "MySQL", proficiency: 75 },
  { name: "Linux System Administration", proficiency: 80 },
  { name: "Git & GitHub", proficiency: 85 },
  { name: "Docker (basics)", proficiency: 60 },
  { name: "Kubernetes (basics)", proficiency: 55 },
  { name: "AWS (EC2, S3, VPC, IAM)", proficiency: 80 },
  { name: "Cloudflare", proficiency: 60 },
  { name: "Terraform (basics)", proficiency: 50 },
  { name: "AI‑Assisted Development (Claude, VS Code)", proficiency: 65 },
];

const experienceData = [
  {
    title: "Network and Software Engineer",
    company: "QONG Systems",
    period: "Sept 2026 – Present",
    points: [
      "Handle day‑to‑day cloud operations and infrastructure management across AWS services (EC2, S3, Elastic IPs, VPC, IAM) and Cloudflare configurations.",
      "Assist in managing cloud infrastructure, configurations, and operational requirements to support the company's product and services.",
      "Contribute to the development of QONG Studio, the company's product, using AI‑assisted development tools such as Claude and VS Code.",
      "Worked with GitHub Actions to configure and manage development workflows, using Claude for AI‑assisted workflow creation and modifications.",
      "Participate in client meetings, communicate technical information, address client queries, and deliver product presentations to demonstrate QONG Studio's features and capabilities.",
    ],
  },
  {
    title: "Trainee Accessibility Tester",
    company: "Barrier Break",
    period: "Jun 2025 – Feb 2026",
    points: [
      "Performed web, PDF, and Word document accessibility testing as per WCAG guidelines, using NVDA and JAWS screen readers.",
      "Identified and reported defects using Excel and Jira, while developing communication and collaboration skills through team meetings and discussions.",
    ],
  },
];

const objectivesData = [
  "Results-driven IT professional with experience in AWS cloud operations, software development, and infrastructure management.",
  "Skilled in Java, MySQL, Linux, Git, and cloud technologies, with strong problem‑solving and communication skills.",
  "Eager to apply technical knowledge and gain further expertise in CloudOps and software engineering.",
];

const projectsData = [
  {
    title: "Student Information Management Application",
    description:
      "Developed a student management application using Java, Spring Boot, React.js, and REST APIs, supporting CRUD operations. Deployed the application on an AWS EC2 Linux instance, gaining hands‑on experience with cloud hosting and application deployment.",
    tags: ["Java", "Spring Boot", "React.js", "MySQL", "AWS EC2", "Linux", "REST APIs"],
    link: "https://github.com/prajwal/student-info-mgmt",
  },
  {
    title: "Event Management System",
    description:
      "Developed a dynamic web‑based application for booking and managing events, including features like event listing, booking, and user registration. Utilized Java Servlets and JSP to handle server‑side logic, ensuring smooth request handling and response generation. Connected the application to a MySQL database using JDBC for real‑time data storage and retrieval of user and event details.",
    tags: ["Java", "Servlet", "JSP", "JDBC", "MySQL", "HTML", "CSS"],
    link: "https://github.com/prajwal/event-management-system",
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
        Li("Phone", "tel:+91-7619698998"),
        Li("Email", "mailto:prajwalgowda427@gmail.com"),
        Li("Location", "Bangalore, Karnataka")
      ),
      React.createElement("p", { className: "copyright" }, "2026 Prajwal S. All rights reserved.")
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