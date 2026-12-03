import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Phone,
  Code2, Database, Server, Terminal, ExternalLink, GraduationCap,
  MapPin, Menu
} from "lucide-react";
import "./styles.css";

const profile = {
  name: "AlSayed Ibrahiem",
  role: "Full Stack Developer",
  focus: "Backend focused · Node.js",
  location: "Zagazig, Egypt",
  email: "alsayedaboroheem@gmail.com",
  phone: "+201551749160",
  github: "https://github.com/Seyoda1",
  linkedin: "https://www.linkedin.com/in/ai-sayed-ibrahiem",
  codeforces: "https://codeforces.com/profile/alsayedaboroheem"
};

const skills = [
  { title: "Backend", icon: Server, items: ["JavaScript", "Node.js — Learning", "PHP", "Laravel"] },
  { title: "Databases", icon: Database, items: ["MySQL", "SQL", "Relational Database Design"] },
  { title: "Frontend", icon: Code2, items: ["HTML5", "CSS3", "Bootstrap"] },
  { title: "Tools & CS", icon: Terminal, items: ["Git", "GitHub", "Postman", "C++", "Data Structures & Algorithms"] }
];

function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">S</span> <span>AL.SAYED</span></a>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="top-cta" href={`mailto:${profile.email}`}>Let's talk <ArrowUpRight size={15}/></a>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse"></span> OPEN TO LEARNING & OPPORTUNITIES</div>
            <h1>Building the web,<br/><span>one layer at a time.</span></h1>
            <p className="hero-lead">I'm <strong>{profile.name}</strong>, a Computer Science student and aspiring Full Stack Developer with a strong interest in backend engineering.</p>
            <p className="hero-sub">Currently focusing on JavaScript and learning Node.js, while building on my previous experience with PHP, Laravel, and MySQL.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={17}/></a>
              <a className="button button-ghost" href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={16}/></a>
            </div>
            <div className="social-row">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
              <a href={profile.codeforces} target="_blank" rel="noreferrer"><Code2 size={17}/> Codeforces</a>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative code illustration">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="code-card">
              <div className="code-top"><span></span><span></span><span></span><small>developer.js</small></div>
              <div className="code-lines">
                <p><i>01</i><b>const</b> developer = {'{'}</p>
                <p><i>02</i>&nbsp;&nbsp;name: <em>'AlSayed'</em>,</p>
                <p><i>03</i>&nbsp;&nbsp;focus: <em>'Backend'</em>,</p>
                <p><i>04</i>&nbsp;&nbsp;learning: <em>'Node.js'</em>,</p>
                <p><i>05</i>&nbsp;&nbsp;goal: <em>'Full Stack'</em></p>
                <p><i>06</i>{'}'};</p>
                <p className="code-comment"><i>07</i>// Always building. Always learning.</p>
              </div>
              <div className="code-footer"><span className="status-dot"></span> Available for opportunities <span>EG</span></div>
            </div>
            <div className="float-chip chip-one"><Server size={15}/> Backend</div>
            <div className="float-chip chip-two"><Code2 size={15}/> JavaScript</div>
            <div className="hero-glow"></div>
          </div>
          <a className="scroll-hint" href="#about">SCROLL TO EXPLORE <span></span></a>
        </section>

        <section className="section about-section" id="about">
          <div className="section-kicker">01 / ABOUT ME</div>
          <div className="section-grid">
            <h2>Curious mind.<br/><span>Practical builder.</span></h2>
            <div className="about-text">
              <p className="large-copy">I’m a Computer Science student at Zagazig University, interested in creating useful web applications and understanding how they work behind the scenes.</p>
              <p>My previous hands-on training focused on full-stack web development using PHP, Laravel, MySQL, and frontend fundamentals. I’m now strengthening my JavaScript skills and learning Node.js to move toward my goal of becoming a Full Stack Developer, with a deeper focus on backend development.</p>
              <div className="info-strip">
                <div><GraduationCap size={18}/><span>Computer Science<br/><b>Zagazig University</b></span></div>
                <div><MapPin size={18}/><span>Based in<br/><b>{profile.location}</b></span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-kicker">02 / TOOLKIT</div>
          <div className="section-heading"><h2>Technologies & <span>skills.</span></h2><p>A growing toolkit shaped by coursework, practical training, and continuous learning.</p></div>
          <div className="skill-grid">
            {skills.map((group, index) => {
              const Icon = group.icon;
              return <article className="skill-card" key={group.title}>
                <div className="skill-card-top"><span>0{index + 1}</span><Icon size={21}/></div>
                <h3>{group.title}</h3>
                <div className="tags">{group.items.map(item => <span className={item.includes("Learning") ? "tag learning" : "tag"} key={item}>{item}</span>)}</div>
              </article>;
            })}
          </div>
          <p className="skills-note"><span className="note-dot"></span> Items marked “Learning” are currently in progress, not professional experience.</p>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-kicker">03 / SELECTED WORK</div>
          <div className="section-heading"><h2>Things I’ve <span>worked on.</span></h2><p>A project from my practical web development training.</p></div>
          <article className="project-card">
            <div className="project-visual">
              <div className="window-bar"><span></span><span></span><span></span><small>academy / dashboard</small></div>
              <div className="dashboard-preview">
                <div className="dash-side"><b>A.</b><span></span><span></span><span></span><span></span></div>
                <div className="dash-main"><div className="dash-title"></div><div className="dash-stats"><span></span><span></span><span></span></div><div className="dash-table"><i></i><i></i><i></i><i></i></div></div>
              </div>
              <div className="project-stamp">ACADEMY LMS</div>
            </div>
            <div className="project-info">
              <div className="project-type">TEAM TRAINING PROJECT · 2026</div>
              <h3>Academy Learning Platform</h3>
              <p>A learning management platform developed during my NTI training. The system supports student authentication, course browsing, registration, and administration workflows.</p>
              <p>My main contribution focused on the Admin side, including authentication, dashboard functionality, student management, and registrations.</p>
              <div className="tags"><span className="tag">PHP</span><span className="tag">Laravel</span><span className="tag">MySQL</span><span className="tag">Bootstrap</span><span className="tag">Git</span></div>
              <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Explore my GitHub <ExternalLink size={15}/></a>
            </div>
          </article>
          <div className="project-footnote">More projects will be added as I build and document new applications.</div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-kicker">04 / CONTACT</div>
          <div className="contact-panel">
            <div><div className="section-kicker">HAVE A PROJECT OR OPPORTUNITY?</div><h2>Let’s build something <span>meaningful.</span></h2><p>I’m always open to connecting, learning, and discussing opportunities in web development.</p></div>
            <a className="button button-primary" href={`mailto:${profile.email}`}>Send me an email <ArrowUpRight size={17}/></a>
          </div>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}><Mail size={17}/><span>{profile.email}</span><ArrowUpRight size={14}/></a>
            <a href={`tel:${profile.phone}`}><Phone size={17}/><span>+20 155 174 9160</span><ArrowUpRight size={14}/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/><span>LinkedIn</span><ArrowUpRight size={14}/></a>
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/><span>GitHub</span><ArrowUpRight size={14}/></a>
          </div>
        </section>
      </main>
      <footer><a className="brand" href="#home"><span className="brand-mark">S</span> <span>AL.SAYED</span></a><span>Designed & built by AlSayed Ibrahiem</span><span>© {new Date().getFullYear()}</span></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);