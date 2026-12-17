// Data for the profile – plain objects, no JSX
const aboutData = {
  name: "Prajwal S",
  tagline: "Cloud DevOps & Software Developer",
  description:
    "I am a results-driven IT professional with hands-on experience in cloud operations, software development, and infrastructure management. I enjoy building clean, scalable web applications and managing cloud infrastructure across AWS, Linux, and modern DevOps tools. Passionate about learning new technologies and delivering reliable, user-focused solutions.",
  education: {
    degree: "B.E – Electronics and Communication",
    college: "PES Institute of Technology and Management",
    cgpa: "7.65 / 10.00"
  },
  stats: [
    { number: "3+", label: "Years Experience" },
    { number: "5+", label: "Technologies Mastered" },
    { number: "2", label: "Projects Delivered" },
  ],
};

const skillsData = [
  { name: "AWS (EC2, S3, VPC, IAM)", proficiency: 85 },
  { name: "Cloudflare", proficiency: 60 },
  { name: "Linux System Administration", proficiency: 85 },
  { name: "Windows", proficiency: 75 },
  { name: "MySQL", proficiency: 75 },
  { name: "Java", proficiency: 85 },
  { name: "Python", proficiency: 70 },
  { name: "Shell Scripting", proficiency: 60 },
  { name: "Git & GitHub", proficiency: 85 },
  { name: "Docker", proficiency: 65 },
  { name: "Kubernetes (Basics)", proficiency: 55 },
  { name: "Terraform (Basics)", proficiency: 50 },
  { name: "Networking & DNS", proficiency: 75 },
  { name: "AI‑Assisted Development (Claude, VS Code)", proficiency: 65 },
  { name: "Spring Boot / J2EE", proficiency: 80 },
  { name: "HTML5, CSS3, JavaScript", proficiency: 80 },
  { name: "React.js (Basics)", proficiency: 70 },
];

const experienceData = [
  {
    title: "Network and Software Engineer",
    company: "QONG Systems",
    period: "Sept 2026 – Present",
    points: [
      "Handle day-to-day cloud operations and infrastructure management across AWS services including EC2, S3, Elastic IPs, VPC, IAM, and Cloudflare configurations.",
      "Assist in managing cloud infrastructure, configurations, and operational requirements to support company products and services.",
      "Contribute to the development of QONG Studio using AI-assisted development tools such as Claude and VS Code.",
      "Worked with GitHub Actions to configure and manage development workflows using AI-assisted workflow creation.",
      "Participate in client meetings, communicate technical information, address queries, and deliver product presentations.",
    ],
  },
  {
    title: "Trainee Accessibility Tester",
    company: "Barrier Break",
    period: "Jun 2025 – Feb 2026",
    points: [
      "Performed web, PDF, and Word document accessibility testing as per WCAG guidelines using NVDA and JAWS screen readers.",
      "Identified and reported defects using Excel and Jira, developing communication and collaboration skills through team meetings.",
    ],
  },
];

const educationData = {
  degree: "B.E – Electronics and Communication",
  college: "PES Institute of Technology and Management",
  cgpa: "7.65 / 10.00",
};

const trainingData = [
  {
    title: "DevOps Training – Tech with Nana (Self-Learning)",
    period: "Jul 2026 – Present",
    points: [
      "Worked with Docker to build, manage, and run containerized applications.",
      "Practiced Linux commands for file management and directory navigation to host a server.",
      "Gained knowledge of CI/CD and workflow management.",
      "Learning Kubernetes fundamentals and Terraform basics for container orchestration and infrastructure provisioning.",
    ],
  },
  {
    title: "Linux System Administration Training (Self-Learning)",
    period: "Jul 2026 – Present",
    points: [
      "Learned Linux file system management, user administration, permissions, and package management.",
      "Practiced basic Bash scripting, process management, and service configuration.",
      "Gained hands-on experience with command-line operations and basic system troubleshooting.",
      "Gained knowledge on Disk Management and System Administration events.",
    ],
  },
  {
    title: "Java Full Stack Development Training – Pentagon Space Training Institute",
    period: "Jul 2024 – Jan 2025",
    points: [
      "Completed training in Java, Spring Boot, MySQL, HTML, CSS, JavaScript, and React.js (basics).",
      "Developed projects involving database connectivity, REST APIs, backend services, and responsive web applications.",
    ],
  },
];

