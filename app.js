// React.createElement keeps this page runnable without a JSX build step.
const h = React.createElement;
// Resume-backed project details and skills, followed by areas of ongoing focus.
const projects = [
  {
    id: "01",
    kind: "one",
    stack: ["Streamlit","Python"],
    notes: ["A Streamlit form collects the measurements for the selected condition.", "I trained support vector machines for diabetes and Parkinson’s and a logistic regression model for heart disease in Google Colab.", "The app displays the model’s classification for the submitted values. This is an academic prototype."],
    label: "Predictive analytics",
    flow: ["Health inputs", "Trained model", "Prediction"],
    title: "Multiple Disease Prediction",
    description:
      "Each condition needs different measurements. I built a single interface that adapts the form to the selected condition.",
  },
  {
    id: "02",
    kind: "two",
    stack: ["PHP","MySQL"],
    notes: ["Students register, check vacancies and request a room through PHP forms served by Apache.", "MySQL stores student and allocation records. I used phpMyAdmin to manage the tables.", "Staff review requests, assign rooms, record payments and follow up on complaints."],
    label: "Web application / Management",
    flow: ["Room requests", "Student records", "Admin dashboard"],
    title: "Hostel Management System",
    description:
      "I connected student requests and hostel administration so staff can track a room from enquiry to allocation.",
  },
];
function BehindWebsite() {
  return h("section", { id: "behind", className: "wrap" },
    h("details", null,
      h("summary", null, "How this site was built"),
      h("div", { className: "behind" },
        h("div", null,
          h("p", null, "GitHub Pages serves the HTML and CSS first. React adds the filters and keyboard commands. The GitHub chart requests fresh data only as it approaches the screen."),
          h("p", null, "The portrait layers moving fabric, reflected light and canvas smoke. It pauses once you scroll past it.")),
        h("div", { className: "art-size" },
          h("strong", null, "26.8 MB → 121 KB"),
          h("p", null, "The original 5K PNG and the responsive AVIF served at 1080p.")))));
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
function SkillChips({ items }) {
  const ref = React.useRef(null);
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setReady(true);
        observer.disconnect();
      }
    }, { rootMargin: "380px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return h("div", { ref }, chips(items, true, ready));
}
const chips = (items, linkWork = false, ready = true) =>
  h(
    "div",
    { className: "chips" },
    items.map(item => {
      const name = ({ HTML: "html5", CSS: "css3", "Spring Boot": "spring" })[item] || item.toLowerCase().replaceAll(" ", "");
      const project = linkWork && projects.find(p => p.stack.includes(item) ||
        (p.id === "01" ? ["SVM","Logistic regression"] : ["Apache","SQL"]).includes(item));
      const target = project ? "project-" + project.id :
        linkWork && ["JavaScript","HTML","CSS","React","GitHub Pages"].includes(item) ? "behind" : null;
      const content = h("span", { key: item },
        logos.has(name) && h("img", { src: ready ? "icons/" + name + ".png" : undefined, alt: "", width: 22, height: 22, loading: "lazy", decoding: "async" }), item);
      return target ? h("a", { key:item, href:"#"+target, "aria-label":item+" — "+(project?.title || "How this site was built"),
        onClick:e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return;
          if (target === "behind") { e.preventDefault(); navigateTo(target); }
          else if (location.hash === "#"+target) window.dispatchEvent(new Event("hashchange"));
        } }, content) : content;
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
  const [stepIndex, choose] = React.useState(0);
  return h(
    "article",
    {
      className: "project",
      id: "project-" + project.id, tabIndex: -1,
      onPointerMove(event) {
        if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const card = event.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--pitch", (0.5 - y) * 4 + "deg");
        card.style.setProperty("--turn", (x - 0.5) * 4 + "deg");
      },
    },
    h(
      "div",
      { className: "preview " + project.kind },
      h("span", { className: "preview-tag" }, project.label),
      h("span", { className: "preview-number" }, project.id),
      h(
        "div",
        { className: "preview-flow" },
        h("span", { className: "flow-label" }, "Explore the workflow"),
        h(
          "div",
          { className: "flow-steps", role: "group", "aria-label": project.title },
          project.flow.map((step, i) =>
            h(
              "button",
              { className: "flow-step", key: step, onClick: () => choose(i), "aria-pressed": stepIndex === i },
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
        chips(project.stack),
      ),
      h("h3", null, project.title),
      h("p", null, project.description),
      h("div", { className: "step-note", "aria-live": "polite" },
        h("small", null, "Step 0" + (stepIndex + 1)), h("p", null, project.notes[stepIndex])),
      h("a", { className: "textlink source-link", target: "_blank", rel: "noopener",
        href: "https://github.com/princemish/portfolio/blob/main/docs/" +
          (project.id === "01" ? "prediction.md" : "hostel.md") },
        project.id === "01" ? "Model selection notes ↗" : "Room allocation notes ↗"),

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
    h("button", { className:"quick", onClick:showCommands, "aria-label":"Quick navigation", "aria-keyshortcuts":"Control+k Meta+k" }, "Ctrl K"),
    h("a", { className: "nav-cta", href: "#contact" },
      "Contact",
      h("span", null, "↗"),
    ),
  );
}
function resetMagnet(e) {
  for (const button of e.currentTarget.children) button.style.removeProperty("translate");
}
function magnet(e) {
  if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (const button of e.currentTarget.children) {
    if (button !== e.target) { button.style.removeProperty("translate"); continue; }
    button.style.translate = ((e.nativeEvent.offsetX - button.offsetWidth/2)*.045) + "px " +
      ((e.nativeEvent.offsetY - button.offsetHeight/2)*.10) + "px";
  }
}
function Hero() {
  return h(React.Fragment,null,
    h("section",{className:"wrap hero"},
      h("div",null,
        h("div",{className:"status"},"Open to full-time roles"),
        h("h1",null,"Prince ",h("em",null,"Mishra.")),
        h("p",{className:"lead"},h("strong",null,"Full-Stack Developer"),"I build web apps with Java, JavaScript and SQL, from responsive interfaces to backend services."),
        h("div",{className:"actions",onPointerMove:magnet,onPointerLeave:resetMagnet},
          h("a",{className:"button",href:"#work"},"Explore my work ↘"),
          h("a",{className:"button secondary",onClick:openResume,href:"Prince%20resume.pdf?v=emerald",target:"_blank",rel:"noopener"},"View resume ↗")))),
  );
}
function Work() {
  const [filter, setFilter] = React.useState("all");
  React.useEffect(() => {
    function followSkill() {
      const project = projects.find(p => location.hash === "#project-" + p.id);
      if (!project) return;
      setFilter("all");
      requestAnimationFrame(() => {
        const card = document.getElementById("project-" + project.id);
        card?.focus({preventScroll:true});
        card?.scrollIntoView();
      });
    }
    followSkill();
    window.addEventListener("hashchange", followSkill);
    return () => window.removeEventListener("hashchange", followSkill);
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
  dialog.querySelector("img").src = "resume-preview.png?v=emerald";
  dialog.showModal();
  dialog.scrollTop = 0;
}

function Resume() {
  return h("dialog", { id: "resume", "aria-label": "Prince Mishra résumé" },
    h("form", { method: "dialog" },
      h("a", { href: "Prince%20resume.pdf?v=emerald", download: true }, "Download PDF ↓"),
      h("button", null, "Close ×")),
    h("img", { alt: "Prince Mishra’s résumé. Download the PDF for selectable text." }));
}

const email = "pm7264947259@gmail.com";
const destinations = { projects: "work", about: "about", skills: "skills", github: "activity", contact: "contact", "site notes": "behind" };
function navigateTo(id) {
  const section = document.getElementById(id);
  if (id === "behind") section.querySelector("details").open = true;
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
  location.hash = id;
}
function showCommands() {
  document.getElementById("commands").showModal();
}
function Commands() {
  const [query, search] = React.useState("");
  const [index, select] = React.useState(0);
  const matches = [...Object.keys(destinations), "resume"].filter(name => name.includes(query.trim().toLowerCase()));
  function run(name) {
    if (!name) return;
    document.getElementById("commands").close();
    if (name === "resume") openResume();
    else navigateTo(destinations[name]);
  }
  React.useEffect(() => {
    function shortcut(e) {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "k" || e.altKey || e.shiftKey) return;
      if (document.querySelector("dialog[open]")) return;
      e.preventDefault();
      showCommands();
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  return h("dialog", { id: "commands", "aria-label": "Quick navigation",
    onClose: () => { search(""); select(0); },
    onKeyDown: e => {
      if (matches.length && ["ArrowDown","ArrowUp"].includes(e.key)) {
        e.preventDefault();
        const next = (index + (e.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length;
        select(next);
        document.getElementById("choice-" + next).scrollIntoView({ block: "nearest" });
      }
    } },
    h("form", { onSubmit: e => { e.preventDefault(); run(matches[index]); } },
      h("input", { type: "search", value: query, placeholder: "Jump to…", "aria-label": "Find a section",
        role: "combobox", "aria-expanded": true, "aria-controls": "choices", "aria-autocomplete": "list",
        "aria-activedescendant": matches.length ? "choice-" + index : undefined,
        onChange: e => { search(e.target.value); select(0); } }),
      h("button", { type: "button", onClick: e => e.target.closest("dialog").close() }, "Close ×")),
    h("div", { role: "listbox", id: "choices", "aria-label": "Destinations" },
      matches.map((name,i) => h("div", { role: "option", id: "choice-" + i, key: name,
        "aria-selected": index === i, onClick: () => run(name) }, name === "github" ? "GitHub" : name))),
    !matches.length && h("p", { role: "status" }, "No matching section"));
}

function CopyEmail() {
  const [result, setResult] = React.useState("");
  React.useEffect(() => {
    if (result !== "Copied ✓") return;
    const timer = setTimeout(() => setResult(""), 2400);
    return () => clearTimeout(timer);
  }, [result]);
  return h(React.Fragment, null,
    h("button", { className: "copy-email", "aria-live": "polite", onClick: async () => {
      try { await navigator.clipboard.writeText(email); setResult("Copied ✓"); }
      catch { setResult(email); }
    } }, result === email ? "Select below" : result || "Copy email"),
    result === email && h("input", { className: "manual-email", readOnly: true, value: email,
      "aria-label": "Email address", autoFocus: true, onFocus: e => e.target.select() }));
}

function Journey() {
  const entries = [
    ["Education · 2025", "Master of Computer Applications", "University of Mumbai · TIMSCDR"],
    ["HackerRank · 16 Feb 2025", "Java (Basic)", "View certificate ↗", "https://www.hackerrank.com/certificates/ac0d6b795a3b"],
    ["IIT Bombay · Spoken Tutorial", "PostgreSQL RDBMS", "Request certificate ↗", "mailto:pm7264947259@gmail.com?subject=PostgreSQL%20certificate%20request"],
    ["Community", "DLLE volunteer", "I helped organize events that brought students and alumni together."]
  ];
  return h("div", { className: "journey" }, entries.map(([label,title,body,url]) =>
    h("details", { key: title },
      h("summary", null,
        url && h("img", { src: url.startsWith("https") ? "icons/hr.png" : "icons/iit.png", width: 38, height: 38, alt: "", loading: "lazy" }),
        h("small", null, label), h("strong", null, title)),
      url?.startsWith("https") && h("img", { className: "cert", loading: "lazy", src: "java-certificate.webp", alt: "Prince Mishra’s Java (Basic) certificate from HackerRank" }),
      url ? h("a", { href: url, target: "_blank", rel: "noopener" }, body) : h("p", null, body))));
}

// Load public data near the section and retain the last successful response.
const fallbackActivity = {
  date: "2027-01-01", counts: [0,2,0,0,0,0,0,0,0,7,0,0,3,7],
  repos: ["portfolio"], publicCount: 3, stars: 0, forks: 0
};
async function publicJSON(url) {
  const response = await fetch(url, { referrerPolicy: "no-referrer", signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw Error("Activity unavailable");
  return response.json();
}
async function getActivity() {
  const [calendar, repos] = await Promise.all([
    publicJSON("https://github-contributions-api.jogruber.de/v4/princemish?y=last"),
    publicJSON("https://api.github.com/users/princemish/repos?sort=updated&per_page=100")
  ]);
  const days = calendar.contributions.slice(-14);
  if (days.length !== 14 || !days.every(d => Number.isSafeInteger(d.count) && d.count >= 0) ||
      !Number.isFinite(Date.parse(days[13].date)) || days[13].date < fallbackActivity.date ||
      !Array.isArray(repos) || !repos.length) throw Error("Incomplete data");
  return {
    date: days[13].date, counts: days.map(d => d.count),
    repos: repos.filter(r => r.size > 0 && r.name !== "princemish").map(r => r.name), publicCount: repos.length,
    stars: repos.reduce((n,r) => n + r.stargazers_count, 0),
    forks: repos.reduce((n,r) => n + r.forks_count, 0),
    saved: Date.now()
  };
}
function Activity() {
  const [data, setData] = React.useState(fallbackActivity);
  const [selected, select] = React.useState(null);
  const ref = React.useRef(null);
  React.useEffect(() => {
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const key = "princemish-activity-v2";
      try {
        const cached = JSON.parse(localStorage.getItem(key));
        if (cached?.counts?.length === 14 && Array.isArray(cached.repos) && cached.date >= fallbackActivity.date) {
          setData(cached);
          if (Date.now() - cached.saved < 3600000) return;
        }
      } catch {}
      try {
        const fresh = await getActivity();
        setData(fresh);
        localStorage.setItem(key, JSON.stringify(fresh));
      } catch { /* Keep the dated snapshot when offline or rate limited. */ }
    }, { rootMargin: "350px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const date = i => new Date(Date.parse(data.date) - (13-i)*86400000)
    .toLocaleDateString("en-GB", { day:"numeric", month:"short", year:"numeric", timeZone:"UTC" });
  const label = i => date(i) + " · " + data.counts[i] + (data.counts[i] === 1 ? " contribution" : " contributions");
  const total = data.counts.reduce((a,b) => a+b, 0);
  return h("section", { ref, className: "wrap section activity", id: "activity" },
    h("div", null, h("h2", null, "GitHub activity"),
      h("a", { href: "https://github.com/princemish", target: "_blank", rel: "noopener" }, "@princemish ↗"),
      h("p", null, [data.publicCount + " public repos", data.stars && data.stars + " stars", data.forks && data.forks + " forks"].filter(Boolean).join(" · ")),
      h("small", null, "Updated " + date(13))),
    h("div", null,
      h("output", null, selected === null ? total + " contributions in 14 days" : label(selected)),
      h("div", { className: "bars", onMouseLeave: () => select(null), onBlur: () => select(null) },
        data.counts.map((count,i) => h("button", { key: i, "aria-label": label(i),
          onClick: () => select(i), onFocus: () => select(i), onMouseEnter: () => select(i),
          style: { "--height": (4 + 56 * count / Math.max(1,...data.counts)) + "px" } }))),
      h("nav", { "aria-label": "Public repositories" }, data.repos.slice(0,3).map(name =>
        h("a", { key: name, href: "https://github.com/princemish/" + encodeURIComponent(name), target: "_blank", rel: "noopener" }, name + " ↗")))));
}

function About() {
  const workflow = [
    ["Understand & plan", "Identify the user’s problem and break it into smaller requirements."],
    ["Design the flow", "Plan the screens, data model and application logic together."],
    ["Build the features", "Connect the user interface, backend logic and database in manageable steps."],
    ["Test & improve", "Check expected results, handle edge cases and refine the implementation."]
  ];
  return h("section", { id: "about", className: "wrap section about" },
    h("div", null,
      h("div", { className: "eyebrow" }, "02 / ABOUT ME"),
      h("h2", null, "How I ", h("span", { className: "accent" }, "work.")),
      h("p", { className: "about-copy" }, "I start with the problem a user needs solved. In my Hostel Management System, room availability shaped the student forms, database records and allocation workflow."),
      h("div", { className: "console-box", style: { font: "inherit" } },
        h("ul", { role: "list", style: { listStyle: "none", margin: 0, padding: 0 } },
          workflow.map(([title, description], index) =>
            h("li", { key: title, style: {
              padding: index === 0 ? "0 0 13px" : "13px 0",
              borderTop: index ? "1px solid var(--line)" : "none"
            } },
              h("strong", { className: "accent", style: { display: "block", fontSize: "0.96rem", marginBottom: "4px" } }, title),
              h("p", { style: { margin: 0, color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.55 } }, description)))),
        h("a", { className: "textlink", href: "#project-02", style: { display: "inline-block", marginTop: "8px", color: "var(--lime)", fontSize: "0.9rem", textDecoration: "underline", textUnderlineOffset: "4px" } },
          "Explore the hostel project ↑"))),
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
        h(SkillChips, { items:group.items }),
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
      h("p", null, "Based in Mumbai, India"),

    ),
    h("nav", { className: "contact-links", "aria-label": "Professional contact" },
      h("a", { className: "button", href: "mailto:" + email }, "Email me ↗"),
      h(CopyEmail),
      profileLink({ label: "LinkedIn", href: "https://www.linkedin.com/in/princemishra27/" }),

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
      h("a", { href: "#top" }, "Back to top ↑"),
    ),
  );
}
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
function CursorLight() {
  const light = React.useRef(null);
  React.useEffect(() => {
    const media = matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
    const el = light.current;
    const hide = () => { el.hidden = true; };
    function track(e) {
      if (!media.matches || e.pointerType !== "mouse" || !e.target.closest("#work,#skills,#about,#activity,#behind")) return hide();
      el.hidden = false;
      el.style.transform = "translate3d(" + (e.clientX-135) + "px," + (e.clientY-135) + "px,0)";
    }
    document.addEventListener("pointermove", track, {passive:true});
    document.addEventListener("pointerleave", hide);
    window.addEventListener("scroll",hide,{passive:true});
    return () => {
      document.removeEventListener("pointermove",track);
      document.removeEventListener("pointerleave",hide);
      window.removeEventListener("scroll",hide);
    };
  }, []);
  return h("div", {ref:light, hidden:true, "aria-hidden":true, className:"cursor-light"});
}
function App() {
  return h(
    React.Fragment,
    null,
    h("a", { className:"skip", href:"#work" }, "Skip to projects"),
    h(CursorLight),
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
    h(Commands),
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.addEventListener("load",()=>import("./reveal.js"),{once:true});
}
