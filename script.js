/* ==========================================================================
   Prajwal S — Portfolio
   Built with React 18 (UMD) + plain React.createElement calls (no JSX/build step).
   Sections: data → icons → small components → sections → App → effects.
   ========================================================================== */

const h = React.createElement;
const { useState, useEffect, useRef } = React;

/* ------------------------------------------------------------------ *
 *  1. Content (edit here to update the page)
 * ------------------------------------------------------------------ */

const PROFILE = {
  name: "Prajwal S",
  initials: "PS",
  roles: ["Software Developer", "Cloud & DevOps Enthusiast", "IT Professional"],
  email: "prajwalgowda427@gmail.com",
  phone: "+91 76196 98998",
  phoneRaw: "+917619698998",
  location: "Bengaluru, Karnataka, India",
  shortLocation: "Bengaluru, India",
  github: "https://github.com/prajwalgowda427",
  photo: "./pictures/photo.jpg",
};

const THEME_KEY = "profile-theme";

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "training", label: "Training" },
  { id: "contact", label: "Contact" },
];
const SECTION_IDS = ["home", ...NAV_LINKS.map((l) => l.id)];
/* Stages of the page pipeline (fixed top strip): one per section */
const PIPE_STAGES = [{ id: "home", label: "Home" }, ...NAV_LINKS];

const ABOUT = {
  headline: "Software developer with a DevOps mindset.",
  paragraphs: [
    "I'm a software developer and IT professional with hands-on experience in full-stack development, cloud infrastructure, and Linux system administration. I enjoy turning ideas into clean, scalable applications — and keeping the systems behind them fast, secure, and reliable.",
    "Currently, I build cloud-hosted products at QONG Systems, where I manage AWS infrastructure, maintain development workflows with GitHub Actions, and contribute to QONG Studio. Alongside that, I'm deepening my DevOps toolkit with Docker, Kubernetes, and Terraform.",
  ],
  education: {
    degree: "B.E. — Electronics & Communication Engineering",
    college: "PES Institute of Technology and Management",
    cgpa: "7.65 / 10",
  },
  objective: [
    "Apply my skills in software development, cloud infrastructure, and DevOps to build reliable, scalable products.",
    "Grow into a well-rounded engineer by contributing to real-world projects and learning from experienced teams.",
    "Keep learning modern tools and best practices — and turn that knowledge into clean, well-documented work.",
  ],
  stats: [
    { value: "1+", label: "Years of Experience", icon: "briefcase" },
    { value: "3", label: "Projects Built", icon: "folder" },
    { value: "17", label: "Technical Skills", icon: "sparkles" },
  ],
};

/* "About me" rendered as a tiny code editor window: [text, tokenClass] pairs */
const CODE_LINES = [
  [["// who am I?", "com"]],
  [["const ", "key"], ["prajwal", "var"], [" = ", "punc"], ["{", "punc"]],
  [["  role: ", "key"], ['"Software Developer"', "str"], [",", "punc"]],
  [["  location: ", "key"], ['"Bengaluru, India"', "str"], [",", "punc"]],
  [["  focus: ", "key"], ["[", "punc"], ['"Java"', "str"], [", ", "punc"], ['"Spring Boot"', "str"], [", ", "punc"], ['"AWS"', "str"], ["],", "punc"]],
  [["  learning: ", "key"], ["[", "punc"], ['"Kubernetes"', "str"], [", ", "punc"], ['"Terraform"', "str"], ["],", "punc"]],
  [["  motto: ", "key"], ['"Build clean. Ship reliably."', "str"], [",", "punc"]],
  [["};", "punc"]],
];

const SKILL_GROUPS = [
  {
    title: "Cloud & DevOps",
    tagline: "Cloud infrastructure, containers, and deployment tooling.",
    icon: "cloud",
    className: "cloud",
    skills: [
      { name: "AWS (EC2, S3, VPC, IAM)", proficiency: 85 },
      { name: "Docker", proficiency: 65 },
      { name: "Cloudflare", proficiency: 60 },
      { name: "Kubernetes (Basics)", proficiency: 55 },
      { name: "Terraform (Basics)", proficiency: 50 },
    ],
  },
  {
    title: "Programming & Web",
    tagline: "Backends, APIs, databases, and responsive interfaces.",
    icon: "code",
    className: "code",
    skills: [
      { name: "Java", proficiency: 85 },
      { name: "Spring Boot / J2EE", proficiency: 80 },
      { name: "HTML5, CSS3 & JavaScript", proficiency: 80 },
      { name: "MySQL", proficiency: 75 },
      { name: "Python", proficiency: 70 },
      { name: "React.js (Basics)", proficiency: 70 },
    ],
  },
  {
    title: "Systems & Tools",
    tagline: "The operating systems and tools I work in every day.",
    icon: "terminal",
    className: "systems",
    skills: [
      { name: "Linux System Administration", proficiency: 85 },
      { name: "Git & GitHub", proficiency: 85 },
      { name: "Windows", proficiency: 75 },
      { name: "Networking & DNS", proficiency: 75 },
      { name: "AI-Assisted Development (Claude, VS Code)", proficiency: 65 },
      { name: "Shell Scripting", proficiency: 60 },
    ],
  },
];

