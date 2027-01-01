// React.createElement keeps this page runnable without a JSX build step.
const h = React.createElement;
// Resume-backed project details and skills, followed by areas of ongoing focus.
const projects = [
  {
    id: "01",
    kind: "one",
    label: "Machine learning / Web app",
    mark: "ML",
    flow: ["Health inputs", "Trained model", "Prediction"],
    title: "Multiple Disease Prediction",
    description:
      "A Streamlit and Python application using trained models to explore predictions for diabetes, heart disease and Parkinson's disease.",
    stack: ["Python", "Streamlit", "SVM", "Logistic regression"],
    highlights: [
      "Accepts user-provided health parameters",
      "Predicts diabetes, heart disease and Parkinson's disease",
      "Uses trained classification models",
    ],
  },
  {
    id: "02",
    kind: "two",
    label: "Web application / Management",
    mark: "HM",
    flow: ["Room requests", "Student records", "Admin dashboard"],
    title: "Hostel Management System",
    description:
      "A web application for room requests and administration, including student records, complaints and payments.",
    stack: ["PHP", "MySQL", "Apache", "phpMyAdmin"],
    highlights: [
      "Shows room availability and handles booking requests",
      "Manages hostel details and student records",
      "Tracks complaints and payments through an admin dashboard",
    ],
  },
];
function BehindWebsite() {
  return h("section", { id: "behind", className: "wrap behind section" },
    h("div", null,
      h("h2", null, "Behind This Website"),
      h("p", null, "I used React to filter projects and Tailwind CSS to adapt the grid to smaller screens. The portrait combines moving fabric layers, reflected light and smoke drawn on a canvas. It pauses when you scroll past it."),
      h("a", { className: "textlink source-link", href: "https://github.com/princemish/portfolio",
        target: "_blank", rel: "noopener noreferrer" }, "View source on GitHub ↗"),
    ),
    h("div", { className: "art-size" },
      h("strong", null, "26.8 MB → 121 KB"),
      h("p", null, "Background download at 1080p after switching from a 5K PNG to responsive AVIF images."),
      h("p", null, "The whole page transferred about 250 KB in a local test at 1440 × 900."),
    ),
  );
}
const skillGroups = [
  {
    title: "Java & backend",
    category: "Backend & data",
    icon: "M3 4h18v6H3zM3 14h18v6H3zM6 7h1m-1 10h1",
    items: ["Java", "Spring Boot", "PHP"],
    detail: "I used PHP to handle room requests and manage student records.",
    link: ["Hostel Management System", "#project-02"],
  },
  {
    title: "JavaScript & frontend",
    category: "Frontend",
    icon: "M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18",
    items: ["HTML", "CSS", "React", "Tailwind CSS"],
    detail: "I'm learning JavaScript. This portfolio uses React for project filters and Tailwind CSS for responsive layouts.",
    link: ["Behind This Website", "#behind"],
  },
  {
    title: "Relational databases",
    category: "Backend & data",
    icon: "M3 6a9 3.5 0 1 0 18 0 9 3.5 0 1 0-18 0M3 6v12a9 3.5 0 0 0 18 0V6M3 12a9 3.5 0 0 0 18 0",
    items: ["SQL", "MySQL", "PostgreSQL"],
    detail: "I used MySQL for hostel records and completed PostgreSQL training through IIT Bombay’s Spoken Tutorial.",
  },
  {
    title: "Python & machine learning",
    category: "Backend & data",
    icon: "M3 20V4m0 16h18M6 15l5-6 4 3 6-8M17 4h4v4",
    items: ["Python", "Streamlit", "SVM", "Logistic regression"],
    detail: "I built a Streamlit interface that passes form inputs to trained classification models.",
    link: ["Multiple Disease Prediction", "#project-01"],
  },
  {
    title: "Version control & hosting",
    category: "Tools",
    icon: "M6 8v8m0-8a3 3 0 1 0 0-6 3 3 0 1 0 0 6m0 14a3 3 0 1 0 0-6 3 3 0 1 0 0 6M9 18c8 0 9-4 9-9m0 0a3 3 0 1 0 0-6 3 3 0 1 0 0 6",
    items: ["Git", "GitHub", "GitHub Pages", "Apache"],
    detail: "I track changes with Git and publish this site from the main branch on GitHub Pages.",
    link: ["Portfolio source", "https://github.com/princemish/portfolio"],
  },
  {
    title: "API testing & delivery",
    category: "Tools",
    icon: "M12 2l8 3v7q0 6-8 10-8-4-8-10V5zM8 12l3 3 5-6",
    goal: true,
    items: ["REST APIs", "Postman", "JUnit", "Docker", "GitHub Actions"],
    detail: "My next goal is to connect React to a Spring Boot API, test it with Postman and JUnit, then automate deployment.",
  },
];
/* Shared helpers render technology chips and section headings. */
const chips = (items) =>
  h(
    "div",
    { className: "chips" },
    items.map((item) => h("span", { key: item }, item)),
  );
