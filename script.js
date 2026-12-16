// Data for the profile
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
      "Collaborated with UX/UI designers to implement pixel-perfect interfaces.",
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

// React Components
function Header() {
  return (
    <header>
      <nav>
        <div className="logo">Prajwal.dev</div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#objectives">Objectives</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}

function AboutSection() {
  return (
    <section id="about" className="about">
      <div className="section-header">
        <h2>About Me</h2>
      </div>
      <div className="about-content">
        <div className="about-text">
          <h3>{aboutData.name}</h3>
          <p>{aboutData.tagline}</p>
          <p>{aboutData.description}</p>
        </div>
        <div className="about-stats">
          {aboutData.stats.map((stat, idx) => (
            <div key={idx} className="stat">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="skills">
      <div className="section-header">
        <h2>Skills</h2>
      </div>
      <div className="skills-grid">
        {skillsData.map((skill, idx) => (
          <div key={idx} className="skill-card">
            <h3>{skill.name}</h3>
            <div className="skill-bar">
              <div
                className="skill-progress"
                style={{ width: `${skill.proficiency}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="experience">
      <div className="section-header">
        <h2>Experience</h2>
      </div>
      <div className="experience-list">
        {experienceData.map((exp, idx) => (
          <div key={idx} className="experience-card">
            <h3>{exp.title} at {exp.company}</h3>
            <p className="period">{exp.period}</p>
            <ul>
              {exp.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function ObjectivesSection() {
  return (
    <section id="objectives" className="objectives">
      <div className="section-header">
        <h2>Objectives</h2>
      </div>
      <div className="objectives-list">
        {objectivesData.map((obj, idx) => (
          <div key={idx} className="objective-item">
            <span className="check-icon">✓</span>{" "}
            {obj}
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="projects">
      <div className="section-header">
        <h2>Projects</h2>
      </div>
      <div className="projects-grid">
        {projectsData.map((proj, idx) => (
          <article key={idx} className="project-card">
            <div className="project-info">
              <h3>{proj.title}</h3>
              <p>{proj.description}</p>
              <div className="project-tags">
                {proj.tags.map((tag, i) => (
                  <span key={i} className="tag">{tag}</span>
                ))}
              </div>
            </div>
            <div className="project-link">
              <a href={proj.link} target="_blank" rel="noopener">
                View on GitHub
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <footer id="contact">
      <div className="footer-content">
        <div className="footer-logo">Prajwal.dev</div>
        <ul className="footer-links">
          <li>
            <a href="mailto:prajwal@example.com">Email</a>
          </li>
          <li>
            <a href="https://github.com/prajwal" target="_blank" rel="noopener">
              GitHub
            </a>
          </li>
          <li>
            <a href="https://linkedin.com/in/prajwal" target="_blank" rel="noopener">
              LinkedIn
            </a>
          </li>
        </ul>
        <p className="copyright">2026 Prajwal. All rights reserved.</p>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div>
      <Header />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ObjectivesSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
}

// Render the app
if (typeof window !== "undefined" && window.root) {
  const root = document.getElementById("root");
  if (root) {
    ReactDOM.createRoot(root).render(<App />);
  }
}