const EXPERIENCE = [
  {
    title: "Network and Software Engineer",
    company: "QONG Systems",
    logo: "QS",
    colors: ["#6366f1", "#a855f7"],
    period: "Sept 2026 – Present",
    current: true,
    points: [
      "Manage day-to-day cloud operations and infrastructure across AWS services (EC2, S3, Elastic IPs, VPC, IAM) and Cloudflare.",
      "Assist in managing cloud infrastructure, configurations, and operational requirements that keep company products and services running smoothly.",
      "Contribute to the development of QONG Studio using AI-assisted development tools such as Claude and VS Code.",
      "Configure and manage development workflows with GitHub Actions, using AI-assisted workflow creation.",
      "Participate in client meetings, explain technical information clearly, answer queries, and deliver product presentations.",
    ],
  },
  {
    title: "Trainee Accessibility Tester",
    company: "Barrier Break",
    logo: "BB",
    colors: ["#0ea5e9", "#22d3ee"],
    period: "Jun 2025 – Feb 2026",
    current: false,
    points: [
      "Performed web, PDF, and Word document accessibility testing against WCAG guidelines using NVDA and JAWS screen readers.",
      "Identified and reported defects using Excel and Jira, and strengthened communication and collaboration skills through team meetings.",
    ],
  },
];

const FEATURED_PROJECT = {
  title: "ApexFlow — Project Management Platform",
  badge: "Featured Project",
  status: "In Progress",
  period: "Dec 2026 – Present",
  description:
    "A microservices-based project management and issue-tracking platform for IT, developer, and QA teams. It pairs a React + TypeScript frontend with four FastAPI microservices behind an API Gateway — Auth, Ticket, Project, and Notification — each backed by its own PostgreSQL database and orchestrated with Docker Compose. Built with AI-assisted development tools such as Claude and VS Code.",
  tags: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Docker", "Microservices", "JWT Auth", "Claude"],
  link: "https://github.com/prajwalgowda427/ApexFlow",
};

const PROJECTS = [
  {
    title: "Student Information Management Application",
    date: "May 2025",
    icon: "cap",
    cover: "cover-1",
    description:
      "Built a student management application with Java, Spring Boot, React.js, and REST APIs, supporting full CRUD operations. Deployed it on an AWS EC2 Linux instance, gaining hands-on experience with cloud hosting and application deployment.",
    tags: ["Java", "Spring Boot", "React.js", "MySQL", "AWS EC2", "Linux", "REST APIs"],
    link: "https://github.com/prajwalgowda427",
    linkLabel: "More on GitHub",
  },
  {
    title: "Event Management System",
    date: "Nov 2024",
    icon: "calendar",
    cover: "cover-2",
    description:
      "Developed a dynamic web application for booking and managing events, including event listings, bookings, and user registration. Used Java Servlets and JSP for server-side logic and connected to a MySQL database via JDBC.",
    tags: ["Java", "Servlet", "JSP", "JDBC", "MySQL", "HTML", "CSS"],
    link: "https://github.com/prajwalgowda427",
    linkLabel: "More on GitHub",
  },
];

const TRAINING = [
  {
    title: "DevOps Training",
    org: "Tech with Nana · Self-Learning",
    period: "Jul 2026 – Present",
    current: true,
    icon: "box",
    points: [
      "Built, managed, and ran containerized applications with Docker.",
      "Used Linux commands for file management and directory navigation to host and manage a server.",
      "Gained a solid understanding of CI/CD pipelines and workflow management.",
      "Currently learning Kubernetes fundamentals and Terraform basics for container orchestration and infrastructure provisioning.",
    ],
  },
  {
    title: "Linux System Administration Training",
    org: "Self-Learning",
    period: "Jan 2026 – Mar 2026",
    current: false,
    icon: "terminal",
    points: [
      "Learned Linux file system management, user administration, permissions, and package management.",
      "Practiced Bash scripting, process management, and service configuration.",
      "Gained hands-on experience with command-line operations and basic system troubleshooting.",
      "Built a working knowledge of disk management and day-to-day system administration tasks.",
    ],
  },
  {
    title: "Java Full Stack Development Training",
    org: "Pentagon Space Training Institute",
    period: "Jul 2024 – Jan 2025",
    current: false,
    icon: "code",
    points: [
      "Completed hands-on training in core Java and object-oriented programming.",
      "Built backend services and REST APIs with Spring Boot, and connected them to MySQL databases.",
      "Created responsive interfaces using HTML, CSS, JavaScript, and React.js (basics).",
      "Developed full-stack projects covering database connectivity, backend logic, and front-end integration.",
    ],
  },
];

/* ------------------------------------------------------------------ *
 *  2. Icons (inline SVG, lucide-style)
 * ------------------------------------------------------------------ */

