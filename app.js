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
const portfolio = {
  id: "03",
  title: "Developer Portfolio",
  description: "I built this site with React components and Tailwind utilities for the responsive project grid. The Doctor Doom portrait uses layered CSS transforms and canvas smoke.",
  stack: ["React", "Tailwind CSS", "Canvas", "GitHub Pages"],
  highlights: [
    "The animation pauses when the portrait leaves the viewport.",
    "Responsive AVIF images reduced the background download from 26.8 MB to 121 KB in a 1080p test.",
    "The full page transferred about 249 KB in a local cold-load test at 1440 × 900.",
  ],
};
const allProjects = [...projects, portfolio];
const resumeSkills = [
  "Java",
  "Spring Boot",
  "SQL",
  "HTML",
  "CSS",
  "Git",
  "Python",
  "PHP",
  "MySQL",
  "Apache",
  "phpMyAdmin",
  "Streamlit",
  "PostgreSQL",
];
const focusGroups = [
  {
    title: "Frontend",
    description: "Interfaces that work well across devices and for everyone.",
    items: [
      "Responsive HTML & CSS",
      "Accessibility",
      "JavaScript & DOM",
      "Async JS & fetch",
      "TypeScript",
      "Advanced React patterns",
      "Next.js & SSR",
    ],
  },
  {
    title: "Backend & data",
    description: "The services, storage and safeguards behind an application.",
    items: [
      "Node.js & Express",
      "REST APIs",
      "API validation & security",
      "Testing & debugging",
      "PostgreSQL & schema design",
      "Prisma & migrations",
      "MongoDB & Mongoose",
      "Authentication & authorization",
      "WebSockets",
    ],
  },
  {
    title: "Delivery & systems",
    description: "From local development to reliable deployment.",
    items: [
      "Git & GitHub workflows",
      "Linux & networking",
      "Docker & Compose",
      "GitHub Actions & CI/CD",
      "AWS & cloud deployment",
      "Caching & monitoring",
      "System design (LLD/HLD)",
    ],
  },
  {
    title: "AI applications",
    description:
      "Connecting language models to useful, responsible product experiences.",
    items: [
      "Generative AI",
      "LLM APIs & streaming",
      "Prompt design & evaluation",
      "RAG & retrieval",
      "Embeddings & vector databases",
      "Tool calling",
      "AI application safety",
    ],
  },
  {
    title: "Engineering foundations",
    description: "Patterns and problem-solving that support the whole stack.",
    items: [
      "OOP & design patterns",
      "Concurrency",
      "Data structures & algorithms",
    ],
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
    { className: "project", id:"project-"+project.id },
    project !== portfolio && h(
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
      project === portfolio && h("a", {
        className: "textlink source-link",
        href: "https://github.com/princemish/portfolio",
        target: "_blank",
        rel: "noopener noreferrer",
      }, "View source on GitHub ↗"),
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
      h("span", { className: "preview-kicker" }, "ON MY RESUME"),
      h("p", null, resumeSkills.join(" · ")),
      h("span", { className: "preview-kicker" }, "PROJECT EXPERIENCE"),
      h("p", null, "Python · PHP · React · Tailwind CSS"),
      h("span", { className: "preview-kicker" }, "AREAS TO EXPLORE"),
      h("p", null, "Node.js · LLM APIs · RAG"),
      h("span", { className: "preview-link" }, "Explore skills →"),
    ),
  );
}
function Header() {
  return h(
    "header",
    { className: "wrap nav" },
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
    { id: "03", label: "Frontend" },
  ];
  const visibleProjects =
    filter === "all"
      ? allProjects
      : allProjects.filter((project) => project.id === filter);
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
        "Curious by nature. ",
        h("span", { className: "accent" }, "Builder by choice."),
      ),
      h(
        "p",
        { className: "about-copy" },
        "I'm Prince, a software enthusiast who enjoys learning, solving problems and turning ideas into useful applications. I'm looking for a full-time software role where I can contribute and grow.",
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
        h("h3", null, "Master of Computer Application"),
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
  return h(
    "section",
    { id: "skills", className: "wrap section" },
    sectionHeading(
      "03 / TOOLKIT",
      "Skills in practice.",
      "Technologies I use in projects and topics I am exploring.",
    ),
    h(
      "div",
      { className: "skill-grid" },
      h(
        "div",
        { className: "skill-box" },
        h("div", { className: "eyebrow" }, "EXPERIENCE"),
        h("h3", null, "Tools and projects"),
        h("p", null, "Languages, databases and tools I've worked with."),
        chips(resumeSkills),
        ...allProjects.map(project =>
          h("div", { className: "focus-group", key: project.id },
            h("h4", null, h("a", {
              className: "entry",
              href: "#project-" + project.id,
            }, project.title + " ↗")),
            h("p", null, project.stack.join(" · ")),
          ),
        ),
      ),
      h(
        "div",
        { className: "skill-box" },
        h("div", { className: "eyebrow" }, "GROWTH"),
        h("h3", null, "Full-stack + AI focus areas"),
        h(
          "p",
          null,
          "Areas to explore and develop further across frontend, backend and AI applications.",
        ),
        focusGroups.map((group) =>
          h(
            "div",
            { className: "focus-group", key: group.title },
            h("h4", null, group.title),
            h("p", null, group.description),
            chips(group.items),
          ),
        ),
      ),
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
      h(Contact),
    ),
    h(Footer),
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.addEventListener("load",()=>import("./reveal.js"),{once:true});
}
