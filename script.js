// Data for the profile – plain objects, no JSX
const aboutData = {
  name: "Prajwal S",
  tagline: "Results‑driven IT professional | CloudOps & Software Engineering",
  description:
    "I build accessible, performant, and beautiful web interfaces. I love turning complex requirements into simple, elegant user experiences. Currently mastering advanced React patterns, TypeScript, and modern CSS techniques.",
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
  { name: "AI‑Assisted Development", proficiency: 65 },
];

const experienceData = [
  {
    title: "Network and Software Engineer",
    company: "QONG Systems",
    period: "Sept 2026 – Present",
    points: [
      "Handle day‑to‑day cloud operations and infrastructure management across AWS services (EC2, S3, Elastic IPs, VPC, IAM) and Cloudflare configurations.",
      "Assist in managing cloud infrastructure, configurations, and operational requirements to support the company's product and services.",
      "Contribute to the development of QONG Studio using AI‑assisted development tools such as Claude and VS Code.",
      "Worked with GitHub Actions to configure and manage development workflows, using Claude for AI‑assisted workflow creation.",
      "Participate in client meetings, communicate technical information, and deliver product presentations.",
    ],
  },
  {
    title: "Trainee Accessibility Tester",
    company: "Barrier Break",
    period: "Jun 2025 – Feb 2026",
    points: [
      "Performed web, PDF, and Word document accessibility testing as per WCAG guidelines, using NVDA and JAWS screen readers.",
      "Identified and reported defects using Excel and Jira, while developing communication and collaboration skills.",
    ],
  },
];

const objectivesData = [
  "Results‑driven IT professional with experience in AWS cloud operations, software development, and infrastructure management.",
  "Skilled in Java, MySQL, Linux, Git, and cloud technologies, with strong problem‑solving and communication skills.",
  "Eager to apply technical knowledge and gain further expertise in CloudOps and software engineering.",
];

const projectsData = [
  {
    title: "Student Information Management Application",
    description:
      "Developed a student management application using Java, Spring Boot, React.js, and REST APIs, supporting CRUD operations. Deployed on AWS EC2 Linux instance.",
    tags: ["Java", "Spring Boot", "React.js", "MySQL", "AWS EC2", "Linux"],
    link: "https://github.com/prajwal/student-info-mgmt",
  },
  {
    title: "Event Management System",
    description:
      "Developed a dynamic web‑based application for booking and managing events using Java Servlets, JSP, and JDBC with MySQL database.",
    tags: ["Java", "Servlet", "JSP", "JDBC", "MySQL", "HTML", "CSS"],
    link: "https://github.com/prajwal/event-management-system",
  },
];

const contactData = {
  phone: "+91 7619698998",
  email: "prajwalgowda427@gmail.com",
  location: "Bangalore, Karnataka",
};

/* ------------------------------------------------------------------ *
 *  Helper functions that use React.createElement instead of JSX       *
 * ------------------------------------------------------------------ */