const ICONS = {
  mail: [
    ["rect", { x: 2, y: 4, width: 20, height: 16, rx: 2 }],
    ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" }],
  ],
  phone: [
    ["path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" }],
  ],
  pin: [
    ["path", { d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" }],
    ["circle", { cx: 12, cy: 10, r: 3 }],
  ],
  github: [
    ["path", { d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" }],
    ["path", { d: "M9 18c-4.51 2-5-2-7-2" }],
  ],
  external: [
    ["path", { d: "M15 3h6v6" }],
    ["path", { d: "M10 14 21 3" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }],
  ],
  arrowRight: [
    ["path", { d: "M5 12h14" }],
    ["path", { d: "m12 5 7 7-7 7" }],
  ],
  arrowUp: [
    ["path", { d: "m18 15-6-6-6 6" }],
  ],
  sun: [
    ["circle", { cx: 12, cy: 12, r: 4 }],
    ["path", { d: "M12 2v2" }], ["path", { d: "M12 20v2" }],
    ["path", { d: "m4.93 4.93 1.41 1.41" }], ["path", { d: "m17.66 17.66 1.41 1.41" }],
    ["path", { d: "M2 12h2" }], ["path", { d: "M20 12h2" }],
    ["path", { d: "m6.34 17.66-1.41 1.41" }], ["path", { d: "m19.07 4.93-1.41 1.41" }],
  ],
  moon: [
    ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" }],
  ],
  menu: [
    ["path", { d: "M4 6h16" }], ["path", { d: "M4 12h16" }], ["path", { d: "M4 18h16" }],
  ],
  x: [
    ["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }],
  ],
  cloud: [
    ["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" }],
  ],
  code: [
    ["path", { d: "m16 18 6-6-6-6" }], ["path", { d: "m8 6-6 6 6 6" }],
  ],
  terminal: [
    ["path", { d: "m4 17 6-6-6-6" }], ["path", { d: "M12 19h8" }],
  ],
  server: [
    ["rect", { x: 2, y: 2, width: 20, height: 8, rx: 2 }],
    ["rect", { x: 2, y: 14, width: 20, height: 8, rx: 2 }],
    ["path", { d: "M6 6h.01" }], ["path", { d: "M6 18h.01" }],
  ],
  database: [
    ["ellipse", { cx: 12, cy: 5, rx: 9, ry: 3 }],
    ["path", { d: "M3 5v14a9 3 0 0 0 18 0V5" }],
    ["path", { d: "M3 12a9 3 0 0 0 18 0" }],
  ],
  layers: [
    ["path", { d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" }],
    ["path", { d: "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" }],
    ["path", { d: "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" }],
  ],
  box: [
    ["path", { d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" }],
    ["path", { d: "m3.3 7 8.7 5 8.7-5" }],
    ["path", { d: "M12 22V12" }],
  ],
  briefcase: [
    ["rect", { x: 2, y: 7, width: 20, height: 14, rx: 2 }],
    ["path", { d: "M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" }],
  ],
  cap: [
    ["path", { d: "M22 10v6" }],
    ["path", { d: "M2 10l10-5 10 5-10 5z" }],
    ["path", { d: "M6 12v5c3 3 9 3 12 0v-5" }],
  ],
  folder: [
    ["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }],
  ],
  calendar: [
    ["rect", { x: 3, y: 4, width: 18, height: 18, rx: 2 }],
    ["path", { d: "M16 2v4" }], ["path", { d: "M8 2v4" }], ["path", { d: "M3 10h18" }],
  ],
  check: [
    ["path", { d: "M20 6 9 17l-5-5" }],
  ],
  sparkles: [
    ["path", { d: "m12 3-1.9 5.8a2 2 0 0 1-1.287 1.288L3 12l5.8 1.9a2 2 0 0 1 1.288 1.287L12 21l1.9-5.8a2 2 0 0 1 1.287-1.288L21 12l-5.8-1.9a2 2 0 0 1-1.288-1.287Z" }],
  ],
  target: [
    ["circle", { cx: 12, cy: 12, r: 10 }],
    ["circle", { cx: 12, cy: 12, r: 6 }],
    ["circle", { cx: 12, cy: 12, r: 2 }],
  ],
};

function Icon({ name, size = 20, className = "", strokeWidth = 2 }) {
  const parts = ICONS[name] || [];
  return h(
    "svg",
    {
      className: `icon ${className}`.trim(),
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      focusable: "false",
    },
    parts.map(([tag, attrs], i) => h(tag, { key: i, ...attrs }))
  );
}

/* ------------------------------------------------------------------ *
 *  3. Small building blocks
 * ------------------------------------------------------------------ */

function SectionHeader({ eyebrow, title, subtitle }) {
  return h(
    "div",
    { className: "section-header reveal" },
    h("span", { className: "eyebrow" }, eyebrow),
    h("h2", { className: "section-title" }, title),
    subtitle && h("p", { className: "section-sub" }, subtitle)
  );
}

/* Counts up from 0 to the numeric part of `value` (e.g. "1+" → 1 then "+") */
function Counter({ value }) {
  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      setN(target);
      return undefined;
    }
    let raf = 0;
    let started = false;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || started) return;
          started = true;
          const t0 = performance.now();
          const duration = 1100;
          const tick = (now) => {
            const p = Math.min(1, (now - t0) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setN(Math.round(target * eased));
            if (p < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
          io.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [target]);

  return h("span", { ref, className: "stat-num" }, `${n}${suffix}`);
}

/* Types and deletes each role in turn (disabled for reduced motion) */
function useTypewriter(words, enabled) {
  const [text, setText] = useState(enabled ? "" : words[0]);
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setText(words[0]);
      return undefined;
    }
    const word = words[wordIndex % words.length];
    let delay = deleting ? 40 : 85;
    if (!deleting && text === word) delay = 2000;
    if (deleting && text === "") delay = 280;

    const timer = setTimeout(() => {
      if (!deleting) {
        if (text === word) setDeleting(true);
        else setText(word.slice(0, text.length + 1));
      } else if (text === "") {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      } else {
        setText(word.slice(0, text.length - 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, wordIndex, enabled, words]);

  return text;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReduced(e.matches);
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else mq.addListener(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", onChange);
      else mq.removeListener(onChange);
    };
  }, []);
  return reduced;
}

function getInitialTheme() {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

/* ------------------------------------------------------------------ *
 *  4. Sections
 * ------------------------------------------------------------------ */

function Navbar({ theme, onToggleTheme, menuOpen, setMenuOpen, active, scrolled }) {
  const closeMenu = () => setMenuOpen(false);
  const nextThemeLabel = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  return h(
    "header",
    { className: `navbar ${scrolled ? "scrolled" : ""}` },
    h(
      "nav",
      { className: "nav-inner", "aria-label": "Primary" },
      h(
        "a",
        { href: "#home", className: "brand", onClick: closeMenu, "aria-label": "Prajwal S — back to top" },
        h("span", { className: "brand-mark", "aria-hidden": "true" }, PROFILE.initials),
        h("span", null, "Prajwal S", h("span", { className: "brand-dot" }, "."))
      ),
      h(
        "ul",
        { className: `nav-links ${menuOpen ? "open" : ""}`, id: "nav-menu" },
        NAV_LINKS.map((link) =>
          h(
            "li",
            { key: link.id },
            h(
              "a",
              {
                href: `#${link.id}`,
                className: active === link.id ? "active" : "",
                "aria-current": active === link.id ? "true" : undefined,
                onClick: closeMenu,
              },
              link.label
            )
          )
        )
      ),
      h(
        "div",
        { className: "nav-actions" },
        h(
          "button",
          {
            type: "button",
            className: "icon-btn",
            onClick: onToggleTheme,
            "aria-label": nextThemeLabel,
            title: nextThemeLabel,
          },
          h(Icon, { name: theme === "dark" ? "sun" : "moon", size: 18 })
        ),
        h(
          "a",
          { href: "#contact", className: "btn btn-primary btn-sm nav-cta", onClick: closeMenu },
          "Let's Talk",
          h(Icon, { name: "arrowRight", size: 15 })
        ),
        h(
          "button",
          {
            type: "button",
            className: "icon-btn menu-btn",
            onClick: () => setMenuOpen((open) => !open),
            "aria-label": menuOpen ? "Close navigation menu" : "Open navigation menu",
            "aria-expanded": menuOpen ? "true" : "false",
            "aria-controls": "nav-menu",
          },
          h(Icon, { name: menuOpen ? "x" : "menu", size: 20 })
        )
      ),
      h(PagePipeline, { active })
    )
  );
}

/* Pipeline drawn inside the navbar, right under the brand and nav links:
   one stage bubble per section, centred under its label ("Prajwal S" → Home,
   "About", "Skills", … "Contact"). The fill and its glowing head track scroll
   progress, passed stages turn solid and the current one pulses.
   On mobile the links live in the menu, so the stages spread evenly between the
   brand and the right edge instead. With reduced motion the pulse is off (CSS). */
function PagePipeline({ active }) {
  const [geom, setGeom] = useState({
    x: 0,
    w: 0,
    pos: PIPE_STAGES.map(() => 0),
    t: PIPE_STAGES.map(() => 0),
  });

  React.useLayoutEffect(() => {
    const measure = () => {
      const nav = document.querySelector(".nav-inner");
      const brand = nav && nav.querySelector(".brand");
      const links = nav && nav.querySelector(".nav-links");
      if (!nav || !brand || !links) return;
      const navRect = nav.getBoundingClientRect();
      const linkEls = PIPE_STAGES.slice(1).map((stage) => links.querySelector(`a[href="#${stage.id}"]`));
      const inline = getComputedStyle(links).flexDirection === "row" && linkEls.every((el) => el && el.getBoundingClientRect().width > 0);

      let centers;
      if (inline) {
        centers = [brand, ...linkEls].map((el) => {
          const r = el.getBoundingClientRect();
          return r.left + r.width / 2 - navRect.left;
        });
      } else {
        const pad = parseFloat(getComputedStyle(nav).paddingRight) || 0;
        const br = brand.getBoundingClientRect();
        const start = br.left + br.width / 2 - navRect.left;
        const end = navRect.width - pad - 10;
        centers = PIPE_STAGES.map((_, i) => start + ((end - start) * i) / (PIPE_STAGES.length - 1));
      }

      const x = centers[0];
      const w = Math.max(0, centers[centers.length - 1] - x);

      /* Scroll position at which each section becomes the active one (same 150px rule as the scroll-spy) */
      const doc = document.documentElement;
      const max = Math.max(0, doc.scrollHeight - window.innerHeight);
      const sy = window.scrollY || window.pageYOffset || 0;
      let prev = 0;
      const t = PIPE_STAGES.map((stage) => {
        const el = document.getElementById(stage.id);
        if (!el) return prev;
        const top = el.getBoundingClientRect().top + sy - 150;
        prev = Math.max(prev, Math.min(max, Math.max(0, top)));
        return prev;
      });

      setGeom({ x, w, pos: centers.map((c) => c - x), t });
    };

    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure).catch(() => {});
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
    };
  }, []);

  /* Fill + glowing head: map scroll position onto the bubbles piecewise, so the line
     reaches each bubble exactly when its section becomes the active one. */
  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      const { pos, t, w } = geom;
      let p = 0;
      if (w > 0) {
        if (y >= t[t.length - 1]) {
          p = 1;
        } else {
          let i = 0;
          while (i < t.length - 2 && y >= t[i + 1]) i++;
          const span = t[i + 1] - t[i];
          const f = span > 0 ? Math.max(0, Math.min(1, (y - t[i]) / span)) : 1;
          p = (pos[i] + (pos[i + 1] - pos[i]) * f) / w;
        }
      }
      const pct = `${(Math.max(0, Math.min(1, p)) * 100).toFixed(3)}%`;
      const bar = document.getElementById("scroll-progress");
      if (bar) bar.style.width = pct;
      const head = document.getElementById("pipeline-head");
      if (head) {
        head.style.left = pct;
        head.classList.toggle("is-visible", y > 8);
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [geom]);

  const activeIndex = Math.max(0, PIPE_STAGES.findIndex((stage) => stage.id === active));

  return h(
    "div",
    { className: "nav-pipeline", "aria-hidden": "true" },
    h(
      "div",
      { className: "nav-pipeline-track", style: { left: `${geom.x}px`, width: `${geom.w}px` } },
      h("div", { className: "nav-pipeline-fill", id: "scroll-progress" }),
      PIPE_STAGES.map((stage, i) =>
        h("a", {
          key: stage.id,
          href: `#${stage.id}`,
          className: `pipe-dot${i < activeIndex ? " is-done" : i === activeIndex ? " is-active" : ""}`,
          style: { left: `${geom.pos[i]}px` },
          tabIndex: -1,
          title: stage.label,
        })
      ),
      h("span", { className: "nav-pipeline-head", id: "pipeline-head" })
    )
  );
}

function Hero() {
  const reduced = usePrefersReducedMotion();
  const typed = useTypewriter(PROFILE.roles, !reduced);
  return h(
    "section",
    { id: "home", className: "hero" },
    h(
      "div",
      { className: "hero-inner" },
      h(
        "div",
        { className: "hero-copy" },
        h(
          "span",
          { className: "hero-badge" },
          h("span", { className: "pulse-dot", "aria-hidden": "true" }),
          "Open to Software & Cloud/DevOps roles"
        ),
        h(
          "h1",
          { className: "hero-title" },
          "Hi, I'm ",
          h("span", { className: "gradient-text" }, "Prajwal S"),
          h("span", { className: "gradient-text" }, ".")
        ),
        h(
          "p",
          { className: "hero-role", "aria-label": `Roles: ${PROFILE.roles.join(", ")}` },
          h("span", { className: "typed" }, typed),
          h("span", { className: "caret", "aria-hidden": "true" })
        ),
        h(
          "p",
          { className: "hero-desc" },
          "I build clean, reliable software — and the cloud infrastructure that runs it. From Java and Spring Boot backends to AWS, Linux, and Docker, I enjoy owning a problem from first commit to production."
        ),
        h(
          "div",
          { className: "hero-actions" },
          h("a", { href: "#projects", className: "btn btn-primary" }, "View My Work", h(Icon, { name: "arrowRight", size: 18 })),
          h("a", { href: "#contact", className: "btn btn-ghost" }, "Get In Touch"),
          h(
            "a",
            {
              href: PROFILE.github,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "icon-btn social-btn",
              "aria-label": "GitHub profile (opens in a new tab)",
              title: "GitHub",
            },
            h(Icon, { name: "github", size: 19 })
          )
        ),
        h(
          "div",
          { className: "hero-meta" },
          h("span", null, h(Icon, { name: "pin", size: 16 }), PROFILE.location),
          h("span", null, h(Icon, { name: "mail", size: 16 }), h("a", { href: `mailto:${PROFILE.email}` }, PROFILE.email))
        )
      ),
      h(
        "div",
        { className: "hero-visual" },
        h("div", { className: "photo-glow", "aria-hidden": "true" }),
        h("div", { className: "photo-backdrop", "aria-hidden": "true" }),
        h(
          "div",
          { className: "photo-frame" },
          h("img", { src: PROFILE.photo, alt: "Portrait of Prajwal S", width: 400, height: 450 })
        ),
        h("span", { className: "float-chip chip-1" }, h(Icon, { name: "cloud", size: 17 }), "AWS"),
        h("span", { className: "float-chip chip-2" }, h(Icon, { name: "box", size: 17 }), "Docker"),
        h("span", { className: "float-chip chip-3" }, h(Icon, { name: "code", size: 17 }), "Java"),
        h("span", { className: "float-chip chip-4" }, h(Icon, { name: "layers", size: 17 }), "React")
      )
    ),
    h(
      "div",
      { className: "stats-bar reveal", role: "list", "aria-label": "Career highlights" },
      ABOUT.stats.map((stat) =>
        h(
          "div",
          { className: "stat", role: "listitem", key: stat.label },
          h(Counter, { value: stat.value }),
          h("span", { className: "stat-label" }, h(Icon, { name: stat.icon, size: 15 }), stat.label)
        )
      )
    )
  );
}

function About() {
  const codeLabel =
    "const prajwal = { role: 'Software Developer', location: 'Bengaluru, India', focus: ['Java', 'Spring Boot', 'AWS'], learning: ['Kubernetes', 'Terraform'], motto: 'Build clean. Ship reliably.' }";
  return h(
    "section",
    { id: "about", className: "section about" },
    h(SectionHeader, {
      eyebrow: "Get to know me",
      title: "About Me",
      subtitle: "A quick look at who I am, what I do, and where I'm headed.",
    }),
    h(
      "div",
      { className: "about-grid" },
      h(
        "div",
        { className: "about-visual reveal" },
        h(
          "div",
          { className: "code-window" },
          h(
            "div",
            { className: "code-bar", "aria-hidden": "true" },
            h("span", { className: "code-dot r" }),
            h("span", { className: "code-dot y" }),
            h("span", { className: "code-dot g" }),
            h("span", { className: "code-title" }, "prajwal.js")
          ),
          h(
            "div",
            { className: "code-body", role: "img", "aria-label": codeLabel },
            CODE_LINES.map((parts, lineIndex) =>
              h(
                "div",
                { className: "code-line", key: lineIndex },
                parts.map(([text, cls], partIndex) => h("span", { key: partIndex, className: `c-${cls}` }, text))
              )
            )
          )
        ),
        h(
          "div",
          { className: "edu-card" },
          h("span", { className: "edu-icon" }, h(Icon, { name: "cap", size: 22 })),
          h(
            "div",
            null,
            h("h4", null, ABOUT.education.degree),
            h("p", { className: "edu-school" }, ABOUT.education.college),
            h("div", { className: "edu-meta" }, h("span", { className: "edu-pill" }, `CGPA ${ABOUT.education.cgpa}`))
          )
        )
      ),
      h(
        "div",
        { className: "about-content reveal", style: { "--d": "120ms" } },
        h("h3", { className: "about-heading" }, ABOUT.headline),
        ABOUT.paragraphs.map((paragraph, i) => h("p", { key: i }, paragraph)),
        h(
          "div",
          { className: "objective-card" },
          h(
            "div",
            { className: "objective-head" },
            h("span", { className: "objective-icon" }, h(Icon, { name: "target", size: 19 })),
            h("h4", null, "Career Objective")
          ),
          h(
            "ul",
            { className: "objective-list" },
            ABOUT.objective.map((text) =>
              h("li", { key: text }, h(Icon, { name: "check", size: 16 }), h("span", null, text))
            )
          )
        )
      )
    )
  );
}

function Skills() {
  return h(
    "section",
    { id: "skills", className: "section skills" },
    h(SectionHeader, {
      eyebrow: "What I work with",
      title: "Technical Skills",
      subtitle: "The cloud, DevOps, and development tools I use to get things done.",
    }),
    h(
      "div",
      { className: "skills-grid" },
      SKILL_GROUPS.map((group, groupIndex) =>
        h(
          "article",
          {
            className: `skill-group reveal ${group.className}`,
            key: group.title,
            style: { "--d": `${groupIndex * 110}ms` },
          },
          h(
            "div",
            { className: "skill-group-head" },
            h("span", { className: "skill-icon" }, h(Icon, { name: group.icon, size: 22 })),
            h("div", null, h("h3", null, group.title), h("p", null, group.tagline)),
            h("span", { className: "skill-count", title: `${group.skills.length} skills` }, group.skills.length)
          ),
          h(
            "div",
            { className: "skill-rows" },
            group.skills.map((skill, skillIndex) =>
              h(
                "div",
                { className: "skill-row", key: skill.name },
                h(
                  "div",
                  { className: "skill-row-top" },
                  h("span", { className: "skill-name" }, skill.name),
                  h("span", { className: "skill-pct" }, `${skill.proficiency}%`)
                ),
                h(
                  "div",
                  {
                    className: "skill-bar",
                    role: "progressbar",
                    "aria-label": skill.name,
                    "aria-valuenow": skill.proficiency,
                    "aria-valuemin": 0,
                    "aria-valuemax": 100,
                  },
                  h("div", {
                    className: "skill-fill",
                    style: { "--w": `${skill.proficiency}%`, "--d": `${skillIndex * 90}ms` },
                  })
                )
              )
            )
          )
        )
      )
    )
  );
}

function Experience() {
  return h(
    "section",
    { id: "experience", className: "section experience" },
    h(SectionHeader, {
      eyebrow: "Where I've worked",
      title: "Experience",
      subtitle: "Roles where I've built, tested, and supported real products.",
    }),
    h(
      "div",
      { className: "timeline" },
      EXPERIENCE.map((exp, i) =>
        h(
          "div",
          { className: "timeline-item reveal", key: exp.company, style: { "--d": `${i * 120}ms` } },
          h("span", { className: "timeline-dot", "aria-hidden": "true" }),
          h(
            "article",
            { className: "exp-card glow-card" },
            h(
              "div",
              { className: "exp-head" },
              h(
                "span",
                { className: "exp-logo", "aria-hidden": "true", style: { "--c1": exp.colors[0], "--c2": exp.colors[1] } },
                exp.logo
              ),
              h("div", { className: "exp-titles" }, h("h3", null, exp.title), h("p", { className: "exp-company" }, exp.company)),
              h(
                "span",
                { className: `period-pill ${exp.current ? "current" : ""}` },
                exp.current && h("span", { className: "pulse-dot", "aria-hidden": "true" }),
                exp.period
              )
            ),
            h("ul", { className: "bullet-list" }, exp.points.map((point) => h("li", { key: point }, point)))
          )
        )
      )
    )
  );
}

function Projects() {
  const services = ["Auth", "Ticket", "Project", "Notification"];
  return h(
    "section",
    { id: "projects", className: "section projects" },
    h(SectionHeader, {
      eyebrow: "Things I've built",
      title: "Projects",
      subtitle: "Selected work that shows how I think about backends, frontends, and infrastructure.",
    }),
    h(
      "article",
      { className: "project-featured reveal glow-card" },
      h(
        "div",
        { className: "featured-copy" },
        h(
          "div",
          { className: "featured-meta" },
          h("span", { className: "featured-badge" }, h(Icon, { name: "sparkles", size: 14 }), FEATURED_PROJECT.badge),
          h(
            "span",
            { className: "period-pill current" },
            h("span", { className: "pulse-dot", "aria-hidden": "true" }),
            FEATURED_PROJECT.status
          ),
          h("span", { className: "period-pill" }, FEATURED_PROJECT.period)
        ),
        h("h3", null, FEATURED_PROJECT.title),
        h("p", null, FEATURED_PROJECT.description),
        h(
          "div",
          { className: "project-tags" },
          FEATURED_PROJECT.tags.map((tag) => h("span", { className: "tag", key: tag }, tag))
        ),
        h(
          "div",
          { className: "project-links" },
          h(
            "a",
            {
              className: "btn btn-primary btn-sm",
              href: FEATURED_PROJECT.link,
              target: "_blank",
              rel: "noopener noreferrer",
            },
            h(Icon, { name: "github", size: 16 }),
            "View Source",
            h(Icon, { name: "external", size: 14 })
          )
        )
      ),
      h(
        "div",
        { className: "featured-visual" },
        h(
          "div",
          {
            className: "arch-card",
            role: "img",
            "aria-label":
              "Architecture diagram: a React and TypeScript UI calls the API Gateway, which routes to four microservices — Auth, Ticket, Project, and Notification — each with its own PostgreSQL database, all orchestrated with Docker Compose.",
          },
          h("div", { className: "arch-row" }, h("span", { className: "arch-node node-front" }, h(Icon, { name: "code", size: 13 }), "React + TypeScript UI")),
          h("span", { className: "arch-arrow", "aria-hidden": "true" }, "↓"),
          h("div", { className: "arch-row" }, h("span", { className: "arch-node node-gateway" }, h(Icon, { name: "server", size: 13 }), "API Gateway")),
          h("span", { className: "arch-arrow", "aria-hidden": "true" }, "↓"),
          h(
            "div",
            { className: "arch-row" },
            services.map((svc) => h("span", { className: "arch-node node-svc", key: svc }, svc))
          ),
          h("span", { className: "arch-arrow", "aria-hidden": "true" }, "↓"),
          h("div", { className: "arch-row" }, h("span", { className: "arch-node node-db" }, h(Icon, { name: "database", size: 13 }), "PostgreSQL · 4 databases")),
          h("span", { className: "arch-caption" }, h(Icon, { name: "box", size: 12 }), "Orchestrated with Docker Compose")
        )
      )
    ),
    h(
      "div",
      { className: "projects-grid" },
      PROJECTS.map((proj, i) =>
        h(
          "article",
          { className: "project-card reveal glow-card", key: proj.title, style: { "--d": `${i * 120}ms` } },
          h(
            "div",
            { className: `project-cover ${proj.cover}` },
            h("span", { className: "project-cover-icon", "aria-hidden": "true" }, h(Icon, { name: proj.icon, size: 30 })),
            h("span", { className: "project-date" }, proj.date)
          ),
          h(
            "div",
            { className: "project-body" },
            h("h3", null, proj.title),
            h("p", null, proj.description),
            h("div", { className: "project-tags" }, proj.tags.map((tag) => h("span", { className: "tag", key: tag }, tag))),
            h(
              "div",
              { className: "project-links" },
              h(
                "a",
                { className: "text-link", href: proj.link, target: "_blank", rel: "noopener noreferrer" },
                proj.linkLabel,
                h(Icon, { name: "arrowRight", size: 15 })
              )
            )
          )
        )
      )
    )
  );
}

function Training() {
  return h(
    "section",
    { id: "training", className: "section training" },
    h(SectionHeader, {
      eyebrow: "Always learning",
      title: "Training & Continuous Learning",
      subtitle: "Self-learning tracks and professional programs that sharpened my skills.",
    }),
    h(
      "div",
      { className: "training-grid" },
      TRAINING.map((item, i) =>
        h(
          "article",
          { className: "training-card reveal glow-card", key: item.title, style: { "--d": `${i * 110}ms` } },
          h(
            "div",
            { className: "training-top" },
            h("span", { className: "training-icon" }, h(Icon, { name: item.icon, size: 21 })),
            h(
              "span",
              { className: `period-pill ${item.current ? "current" : ""}` },
              item.current && h("span", { className: "pulse-dot", "aria-hidden": "true" }),
              item.period
            )
          ),
          h("h3", null, item.title),
          h("p", { className: "training-org" }, item.org),
          h("ul", { className: "bullet-list" }, item.points.map((point) => h("li", { key: point }, point)))
        )
      )
    )
  );
}

function Contact({ year }) {
  const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent("Opportunity for Prajwal S")}`;
  return h(
    "section",
    { id: "contact", className: "section contact-section" },
    h(
      "div",
      { className: "contact-card reveal" },
      h("span", { className: "eyebrow" }, "Get in touch"),
      h("h2", null, "Let's build something ", h("span", { className: "gradient-text" }, "great together"), "."),
      h(
        "p",
        { className: "contact-lead" },
        "I'm open to software development and cloud/DevOps opportunities. Whether you have a role, a project, or just a question — my inbox is always open."
      ),
      h(
        "div",
        { className: "contact-grid" },
        h(
          "a",
          { className: "contact-tile", href: `mailto:${PROFILE.email}` },
          h("span", { className: "contact-icon" }, h(Icon, { name: "mail", size: 19 })),
          h("span", { className: "contact-label" }, "Email"),
          h("span", { className: "contact-value" }, PROFILE.email)
        ),
        h(
          "a",
          { className: "contact-tile", href: `tel:${PROFILE.phoneRaw}` },
          h("span", { className: "contact-icon" }, h(Icon, { name: "phone", size: 19 })),
          h("span", { className: "contact-label" }, "Phone"),
          h("span", { className: "contact-value" }, PROFILE.phone)
        ),
        h(
          "div",
          { className: "contact-tile" },
          h("span", { className: "contact-icon" }, h(Icon, { name: "pin", size: 19 })),
          h("span", { className: "contact-label" }, "Location"),
          h("span", { className: "contact-value" }, PROFILE.shortLocation)
        )
      ),
      h(
        "div",
        { className: "contact-actions" },
        h("a", { className: "btn btn-primary btn-lg", href: mailto }, h(Icon, { name: "mail", size: 18 }), "Say Hello"),
        h(
          "a",
          {
            className: "btn btn-ghost btn-lg",
            href: PROFILE.github,
            target: "_blank",
            rel: "noopener noreferrer",
          },
          h(Icon, { name: "github", size: 18 }),
          "GitHub Profile"
        )
      )
    ),
    h(
      "footer",
      { className: "footer" },
      h(
        "div",
        { className: "footer-left" },
        h("span", { className: "brand-mark small", "aria-hidden": "true" }, PROFILE.initials),
        h("span", null, `© ${year} ${PROFILE.name}. All rights reserved.`)
      ),
      h(
        "div",
        { className: "footer-right" },
        h("span", null, "Designed & built with care."),
        h(
          "a",
          {
            href: PROFILE.github,
            target: "_blank",
            rel: "noopener noreferrer",
            "aria-label": "GitHub profile (opens in a new tab)",
            title: "GitHub",
          },
          h(Icon, { name: "github", size: 18 })
        )
      )
    )
  );
}

/* ------------------------------------------------------------------ *
 *  5. App
 * ------------------------------------------------------------------ */

function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const year = new Date().getFullYear();

  /* Theme: apply to <html>, remember manual picks */
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#06060c" : "#f5f6fb");
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) {
      /* storage unavailable — theme still switches for this visit */
    }
    setTheme(next);
  };

  /* Follow OS theme changes until the visitor picks a theme manually */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = (e) => {
      let saved = null;
      try {
        saved = localStorage.getItem(THEME_KEY);
      } catch (err) {
        saved = null;
      }
      if (!saved) setTheme(e.matches ? "light" : "dark");
    };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else if (mq.addListener) mq.addListener(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", onChange);
      else if (mq.removeListener) mq.removeListener(onChange);
    };
  }, []);

  /* Scroll: navbar state, scroll-spy, back-to-top (the pipeline fill lives in PagePipeline) */
  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;

      setScrolled(y > 24);
      setShowTop(y > 700);

      let current = "home";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 150) current = id;
      }
      if (max > 0 && y >= max - 2) current = "contact";
      setActive(current);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* Reveal on scroll (also starts the skill bar animations) */
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in-view"));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* Cursor spotlight on cards */
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;
    const onMove = (e) => {
      const card = e.target && e.target.closest ? e.target.closest(".glow-card") : null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  /* Soft glow that follows the cursor */
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return undefined;
    const glow = document.createElement("div");
    glow.className = "mouse-glow";
    glow.setAttribute("aria-hidden", "true");
    document.body.appendChild(glow);
    let raf = 0;
    let gx = 0;
    let gy = 0;
    const onMove = (e) => {
      gx = e.clientX;
      gy = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
        raf = 0;
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
      glow.remove();
    };
  }, []);

  /* Close the mobile menu on Escape, outside click, or resize to desktop */
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (e) => {
      const target = e.target;
      if (target && target.closest && target.closest(".nav-inner")) return;
      setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 860) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return h(
    React.Fragment,
    null,
    h(Navbar, { theme, onToggleTheme: toggleTheme, menuOpen, setMenuOpen, active, scrolled }),
    h(
      "main",
      null,
      h(Hero),
      h(About),
      h(Skills),
      h(Experience),
      h(Projects),
      h(Training),
      h(Contact, { year })
    ),
    h(
      "button",
      {
        type: "button",
        className: `back-to-top ${showTop ? "show" : ""}`,
        onClick: scrollToTop,
        "aria-label": "Back to top",
        title: "Back to top",
        tabIndex: showTop ? 0 : -1,
      },
      h(Icon, { name: "arrowUp", size: 20 })
    )
  );
}

/* ------------------------------------------------------------------ *
 *  6. Mount
 * ------------------------------------------------------------------ */

(function mount() {
  const rootEl = document.getElementById("root");
  if (rootEl && window.React && window.ReactDOM) {
    ReactDOM.createRoot(rootEl).render(h(App));
  }
})();