const objectivesData = [
  "Results-driven IT professional with experience in cloud operations, software development, and infrastructure management.",
  "Skilled in Java, MySQL, Linux, Git, and cloud technologies with strong problem-solving and communication skills.",
  "Eager to apply technical knowledge and gain further expertise in Cloud DevOps and software engineering.",
];

const projectsData = [
  {
    title: "Student Information Management Application",
    date: "May 2025",
    description:
      "Developed a student management application using Java, Spring Boot, React.js, and REST APIs, supporting CRUD operations. Deployed the application on an AWS EC2 Linux instance, gaining hands-on experience with cloud hosting and application deployment.",
    tags: ["Java", "Spring Boot", "React.js", "MySQL", "AWS EC2", "Linux", "REST APIs"],
    link: "https://github.com/prajwal/student-info-mgmt",
  },
  {
    title: "Event Management System",
    date: "Nov 2024",
    description:
      "Developed a dynamic web-based application for booking and managing events, including event listing, booking, and user registration. Utilized Java Servlets and JSP for server-side logic and connected to a MySQL database using JDBC.",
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
      React.createElement("p", {}, "Cloud DevOps & Software Developer building reliable, user-focused solutions.")
    ),
    React.createElement("div", { className: "about-grid" },
      React.createElement("div", { className: "about-photo" },
        React.createElement("img", { src: "./pictures/photo.jpg", alt: "Prajwal S", style: { width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" } })
      ),
      React.createElement("div", { className: "about-info" },
        React.createElement("h3", {}, aboutData.name),
        React.createElement("p", { style: { fontSize: "1.25rem", color: "var(--primary)", fontWeight: "600" } }, aboutData.tagline),
        React.createElement("p", {}, aboutData.description),
        React.createElement("div", { className: "education-card" },
          React.createElement("h4", {}, "Education"),
          React.createElement("p", {}, `${aboutData.education.degree}`),
          React.createElement("p", {}, aboutData.education.college),
          React.createElement("p", {}, `CGPA: ${aboutData.education.cgpa}`)
        ),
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
      React.createElement("h2", {}, "Technical Skills"),
      React.createElement("p", {}, "Cloud, DevOps, Programming, and Web technologies I work with.")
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

function EducationSection() {
  return React.createElement(
    "section", { id: "education", className: "education" },
    React.createElement("div", { className: "section-header" },
      React.createElement("h2", {}, "Education"),
      React.createElement("p", {}, "Academic background and qualifications.")
    ),
    React.createElement("div", { className: "education-card" },
      React.createElement("h3", {}, educationData.degree),
      React.createElement("p", {}, educationData.college),
      React.createElement("p", {}, `CGPA: ${educationData.cgpa}`)
    )
  );
}

function TrainingSection() {
  const trainingCard = (train) =>
    React.createElement("div", { className: "training-card" },
      React.createElement("h3", {}, train.title),
      React.createElement("p", { className: "period" }, train.period),
      React.createElement("ul", null,
        ...train.points.map((p) => React.createElement("li", { key: p }, p)))
    );
  const trainingCards = trainingData.map(trainingCard);
  return React.createElement(
    "section", { id: "training", className: "training" },
    React.createElement("div", { className: "section-header" },
      React.createElement("h2", {}, "Trainings & Certifications"),
      React.createElement("p", {}, "Self-learning and professional development programs.")
    ),
    React.createElement("div", { className: "training-list" }, ...trainingCards)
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
      React.createElement("p", {}, "Career goals I am working toward.")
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
        React.createElement("span", { className: "period" }, proj.date),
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
      React.createElement("p", {}, "Selected work showcasing full-stack and cloud skills.")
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
    React.createElement("div", { className: "footer-content" },
      React.createElement("div", { className: "footer-logo" }, "Prajwal S"),
      React.createElement("ul", { className: "footer-links" },
        Li("Phone", `tel:${contactData.phone}`),
        Li("Email", `mailto:${contactData.email}`),
        Li("Location", contactData.location)
      ),
      React.createElement("p", { className: "copyright" }, "2026 Prajwal S. All rights reserved.")
    )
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
    React.createElement(EducationSection),
    React.createElement(TrainingSection),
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

  // ---------- Floating orbs ----------
  const orb1 = document.createElement('div');
  orb1.className = 'orb orb-1';
  document.body.appendChild(orb1);

  const orb2 = document.createElement('div');
  orb2.className = 'orb orb-2';
  document.body.appendChild(orb2);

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
  document.querySelectorAll('.skill-card, .project-card, .exp-card, .training-card').forEach(card => {
    card.classList.add('stagger-item');
    staggerObserver.observe(card);
  });
}