const sectionHeading = (number, title, description) =>
  h(
    "div",
    { className: "section-head" },
    h(
      "div",
      null,
      h("div", { className: "eyebrow" }, number),
      h("h2", null, title),
    ),
    h("p", null, description),
  );
/* ProjectCard presents one project from the data above. */
function ProjectCard({ project }) {
  return h(
    "article",
    {
      className: "project",
      id: "project-" + project.id,
      onPointerMove(event) {
        if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const card = event.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--x", x * 100 + "%");
        card.style.setProperty("--y", y * 100 + "%");
        card.style.setProperty("--pitch", (0.5 - y) * 4 + "deg");
        card.style.setProperty("--turn", (x - 0.5) * 4 + "deg");
      },
    },
    h(
      "div",
      { className: "preview " + project.kind, "aria-hidden": true },
      h("span", { className: "preview-tag" }, project.label),
      h("span", { className: "preview-number" }, project.id),
      h(
        "div",
        { className: "preview-flow" },
        h("span", { className: "flow-label" }, "Project at a glance"),
        h(
          "div",
          { className: "flow-steps" },
          project.flow.map((step, i) =>
            h(
              "div",
              { className: "flow-step", key: step },
              h("small", null, "0" + (i + 1)),
              h("strong", null, step),
            ),
          ),
        ),
      ),
    ),
    h(
      "div",
      { className: "project-body" },
      h(
        "div",
        { className: "project-meta" },
        project.id + " / SELECTED PROJECT",
      ),
      h("h3", null, project.title),
      h("p", null, project.description),
      h(
        "div",
        { className: "project-highlights" },
        h("span", { className: "highlight-label" }, "Highlights"),
        h(
          "ul",
          null,
          project.highlights.map((highlight) =>
            h("li", { key: highlight }, highlight),
          ),
        ),
      ),
      chips(project.stack),
    ),
  );
}
/* Page sections follow in display order: navigation, hero, work, about, skills, contact, footer. */
/* Skills preview is available on hover and keyboard focus; the link still opens the full section. */
function SkillsMenu() {
  return h(
    "div",
    { className: "skills-menu" },
    h("a", { href: "#skills" }, "Skills"),
    h(
      "div",
      { className: "skills-preview", "aria-hidden": true },
      h("span", { className: "preview-kicker" }, "CORE TECHNOLOGIES"),
      h("p", null, "Java · Spring Boot · React · SQL · Git"),
      h("span", { className: "preview-kicker" }, "PROJECT EXPERIENCE"),
      h("p", null, "Tailwind CSS · PHP · MySQL · Python · Streamlit"),
      h("span", { className: "preview-kicker" }, "CURRENTLY LEARNING"),
      h("p", null, "JavaScript"),
      h("span", { className: "preview-kicker" }, "LEARNING GOALS"),
      h("p", null, "REST APIs · Postman · JUnit · Docker · GitHub Actions"),
      h("span", { className: "preview-link" }, "Explore skills →"),
    ),
  );
}
function Header() {
  const header = React.useRef(null);
  React.useEffect(() => {
    const bar = header.current;
    const links = [...bar.querySelectorAll("a[href]")];
    const sections = links.map(link => document.querySelector(link.hash));
    function position(link) {
      const rect = link.getBoundingClientRect();
      const left = rect.left - bar.getBoundingClientRect().left;
      bar.style.setProperty("--tab-left", left + "px");
      bar.style.setProperty("--tab-width", rect.width + "px");
    }
    function update() {
      const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atEnd ? links.length - 1 : sections.findLastIndex(section =>
        section && section.getBoundingClientRect().top <= innerHeight * 0.32);
      const active = links[Math.max(0, current)];
      links.forEach(link => {
        if (link === active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      position(active);
      bar.classList.toggle("scrolled", scrollY > 12);
    }
    update();
    document.fonts.ready.then(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return h(
    "header",
    { className: "wrap nav", ref: header },
    h(
      "a",
      { href: "#top", className: "logo", "aria-label": "Prince Mishra home" },
      "PM",
      h("span", null, "."),
    ),
    h(
      "nav",
      { className: "navlinks", "aria-label": "Main navigation" },
      h("a", { href: "#work" }, "Work"),
      h("a", { href: "#about" }, "About"),
      h(SkillsMenu),
    ),
    h(
      "a",
      { className: "nav-cta", href: "#contact" },
      "Contact",
      h("span", null, "↗"),
    ),
  );
}
function Hero() {
  return h(React.Fragment,null,
    h("section",{className:"wrap hero"},
      h("div",null,
        h("div",{className:"status"},"Open to full-time roles"),
        h("h1",null,"Prince ",h("em",null,"Mishra.")),
        h("p",{className:"lead"},"Full-stack developer · MCA graduate · Mumbai"),
        h("div",{className:"actions"},
          h("a",{className:"button",href:"#work"},"Explore my work ↘"),
          h("a",{className:"button secondary",href:"Prince%20resume.pdf",target:"_blank",rel:"noopener"},"View resume ↗")))),
    h("section",{className:"wrap highlights"},
      h("div",{className:"eyebrow"},"Selected projects"),
      h("div",{className:"grid gap-4 md:grid-cols-2"},
        projects.map((p,i)=>h("a",{key:p.id,className:"entry flex items-center gap-3",href:"#project-"+p.id},
          h("img",{src:"project"+i+".svg",alt:"",width:68,height:54}),
          h("div",null,h("strong",null,p.title),h("small",null,p.stack.slice(0,2).reverse().join(" · "))),
          h("span",{className:"ml-auto"},"↗"))))));
}
function Work() {
  const [filter, setFilter] = React.useState("all");
  React.useEffect(() => {
    const reveal = e => {
      const link = e.target.closest("a.entry");
      if (!link) return;
      setFilter("all");
      requestAnimationFrame(()=>document.getElementById(link.hash.slice(1))?.scrollIntoView());
    };
    document.addEventListener("click",reveal);
    return ()=>document.removeEventListener("click",reveal);
  }, []);
  const filters = [
    { id: "all", label: "All work" },
    { id: "01", label: "AI / ML" },
    { id: "02", label: "Management" },
  ];
  const visibleProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.id === filter);
  return h(
    "section",
    { id: "work", className: "wrap section" },
    sectionHeading(
      "01 / SELECTED WORK",
      "Ideas made real.",
      "A selection of projects that bring together problem-solving, data and practical web development.",
    ),
    h(
      "div",
      {
        className: "project-filters",
        role: "group",
        "aria-label": "Filter projects",
      },
      filters.map(({ id, label }) =>
        h(
          "button",
          {
            key: id,
            type: "button",
            className: filter === id ? "is-active" : "",
            "aria-pressed": filter === id,
            onClick: () => setFilter(id),
          },
          label,
        ),
      ),
    ),
    h(
      "div",
      { className: "projects" },
      visibleProjects.map((project) =>
        h(ProjectCard, { key: project.id, project }),
      ),
    ),
  );
}
function About() {
  return h(
    "section",
    { id: "about", className: "wrap section about" },
    h(
      "div",
      null,
      h("div", { className: "eyebrow" }, "02 / ABOUT ME"),
      h(
        "h2",
        null,
        "Hi, I’m ",
        h("span", { className: "accent" }, "Prince."),
      ),
      h(
        "p",
        { className: "about-copy" },
        "I completed my MCA at TIMSCDR in Mumbai in 2025. I like working on both sides of a web app. For my hostel project, that meant connecting a student’s room request to the dashboard where staff manage allocations.",
      ),
      h(
        "a",
        {
          className: "textlink",
          href: "Prince%20resume.pdf",
          target: "_blank",
          rel: "noopener",
        },
        "More in my resume ↗",
      ),
    ),
    h(
      "div",
      null,
      h(
        "div",
        { className: "detail" },
        h("small", null, "Education / 2025"),
        h("h3", null, "Master of Computer Applications"),
        h("p", null, "Mumbai University · TIMSCDR"),
      ),
      h(
        "div",
        { className: "detail" },
        h("small", null, "Certifications"),
        h("h3", null, "Learning in practice"),
        h(
          "p",
          null,
          "PostgreSQL training — Spoken Tutorial, IIT Bombay. Java (Basic) — HackerRank.",
        ),
      ),
      h(
        "div",
        { className: "detail" },
        h("small", null, "Beyond code"),
        h("h3", null, "Community & collaboration"),
        h("p", null, "Student event organizing and volunteering with DLLE."),
      ),
    ),
  );
}
function Skills() {
  const [active, setActive] = React.useState("All");
  const filters = ["All", "Frontend", "Backend & data", "Tools"];
  const visible = skillGroups.filter(group => active === "All" || group.category === active);
  return h("section", { id: "skills", className: "wrap section" },
    sectionHeading("03 / TOOLKIT", "Tech & tools.", "My full-stack focus is Java and Spring Boot on the backend, with JavaScript and React on the frontend."),
    h("div", { className: "project-filters", role: "group", "aria-label": "Filter technologies" },
      filters.map(label => h("button", {
        key: label,
        type: "button",
        className: active === label ? "is-active" : "",
        "aria-pressed": active === label,
        onClick: () => setActive(label),
      }, label)),
    ),
    h("div", { className: "tech-grid", "aria-live": "polite" },
      visible.map(group => h("article", { className: "tech-card", key: group.title },
        h("svg", {
          viewBox: "0 0 24 24", width: 28, height: 28, fill: "none",
          stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round",
          strokeLinejoin: "round", "aria-hidden": true,
        }, h("path", { d: group.icon })),
        group.goal && h("span", { className: "eyebrow" }, "Learning goals"),
        h("h3", null, group.title),
        chips(group.items),
        h("p", null, group.detail),
        group.link && h("a", {
          className: group.link[1].startsWith("#project-") ? "entry" : "textlink",
          href: group.link[1],
        }, group.link[0] + " ↗"),
      )),
    ),
  );
}
function Contact() {
  return h(
    "section",
    { id: "contact", className: "wrap contact" },
    h("div", null,
      h("h2", null, "Let's talk."),
      h("p", null, "I'm open to full-time software development roles."),
    ),
    h("nav", { className: "contact-links", "aria-label": "Professional contact" },
      h("a", { className: "button", href: "mailto:pm7264947259@gmail.com" }, "Email me ↗"),
      ...socialLinks.filter(profile => ["LinkedIn", "GitHub"].includes(profile.label)).map(profileLink),
      h("a", { className: "button", href: "Prince%20resume.pdf", target: "_blank", rel: "noopener" }, "Résumé ↗"),
    ),
  );
}
function profileLink({ label, href }) {
  return h("a", { key: label, href, target: "_blank", rel: "noopener noreferrer" }, label + " ↗");
}
function Footer() {
  return h("footer", { className: "wrap footer" },
    h("span", null, "© " + new Date().getFullYear() + " Prince Mishra"),
    h("nav", { className: "footer-links", "aria-label": "More links" },
      ...socialLinks.filter(profile => ["Instagram", "X"].includes(profile.label)).map(profileLink),
      profileLink({ label: "Buy me a coffee", href: "https://buymeacoffee.com/princemishra" }),
      h("a", { href: "#top" }, "Back to top ↑"),
    ),
  );
}
/* Social profiles for staying connected. */
const socialLinks = [
  {
    label: "LinkedIn",
    handle: "princemishra27",
    href: "https://www.linkedin.com/in/princemishra27/",
  },
  {
    label: "Instagram",
    handle: "@itz._prince.mishra",
    href: "https://www.instagram.com/itz._prince.mishra/",
  },
  {
    label: "X",
    handle: "@PrinceMishra27",
    href: "https://x.com/PrinceMishra27",
  },
  {
    label: "GitHub",
    handle: "@princemish",
    href: "https://github.com/princemish",
  },
];
/* A slim guide tracks reading progress without affecting navigation. */ function ReadingProgress() {
  const [progress, setProgress] = React.useState(0);
  React.useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return h(
    "div",
    { className: "reading-progress", "aria-hidden": true },
    h("span", { style: { transform: "scaleX(" + progress + ")" } }),
  );
}
function App() {
  return h(
    React.Fragment,
    null,
    h(ReadingProgress),
    h(Header),
    h(
      "main",
      { id: "top" },
      h(Hero),
      h(Work),
      h(About),
      h(Skills),
      h(BehindWebsite),
      h(Contact),
    ),
    h(Footer),
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.addEventListener("load",()=>import("./reveal.js"),{once:true});
}
