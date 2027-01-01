// React.createElement keeps this page runnable without a JSX build step.
const h = React.createElement;
// Resume-backed project details and skills, followed by areas of ongoing focus.
const projects = [
  {
    id: "01",
    kind: "one",
    stack: "Streamlit · Python",
    implementation: "I trained the models in Google Colab. The form routes diabetes and Parkinson’s inputs to support vector machines and heart disease inputs to logistic regression.",
    label: "Predictive analytics",
    flow: ["Health inputs", "Trained model", "Prediction"],
    shortcut: "Health analytics",
    title: "Multiple Disease Prediction",
    description:
      "The app takes health measurements and runs a classification model for diabetes, heart disease or Parkinson’s disease.",
  },
  {
    id: "02",
    kind: "two",
    stack: "PHP · MySQL",
    implementation: "Apache serves the PHP forms. Registration creates a student record in MySQL that staff use to track room assignments and payments. I managed the tables with phpMyAdmin.",
    label: "Web application / Management",
    flow: ["Room requests", "Student records", "Admin dashboard"],
    shortcut: "Campus housing",
    title: "Hostel Management System",
    description:
      "Students check room availability and submit requests. Hostel staff manage allocations, record payments and follow up on complaints.",
  },
];
function BehindWebsite() {
  return h("section", { id: "behind", className: "wrap behind section" },
    h("div", null,
      h("h2", null, "Behind This Website"),
      h("p", null, "The portrait combines moving fabric layers, reflected light and smoke drawn on a canvas. It pauses when you scroll past it."),

    ),
    h("div", { className: "art-size" },
      h("strong", null, "26.8 MB → 121 KB"),
      h("p", null, "Background download at 1080p after switching from a 5K PNG to responsive AVIF images."),

    ),
  );
}
const skillGroups = [
  {
    title: "Backend",
    category: "Backend & data",
    icon: "M3 4h18v6H3zM3 14h18v6H3zM6 7h1m-1 10h1",
    items: ["Java", "Spring Boot", "PHP"],
  },
  {
    title: "Frontend",
    category: "Frontend",
    icon: "M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18",
    items: ["JavaScript", "HTML", "CSS", "React", "Tailwind CSS"],
  },
  {
    title: "Relational databases",
    category: "Backend & data",
    icon: "M3 6a9 3.5 0 1 0 18 0 9 3.5 0 1 0-18 0M3 6v12a9 3.5 0 0 0 18 0V6M3 12a9 3.5 0 0 0 18 0",
    items: ["SQL", "MySQL", "PostgreSQL"],
  },
  {
    title: "Data & ML",
    category: "Backend & data",
    icon: "M3 20V4m0 16h18M6 15l5-6 4 3 6-8M17 4h4v4",
    items: ["Python", "Streamlit", "SVM", "Logistic regression"],
  },
  {
    title: "Version control & hosting",
    category: "Tools",
    icon: "M6 8v8m0-8a3 3 0 1 0 0-6 3 3 0 1 0 0 6m0 14a3 3 0 1 0 0-6 3 3 0 1 0 0 6M9 18c8 0 9-4 9-9m0 0a3 3 0 1 0 0-6 3 3 0 1 0 0 6",
    items: ["Git", "GitHub", "GitHub Pages", "Apache"],
  },
  {
    title: "API testing & delivery",
    category: "Tools",
    icon: "M12 2l8 3v7q0 6-8 10-8-4-8-10V5zM8 12l3 3 5-6",
    items: ["REST APIs", "Postman", "JUnit", "Docker", "GitHub Actions"],
  },
];
/* Shared helpers render technology chips and section headings. */
const logos = new Set("apache css3 docker git github githubactions html5 java javascript junit mysql php postgresql postman python react spring streamlit tailwindcss".split(" "));
const chips = (items) =>
  h(
    "div",
    { className: "chips" },
    items.map(item => {
      const name = ({ HTML: "html5", CSS: "css3", "Spring Boot": "spring" })[item] || item.toLowerCase().replaceAll(" ", "");
      return h("span", { key: item },
        logos.has(name) && h("img", { src: "icons/" + name + ".png", alt: "", width: 22, height: 22, loading: "lazy", decoding: "async" }), item);
    }),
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
    description && h("p", null, description),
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
        project.stack,
      ),
      h("h3", null, project.title),
      h("p", null, project.description),
      h("details", null, h("summary", null, "How it works"), h("p", null, project.implementation)),

    ),
  );
}
/* Page sections follow in display order: navigation, hero, work, about, skills, contact, footer. */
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
      h("div", null, h("a", { href: "#skills" }, "Skills")),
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
          h("a",{className:"button secondary",onClick:openResume,href:"Prince%20resume.pdf",target:"_blank",rel:"noopener"},"View resume ↗")))),
    h("section",{className:"wrap highlights"},
      h("div",{className:"eyebrow"},"Project shortcuts"),
      h("div",{className:"grid gap-4 md:grid-cols-2"},
        projects.map((p,i)=>h("a",{key:p.id,className:"entry flex items-center gap-3",href:"#project-"+p.id},
          h("img",{src:"project"+i+".svg",alt:"",width:68,height:54}),
          h("strong",null,p.shortcut),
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
      "Projects.",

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
function openResume(event) {
  const dialog = document.getElementById("resume");
  if (!dialog.showModal) return;
  event?.preventDefault();
  dialog.querySelector("img").src = "resume-preview.png";
  dialog.showModal();
  dialog.scrollTop = 0;
}

function Resume() {
  return h("dialog", { id: "resume", "aria-label": "Prince Mishra résumé" },
    h("form", { method: "dialog" },
      h("a", { href: "Prince%20resume.pdf", download: true }, "Download PDF ↓"),
      h("button", null, "Close ×")),
    h("img", { alt: "Prince Mishra’s résumé. Download the PDF for selectable text." }));
}

function Terminal() {
  const [output, setOutput] = React.useState("Type help for commands");
  const targets = { projects: "work", skills: "skills", contact: "contact", github: "activity" };
  function run(event) {
    event.preventDefault();
    const input = event.currentTarget.elements.command;
    const cmd = input.value.trim().toLowerCase();
    input.value = "";
    if (Object.hasOwn(targets, cmd)) {
      location.hash = targets[cmd];
      setOutput("→ " + cmd);
    } else if (cmd === "resume") openResume();
    else if (cmd === "whoami") setOutput("Prince Mishra · Full-stack developer");
    else if (cmd === "clear") setOutput("");
    else setOutput("whoami · projects · skills · github · resume · contact · clear");
  }
  return h("div", { className: "console-box" },
    h("code", null, ["const available = rooms", "  .filter(room => room.beds > 0)", "  .map(room => room.id);"].map((line,i) =>
      h("span", { key: line, style: { "--step": i } }, line))),
    h("form", { onSubmit: run }, "$",
      h("input", { name: "command", "aria-label": "Terminal command", placeholder: "help", autoComplete: "off", spellCheck: false }),
      h("button", null, "Run ↵")),
    h("output", { "aria-live": "polite" }, output));
}

function Journey() {
  const entries = [
    ["Education · 2025", "Master of Computer Applications", "University of Mumbai · TIMSCDR"],
    ["HackerRank · 18 Mar 2025", "Java (Basic)", "View certificate ↗", "https://www.hackerrank.com/certificates/ac0d6b795a3b"],
    ["IIT Bombay · Spoken Tutorial", "PostgreSQL RDBMS", "Request certificate ↗", "mailto:pm7264947259@gmail.com?subject=PostgreSQL%20certificate%20request"],
    ["Community", "DLLE volunteer", "I helped organize events that brought students and alumni together."]
  ];
  return h("div", { className: "journey" }, entries.map(([label,title,body,url]) =>
    h("details", { key: title },
      h("summary", null, h("small", null, label), h("strong", null, title)),
      url ? h("a", { href: url, target: "_blank", rel: "noopener" }, body) : h("p", null, body))));
}

function Activity() {
  // Daily contributions from github.com/users/princemish/contributions, starting Dec 19.
  const days = [0,2,0,0,0,0,0,0,0,7,0,0,3,6];
  const [caption, setCaption] = React.useState("18 contributions · 19 Dec 2026 – 1 Jan 2027");
  return h("section", { className: "wrap section activity", id: "activity" },
    h("div", null, h("h2", null, "GitHub activity"),
      h("a", { href: "https://github.com/princemish", target: "_blank", rel: "noopener" }, "@princemish ↗")),
    h("div", null,
      h("output", null, caption),
      h("div", { className: "bars" }, days.map((count,i) => {
        const label = (i === 13 ? "1 Jan 2027" : (19+i) + " Dec 2026") + " · " + count + " contributions";
        return h("button", { key: i, "aria-label": label, onClick: () => setCaption(label),
          onFocus: () => setCaption(label), onMouseEnter: () => setCaption(label),
          style: { "--height": (4 + count * 8) + "px" } });
      })),
      h("nav", { "aria-label": "Public repositories" }, ["calculate","portfolio"].map(name =>
        h("a", { key: name, href: "https://github.com/princemish/" + name, target: "_blank", rel: "noopener" }, name + " ↗")))));
}

function About() {
  return h("section", { id: "about", className: "wrap section about" },
    h("div", null,
      h("div", { className: "eyebrow" }, "02 / ABOUT ME"),
      h("h2", null, "How I ", h("span", { className: "accent" }, "work.")),
      h("p", { className: "about-copy" }, "I trace a feature from the first click to the database. For a room request, that means thinking about what a student sees and what staff need to make an allocation."),
      h(Terminal)),
    h(Journey));
}

function Skills() {
  const [active, setActive] = React.useState("All");
  const filters = ["All", "Frontend", "Backend & data", "Tools"];
  const visible = skillGroups.filter(group => active === "All" || group.category === active);
  return h("section", { id: "skills", className: "wrap section" },
    sectionHeading("03 / TOOLKIT", "Tech & tools."),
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
        h("h3", null, group.title),
        chips(group.items),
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

    ),
    h("nav", { className: "contact-links", "aria-label": "Professional contact" },
      h("a", { className: "button", href: "mailto:pm7264947259@gmail.com" }, "Email me ↗"),
      ...socialLinks.filter(profile => profile.label === "LinkedIn").map(profileLink),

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
      h(Activity),
      h(BehindWebsite),
      h(Contact),
    ),
    h(Footer),
    h(Resume),
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.addEventListener("load",()=>import("./reveal.js"),{once:true});
}
