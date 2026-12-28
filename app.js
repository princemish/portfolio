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
      "React, hooks & routing",
      "Next.js & SSR",
      "Tailwind CSS",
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
    { className: "project" },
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
      h("span", { className: "preview-kicker" }, "ON MY RESUME"),
      h("p", null, resumeSkills.join(" · ")),
      h("span", { className: "preview-kicker" }, "PROJECT EXPERIENCE"),
      h("p", null, "AI / Machine learning · Python"),
      h("span", { className: "preview-kicker" }, "AREAS TO EXPLORE"),
      h("p", null, "React · Node.js · LLM APIs · RAG"),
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
      "Let's talk",
      h("span", null, "↗"),
    ),
  );
}
/* A pointer-following glow is decorative; reduced-motion users keep the static version. */
function moveHeroGlow(event) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const visual = event.currentTarget;
  const bounds = visual.getBoundingClientRect();
  visual.style.setProperty(
    "--glow-x",
    `${((event.clientX - bounds.left) / bounds.width) * 100}%`,
  );
  visual.style.setProperty(
    "--glow-y",
    `${((event.clientY - bounds.top) / bounds.height) * 100}%`,
  );
}
function resetHeroGlow(event) {
  event.currentTarget.style.removeProperty("--glow-x");
  event.currentTarget.style.removeProperty("--glow-y");
}
// Pick once per page load, independently for each visitor. Hash links keep the current song.
const soundtrack = [
  { id: "O1RAUOLTzBc", title: "Vailiyaan de Sardaar", artist: "Jasmine Sandlas" },
  {
    id: "BPZkZpGMpXA",
    title: "Tu Mil Jaaye",
    artist: "KING · Ed Sheeran",
    intro: 10, introEnd: 30, rap: 144, end: 163,
  },
];
function pickTrack() {
  const key = "prince.portfolio.nextTrack";
  try {
    const index = localStorage.getItem(key) === "1" ? 1 : 0;
    localStorage.setItem(key, String(1 - index));
    return soundtrack[index];
  } catch {
    return soundtrack[0];
  }
}
const track = pickTrack();

