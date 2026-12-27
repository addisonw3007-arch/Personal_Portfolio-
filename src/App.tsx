import { useEffect, useState } from "react";

type Page = "home" | "portfolio" | "policy" | "resume";

const pageNames: Record<Page, string> = {
  home: "Home",
  portfolio: "Projects",
  policy: "AI Policy",
  resume: "Resume",
};

const links = {
  github: "https://github.com/addisonw3007-arch",
  linkedin: "https://www.linkedin.com/in/addison-williams-88b572390/",
  campus: "https://addisonw3007-arch.github.io/Final-Project-Campus-Life-Super-App/",
  email: "mailto:addisonw3007@icloud.com",
};

const projects = [
  {
    number: "01",
    title: "Network Security Architecture",
    category: "Cybersecurity · Network Design",
    tags: ["VLANs", "DMZ", "VPN / IKEv2", "Wazuh"],
    tone: "lime",
    mark: "01 / SEC",
    href: null,
  },
  {
    number: "02",
    title: "Campus Life Super App",
    category: "Web Development · Deployed Application",
    tags: ["JavaScript", "HTML & CSS", "Bootstrap", "Weather API"],
    tone: "lavender",
    mark: "02 / WEB",
    href: links.campus,
  },
  {
    number: "03",
    title: "Contact Management System",
    category: "Python · Data Structures",
    tags: ["Python", "Hash Tables", "Search"],
    tone: "cream",
    mark: "03 / PY",
    href: links.github,
  },
  {
    number: "04",
    title: "Recursive Self-Improvement Policy",
    category: "AI Governance · Research",
    tags: ["AI Safety", "Risk Assessment", "Policy"],
    tone: "blue",
    mark: "04 / AI",
    href: "#/policy",
  },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

function Header({ page, navigate }: { page: Page; navigate: (page: Page) => void }) {
  return (
    <header className="site-header">
      <button className="wordmark" onClick={() => navigate("home")} aria-label="Go to homepage">
        AW<span>°</span>
      </button>
      <nav aria-label="Primary navigation">
        {(Object.keys(pageNames) as Page[]).map((item, index) => (
          <button
            key={item}
            className={page === item ? "active" : ""}
            onClick={() => navigate(item)}
            aria-current={page === item ? "page" : undefined}
          >
            <span>0{index + 1}</span>
            {pageNames[item]}
          </button>
        ))}
      </nav>
      <a className="availability" href={links.email}>
        <span />
        Open to internships
      </a>
    </header>
  );
}

function Footer({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <footer>
      <div>
        <span className="eyebrow">Have a role in mind?</span>
        <a className="footer-cta" href={links.email}>
          Let’s connect <Arrow />
        </a>
        <div className="footer-links">
          <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <button onClick={() => navigate("resume")}>Resume ↗</button>
        </div>
      </div>
      <p>© {new Date().getFullYear()} Addison Williams · Computer Science & Cybersecurity</p>
    </footer>
  );
}

function Home({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <main>
      <section className="home-hero">
        <div className="hero-kicker">
          <span>Computer Science / Cybersecurity</span>
          <span>William Jewell College · Liberty, Missouri</span>
        </div>
        <h1>
          Addison
          <span className="outline-word">Williams</span>
        </h1>
        <div className="hero-bottom">
          <p>
            Computer science and cybersecurity student with experience in security operations,
            automation and software development. Interested in building reliable systems
            and understanding how to secure them.
          </p>
          <button
            className="circle-link"
            onClick={() => navigate("portfolio")}
            aria-label="View technical projects"
          >
            <Arrow diagonal />
          </button>
        </div>
        <div className="orbit-mark" aria-hidden="true"><span>AW</span></div>
      </section>

      <section className="intro-section">
        <div className="section-number">01 / ABOUT</div>
        <div className="intro-copy">
          <h2>
            Building with <em>curiosity.</em> Thinking about security.
          </h2>
          <p>
            I’m pursuing a double major in Computer Science and Cybersecurity at William Jewell
            College. My experience spans SOC monitoring, document automation at ConocoPhillips,
            and hands-on programming and network-security projects. I’m seeking opportunities
            to contribute, learn and grow in IT, cybersecurity or software development.
          </p>
          <button className="text-link" onClick={() => navigate("portfolio")}>
            Explore selected work <Arrow />
          </button>
        </div>
      </section>

      <section className="experience-section">
        <div className="section-number">02 / EXPERIENCE</div>
        <div className="experience-content">
          <h2>Where I’ve worked<span className="accent-dot">.</span></h2>
          <div className="experience-list">
            <article className="experience-item">
              <span>2026 – Present</span>
              <div><h3>Security Operations Center Intern</h3><p>Network monitoring, security alerts and security operations training.</p></div>
              <small>Liberty, MO</small>
            </article>
            <article className="experience-item">
              <span>2024 – 2025</span>
              <div><h3>Automation & Development · ConocoPhillips</h3><p>Document-processing automation and collaboration with senior technical teams.</p></div>
              <small>Bartlesville, OK</small>
            </article>
            <article className="experience-item">
              <span>2026 – Present</span>
              <div><h3>Peer Tutor · William Jewell College</h3><p>Mathematics, computer science and cybersecurity tutoring.</p></div>
              <small>Liberty, MO</small>
            </article>
          </div>
          <button className="text-link" onClick={() => navigate("resume")}>
            View full resume <Arrow />
          </button>
        </div>
      </section>

      <section className="connect-section">
        <div><span className="eyebrow">Find me online</span><h2>Let’s connect.</h2></div>
        <div className="social-list">
          <a href={links.github} target="_blank" rel="noopener noreferrer">
            <span>GitHub</span><small>Code & projects</small><Arrow diagonal />
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
            <span>LinkedIn</span><small>Professional experience</small><Arrow diagonal />
          </a>
          <a href={links.email}>
            <span>Email</span><small>Get in touch</small><Arrow diagonal />
          </a>
        </div>
      </section>
    </main>
  );
}

function Portfolio() {
  return (
    <main>
      <section className="page-hero portfolio-hero">
        <div><span className="eyebrow">Selected work / 2026</span><h1>Work<span className="accent-dot">.</span></h1></div>
        <p>Programming, security architecture and emerging-technology research.</p>
      </section>
      <section className="project-grid" aria-label="Selected projects">
        {projects.map((project) => (
          <article className={`project-card ${project.tone}`} key={project.number}>
            <div className="project-meta"><span>{project.number}</span><span>{project.category}</span></div>
            <div className="project-art" aria-hidden="true">
              <div className="project-art-ring" />
              <strong>{project.mark}</strong>
            </div>
            <div className="project-tags">
              {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <div className="project-title">
              <h2>{project.title}</h2>
              {project.href ? (
                <a href={project.href} aria-label={`Explore ${project.title}`}
                   target={project.href.startsWith("http") ? "_blank" : undefined}
                   rel={project.href.startsWith("http") ? "noopener noreferrer" : undefined}>
                  <Arrow diagonal />
                </a>
              ) : <span className="project-unlinked">Academic project</span>}
            </div>
          </article>
        ))}
      </section>
      <section className="process-strip"><span>Research</span><i /><span>Design</span><i /><span>Build</span><i /><span>Secure</span></section>
    </main>
  );
}

function Policy() {
  return (
    <main>
      <section className="page-hero policy-hero">
        <div className="policy-label"><span>AI POLICY RESEARCH</span><span>RECURSIVE SELF-IMPROVEMENT</span></div>
        <h1>Who gets to<br />shape <span>AI?</span></h1>
        <div className="policy-summary">
          <span className="eyebrow">Position in brief</span>
          <p>A proposed 12-month moratorium on high-risk autonomous recursive self-improvement in frontier AI systems, followed by independent safety reassessment.</p>
        </div>
      </section>
      <section className="article-layout">
        <aside>
          <span className="eyebrow">On this page</span>
          {["The question", "Our proposal", "The risk", "A path forward"].map((item, index) => (
            <a href={`#section-${index + 1}`} key={item}>0{index + 1} {item}</a>
          ))}
        </aside>
        <article>
          <section id="section-1">
            <span className="article-number">01</span>
            <div><h2>The question</h2>
              <p>Recursive self-improvement (RSI) refers to AI systems improving their own capabilities through repeated cycles. The prospect raises difficult questions about oversight, evaluation and accountability as systems become more capable.</p>
            </div>
          </section>
          <blockquote>How do we establish meaningful safety standards before high-risk autonomous self-improvement is deployed?</blockquote>
          <section id="section-2">
            <span className="article-number">02</span>
            <div><h2>Our proposal</h2>
              <p>For a university group policy project, we advocated a legally enforceable, 12-month moratorium on high-risk autonomous RSI in frontier AI systems, followed by an independent reassessment of technical risks, safety mechanisms and regulatory preparedness.</p>
            </div>
          </section>
          <section id="section-3">
            <span className="article-number">03</span>
            <div><h2>The risk</h2>
              <p>There is no universally accepted threshold that cleanly separates safe from unsafe RSI. Security vulnerabilities, insufficient human oversight and uncertainty about system behavior make evaluation especially important.</p>
            </div>
          </section>
          <section id="section-4">
            <span className="article-number">04</span>
            <div><h2>A path forward</h2>
              <p>Our framework emphasizes independent technical evaluation, enforceable accountability and a clear reassessment process. Safety research and measurement remain important during a moratorium so that future decisions can be grounded in evidence.</p>
              <p className="policy-note">This page summarizes an academic group policy proposal, not an enacted regulation.</p>
            </div>
          </section>
        </article>
      </section>
    </main>
  );
}

function Resume() {
  return (
    <main className="resume-page">
      <section className="resume-heading">
        <div>
          <span className="eyebrow">Professional profile</span>
          <h1>Resume<span className="accent-dot">.</span></h1>
          <p>Computer Science & Cybersecurity · William Jewell College</p>
        </div>
        <button className="print-button" onClick={() => window.print()}>Print / Save as PDF ↗</button>
      </section>
      <div className="resume-sheet">
        <header className="resume-sheet-header">
          <div><h2>Addison E. Williams</h2><p>Computer Science & Cybersecurity</p></div>
          <div><a href={links.email}>addisonw3007@icloud.com</a><a href={links.linkedin}>LinkedIn</a><a href={links.github}>GitHub</a></div>
        </header>
        <section><h3>Education</h3>
          <strong>William Jewell College · Liberty, Missouri</strong>
          <p>Double Major: Computer Science and Cybersecurity · GPA: 3.5 / 4.0</p>
        </section>
        <section><h3>Technical Skills</h3>
          <p><strong>Programming:</strong> Python, Java (basic), JavaScript, HTML, CSS, SQL</p>
          <p><strong>Security:</strong> SIEM, security-alert monitoring, network security</p>
          <p><strong>Tools:</strong> UiPath, Microsoft Azure, Git, GitHub, Excel, Visual Studio Code</p>
        </section>
        <section><h3>Experience</h3>
          <div className="resume-line"><strong>Security Operations Center Intern</strong><span>Jan 2026 – Present</span></div>
          <p>Monitor network activity and alerts; develop familiarity with security operations tools and workflows.</p>
          <div className="resume-line"><strong>Automation & Development · ConocoPhillips</strong><span>Jun 2024 – Nov 2025</span></div>
          <p>Collaborated on automation work to process large document sets and identify relevant data fields.</p>
          <div className="resume-line"><strong>Peer Tutor · William Jewell College</strong><span>Jan 2026 – Present</span></div>
          <p>Tutor students in mathematics, computer science and cybersecurity.</p>
        </section>
        <section><h3>Projects</h3>
          <p><strong>Network Security Architecture:</strong> VLANs, DMZ, MFA, IPsec/IKEv2 VPN, Wazuh monitoring.</p>
          <p><strong>Campus Life Super App:</strong> HTML, CSS, JavaScript, Bootstrap and an external weather API.</p>
          <p><strong>Contact Management System:</strong> Python hash table for contact insertion and search.</p>
        </section>
        <section><h3>Additional Experience</h3>
          <p>NCAA Division II Collegiate Swimmer · William Jewell College</p>
          <p>Swim Instructor · Splash Club Inc. | Customer Service & Production · Sunset Plains</p>
        </section>
      </div>
      <p className="resume-note">For applications, use the formatted Word resume rather than a screenshot of this page.</p>
    </main>
  );
}

export default function App() {
  const readPage = (): Page => {
    const hash = window.location.hash.replace("#/", "");
    return hash === "portfolio" || hash === "policy" || hash === "resume" ? hash : "home";
  };
  const [page, setPage] = useState<Page>(readPage);
  useEffect(() => {
    const onHashChange = () => {
      setPage(readPage());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
  const navigate = (next: Page) => {
    window.location.hash = next === "home" ? "/" : `/${next}`;
    if (next === page) window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div className="app-shell">
      <Header page={page} navigate={navigate} />
      {page === "home" && <Home navigate={navigate} />}
      {page === "portfolio" && <Portfolio />}
      {page === "policy" && <Policy />}
      {page === "resume" && <Resume />}
      <Footer navigate={navigate} />
    </div>
  );
}