function AboutSection() {
  const statItem = (num, label) =>
    React.createElement("div", { className: "stat" },
      React.createElement("span", { className: "number" }, num),
      React.createElement("span", { className: "label" }, label));
  const stats = aboutData.stats.map((s) => statItem(s.number, s.label));
  return React.createElement(
    "section", { id: "about", className: "about" },
    React.createElement("div", { className: "section-header" },
      React.createElement("h2", {}, "About Me"),
      React.createElement("p", {}, "Frontend & CloudOps enthusiast building accessible, performant web experiences.")
    ),
    React.createElement("div", { className: "about-grid" },
      React.createElement("div", { className: "about-photo" },
        React.createElement("img", { src: "./pictures/photo.jpg", alt: "Prajwal S", style: { width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" } })
      ),
      React.createElement("div", { className: "about-info" },
        React.createElement("h3", {}, aboutData.name),
        React.createElement("p", { style: { fontSize: "1.25rem", color: "var(--primary)", fontWeight: "600" } }, aboutData.tagline),
        React.createElement("p", {}, aboutData.description),
        React.createElement("div", { className: "stats" }, ...stats)
      )
    )
  );
}

function SkillsSection() {
  const skillCard = (skill) =>
    React.createElement("div", { className: "skill-card" },
      React.createElement("h3", {}, skill.name),
      React.createElement("div", { className: "skill-bar" },
        React.createElement("div", { className: "skill-progress", style: { width: `${skill.proficiency}%` } })));
  const skillCards = skillsData.map(skillCard);
  return React.createElement(
    "section", { id: "skills", className: "skills" },
    React.createElement("div", { className: "section-header" },
      React.createElement("h2", {}, "Skills"),
      React.createElement("p", {}, "Technologies I work with daily and am actively learning.")
    ),
    React.createElement("div", { className: "skills-grid" }, ...skillCards)
  );
}

function ExperienceSection() {
  const expCard = (exp) =>
    React.createElement("div", { className: "exp-card" },
      React.createElement("h3", {}, exp.title),
      React.createElement("div", { className: "company" }, exp.company),
      React.createElement("span", { className: "period" }, exp.period),
      React.createElement("ul", null,
        ...exp.points.map((p) => React.createElement("li", { key: p }, p)))
    );
  const expCards = experienceData.map(expCard);
  return React.createElement(
    "section", { id: "experience", className: "experience" },
    React.createElement("div", { className: "section-header" },
      React.createElement("h2", {}, "Experience"),
      React.createElement("p", {}, "Professional journey and key roles.")
    ),
    React.createElement("div", { className: "exp-list" }, ...expCards)
  );
}

function ObjectivesSection() {
  const objectiveItem = (text) =>
    React.createElement("div", { className: "objective-item" },
      React.createElement("span", { className: "check-icon" }, "✓"),
      React.createElement("span", {}, text));
  const objectives = objectivesData.map(objectiveItem);
  return React.createElement(
    "section", { id: "objectives", className: "objectives" },
    React.createElement("div", { className: "section-header" },
      React.createElement("h2", {}, "Objectives"),
      React.createElement("p", {}, "Goals I’m working toward in my career.")
    ),
    React.createElement("div", { className: "objectives-list" }, ...objectives)
  );
}

function ProjectsSection() {
  const projectTag = (tag) => React.createElement("span", { className: "tag" }, tag);
  const projectCard = (proj) =>
    React.createElement("article", { className: "project-card" },
      React.createElement("div", { className: "project-body" },
        React.createElement("h3", {}, proj.title),
        React.createElement("p", {}, proj.description),
        React.createElement("div", { className: "project-tags" }, ...proj.tags.map(projectTag)),
        React.createElement("div", { className: "project-link" },
          React.createElement("a", { href: proj.link, target: "_blank", rel: "noopener" }, "View on GitHub →")
        )
      )
    );
  const projectCards = projectsData.map(projectCard);
  return React.createElement(
    "section", { id: "projects", className: "projects" },
    React.createElement("div", { className: "section-header" },
      React.createElement("h2", {}, "Projects"),
      React.createElement("p", {}, "Selected work showcasing full‑stack and cloud skills.")
    ),
    React.createElement("div", { className: "projects-grid" }, ...projectCards)
  );
}

function ContactSection() {
  const Li = (text, href) =>
    React.createElement("li", null,
      React.createElement("a", { href: href }, text));
  return React.createElement(
    "footer", { id: "contact", className: "contact" },
    React.createElement("ul", { className: "footer-links" },
      Li("Phone", `tel:${contactData.phone}`),
      Li("Email", `mailto:${contactData.email}`),
      Li("Location", contactData.location)
    ),
    React.createElement("p", { className: "copyright" }, "2026 Prajwal S. All rights reserved.")
  );
}

/* ------------------------------------------------------------------ *
 *  Root component – combines all sections                             *
 * ------------------------------------------------------------------ */

function App() {
  return React.createElement("div", null,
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

  // ---------- Scroll Reveal ----------
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('section').forEach(sec => observer.observe(sec));

  // ---------- Mouse-following glow ----------
  const glow = document.createElement('div');
  glow.style.position = 'fixed';
  glow.style.width = '200px';
  glow.style.height = '200px';
  glow.style.background = 'radial-gradient(circle, rgba(99,102,241,0.25) 0%, rgba(99,102,241,0) 70%)';
  glow.style.borderRadius = '50%';
  glow.style.pointerEvents = 'none';
  glow.style.zIndex = '-1';
  glow.style.transform = 'translate(-50%, -50%)';
  glow.style.transition = 'left 0.1s ease-out, top 0.1s ease-out';
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });

  // ---------- Floating particles (continuous stream) ----------
  const particleContainer = document.getElementById('particles');

  function spawnParticle() {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 6 + 2;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.top = '110vh';
    p.style.background = Math.random() > 0.5 ? 'var(--primary)' : 'var(--accent)';
    p.style.opacity = Math.random() * 0.5 + 0.1;
    p.style.animationDuration = (Math.random() * 8 + 6) + 's';
    p.style.animationDelay = '0s';
    particleContainer.appendChild(p);

    // Remove particle after animation completes
    setTimeout(() => {
      if (p.parentNode) p.remove();
    }, 10000);
  }

  // Initial batch
  for (let i = 0; i < 15; i++) spawnParticle();

  // Continuous spawning every 400ms so bubbles never disappear
  setInterval(spawnParticle, 400);

  // ---------- Skill bar fill animation ----------
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target.querySelector('.skill-progress');
        if (bar && !bar.classList.contains('animating')) {
          const targetWidth = bar.style.width;
          bar.style.setProperty('--target-width', targetWidth);
          bar.style.width = '0%';
          bar.classList.add('animating');
        }
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.skill-card').forEach(card => skillObserver.observe(card));

  // ---------- Stat counter animation ----------
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const num = entry.target.querySelector('.stat-number');
        if (num && !num.classList.contains('animating')) {
          const target = parseInt(num.textContent);
          num.classList.add('animating');
          let current = 0;
          const increment = target / 25;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              num.textContent = target;
              clearInterval(timer);
            } else {
              num.textContent = Math.floor(current);
            }
          }, 30);
        }
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.stat').forEach(stat => statObserver.observe(stat));

  // ---------- Stagger reveal for cards ----------
  const staggerObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('show');
        }, index * 120);
        staggerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.skill-card, .project-card, .exp-card').forEach(card => {
    card.classList.add('stagger-item');
    staggerObserver.observe(card);
  });
}