function Soundtrack() {
  const frame = React.useRef(null);
  const player = React.useRef(null);
  const [playing, setPlaying] = React.useState(false);
  const [ready, setReady] = React.useState(false);
  const [slow, setSlow] = React.useState(false);
  const [failed, setFailed] = React.useState(location.protocol === "file:");
  const [closed, setClosed] = React.useState(false);
  const params = new URLSearchParams({
    enablejsapi: 1, playsinline: 1, rel: 0, origin: location.origin,
  });
  if (track.rap) {
    params.set("start", track.intro);
    params.set("end", track.end);
  }

  React.useEffect(() => {
    if (closed || failed) return;
    const video = frame.current;
    const slowTimer = setTimeout(() => setSlow(true), 12000);
    let active = true, visible = false, waiting = true, requested = false;
    let timer, skipping = false;
    const maybeStart = () => {
      if (visible && !document.hidden && player.current && waiting && !requested) {
        requested = true;
        player.current.playVideo();
      }
    };
    const gesture = (event) => {
      if (event.target.closest("button, a, input, textarea, select, [contenteditable]")) return;
      if (event.type === "keydown" && (event.repeat || !["Enter", " "].includes(event.key))) return;
      if (waiting) {
        requested = false;
        maybeStart();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio > 0.5;
      maybeStart();
    }, { threshold: [0, 0.51, 1] });
    observer.observe(video);
    document.addEventListener("visibilitychange", maybeStart);
    document.addEventListener("click", gesture);
    document.addEventListener("keydown", gesture);

    // Use the same player for both excerpts, so only one video can play.
    const connect = () => {
      if (!active) return;
      new window.YT.Player(video, {
        events: {
          onReady({ target }) {
            if (!active) return;
            clearTimeout(slowTimer);
            setSlow(false);
            player.current = target;
            target.setVolume(30);
            setReady(true);
            maybeStart();
          },
          onStateChange({ data, target }) {
            if (!active) return;
            clearInterval(timer);
            if (data === 1 || data === 2 || data === 0) {
              waiting = false;
              setPlaying(data === 1);
            }
            if (data === 1 && track.rap) {
              timer = setInterval(() => {
                const time = target.getCurrentTime();
                if (time < track.introEnd || time >= track.rap - 2) skipping = false;
                if (!skipping && time >= track.introEnd && time < track.rap - 2) {
                  skipping = true;
                  target.seekTo(track.rap, true);
                } else if (time >= track.end) {
                  clearInterval(timer);
                  target.pauseVideo();
                }
              }, 180);
            }
          },
          onError({ data }) {
            if (!active) return;
            console.warn("YouTube playback unavailable", data);
            setFailed(true);
          },
        },
      });
    };
    if (window.YT?.Player) connect();
    else {
      window.onYouTubeIframeAPIReady = connect;
      if (!document.getElementById("music-api")) {
        const script = document.createElement("script");
        script.id = "music-api";
        script.src = "https://www.youtube.com/iframe_api";
        document.head.append(script);
      }
    }
    return () => {
      active = false;
      clearTimeout(slowTimer);
      clearInterval(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", maybeStart);
      document.removeEventListener("click", gesture);
      document.removeEventListener("keydown", gesture);
      if (window.onYouTubeIframeAPIReady === connect) delete window.onYouTubeIframeAPIReady;
      player.current = null;
    };
  }, [closed, failed]);
  const toggle = () => {
    const current = player.current;
    if (!current) return;
    if (playing) current.pauseVideo();
    else {
      if (current.getPlayerState() === 0 || (track.end && current.getCurrentTime() >= track.end - 0.2)) {
        current.seekTo(track.intro || 0, true);
      }
      current.playVideo();
    }
  };
  return h(
    "aside", { className: "soundtrack", "aria-label": "Portfolio music" },
    h("div", { className: "track-info" },
      h("div", { className: "track-copy" },
        h("span", null, track.artist),
        h("strong", null, track.title),
      ),
      !closed && ready && !failed && h("button", {
        className: "track-toggle", type: "button", onClick: toggle,
        "aria-label": (playing ? "Pause " : "Play ") + track.title,
      }, playing ? "Pause" : "Play"),
      h("button", {
        className: "track-close", type: "button",
        "aria-label": closed ? "Open music player" : "Close music player",
        onClick: () => { setReady(false); setSlow(false); setPlaying(false); setClosed(!closed); },
      }, closed ? "♫" : "×"),
    ),
    !closed && (failed || slow) && h("a", { className: "track-link", href: "https://www.youtube.com/watch?v=" + track.id +
          (track.rap ? "&t=" + track.rap : ""), target: "_blank", rel: "noopener" }, "Open on YouTube ↗"),
    !closed && !failed && h("iframe", {
          ref: frame, title: track.title + " — " + track.artist,
          src: "https://www.youtube.com/embed/" + track.id + "?" + params,
          allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
          referrerPolicy: "strict-origin-when-cross-origin",
        }),
  );
}
function Hero() {
  return h(
    "section",
    { className: "wrap hero" },
    h(
      "div",
      null,
      h("div", { className: "status" }, "Open to full-time opportunities"),
      h(
        "h1",
        null,
        "Building ideas into ",
        h("em", null, "digital experiences."),
      ),
      h(Soundtrack),
      h(
        "p",
        { className: "lead" },
        "Hi, I'm Prince Mishra — an MCA graduate and aspiring full-stack developer, bringing curiosity and a practical mindset to software built for people.",
      ),
      h(
        "div",
        { className: "actions" },
        h("a", { className: "button", href: "#work" }, "Explore my work", " ↘"),
        h(
          "a",
          {
            className: "button secondary",
            href: "Prince%20resume.pdf",
            target: "_blank",
            rel: "noopener",
          },
          "View resume",
          " ↗",
        ),
      ),
      h(
        "div",
        { className: "hero-foot" },
        "Based in Mumbai, India  •  Full-stack focus",
      ),
    ),
    h(
      "div",
      {
        className: "visual",
        "aria-hidden": true,
        onPointerMove: moveHeroGlow,
        onPointerLeave: resetHeroGlow,
      },
      h("div", { className: "visual-label one" }, "✳  CODE WITH PURPOSE"),
      h(
        "div",
        { className: "orbit" },
        h("div", { className: "monogram" }, "PM"),
      ),
      h("div", { className: "visual-label two" }, "IDEAS → INTERFACES"),
    ),
  );
}
function Work() {
  const [filter, setFilter] = React.useState("all");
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
      "Always learning.",
      "A foundation from my resume, alongside areas of focus for the wider full-stack journey.",
    ),
    h(
      "div",
      { className: "skill-grid" },
      h(
        "div",
        { className: "skill-box" },
        h("div", { className: "eyebrow" }, "FOUNDATION"),
        h("h3", null, "Skills on my resume"),
        h("p", null, "Languages, databases and tools I've worked with."),
        chips(resumeSkills),
        h(
          "p",
          { className: "skill-note" },
          "AI / machine learning: explored through the Multiple Disease Prediction project using Python, SVM and logistic regression.",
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
    h(
      "div",
      null,
      h("div", { className: "eyebrow" }, "04 / LET'S CONNECT"),
      h("h2", null, "Have an idea? ", h("br"), "Let's talk."),
      h(
        "p",
        null,
        "I'm open to full-time software opportunities and conversations about building useful things.",
      ),
    ),
    h(
      "a",
      { className: "button", href: "mailto:pm7264947259@gmail.com" },
      "Email me",
      " ↗",
    ),
  );
}
/* Set this to the owner's Buy Me a Coffee profile URL when available. */
const coffeeUrl = "https://buymeacoffee.com/princemishra";
function Support() {
  return h(
    "section",
    { className: "wrap support" },
    h("div", { className: "support-icon", "aria-hidden": true }, "☕"),
    h(
      "div",
      null,
      h("span", { className: "eyebrow" }, "A LITTLE SUPPORT"),
      h("h3", null, "Buy me a coffee"),
      h("p", null, "Enjoy my work? You can support what I build."),
    ),
    coffeeUrl
      ? h(
          "a",
          {
            className: "support-link",
            href: coffeeUrl,
            target: "_blank",
            rel: "noopener noreferrer",
          },
          "Buy me a coffee ↗",
        )
      : h("span", { className: "support-pending" }, "Link coming soon"),
  );
}
function Footer() {
  return h(
    "footer",
    { className: "wrap footer" },
    h(
      "span",
      null,
      "© " + new Date().getFullYear() + " Prince Mishra. Built with curiosity.",
    ),
    h(
      "div",
      { className: "footer-links" },
      h("a", { href: "mailto:pm7264947259@gmail.com" }, "Email"),
      h(
        "a",
        { href: "Prince%20resume.pdf", target: "_blank", rel: "noopener" },
        "Resume ↗",
      ),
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
function SocialLinks() {
  return h(
    "section",
    { className: "wrap socials" },
    h("div", { className: "eyebrow" }, "CONNECT ELSEWHERE"),
    h(
      "nav",
      { className: "social-links", "aria-label": "Social profiles" },
      socialLinks.map(({ label, handle, href }) =>
        h(
          "a",
          { key: label, href, target: "_blank", rel: "noopener noreferrer" },
          h(
            "span",
            { className: "social-mark", "aria-hidden": true },
            { LinkedIn: "in", Instagram: "IG", X: "X", GitHub: "GH" }[label],
          ),
          h(
            "span",
            { className: "social-copy" },
            h("strong", null, label),
            h("small", null, handle),
          ),
          h("span", { className: "social-arrow", "aria-hidden": true }, "↗"),
        ),
      ),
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
      h(SocialLinks),
      h(Support),
    ),
    h(Footer),
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));
