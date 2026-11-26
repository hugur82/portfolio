import {
  ArrowDown,
  ArrowUpRight,
  AtSign,
  BriefcaseBusiness,
  Check,
  Code2,
  Database,
  Download,
  Github,
  Globe2,
  House,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Send,
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { projects } from "./data/projects";
import { site } from "./data/site";

type Lang = "fr" | "en";

const copy = {
  fr: {
    nav: [
      "Accueil",
      "À propos",
      "Compétences",
      "Projets",
      "Parcours",
      "Contact",
    ],
    role: "DÉVELOPPEUR LOGICIEL · BACKEND & FULLSTACK",
    heroTitle: (
      <>
        Je conçois et développe
        <br />
        des applications web
        <br />
        robustes et <em>modernes.</em>
      </>
    ),
    heroText:
      "Développeur orienté backend, spécialisé en Java et Spring Boot, avec une solide expérience du terrain industriel. Je crée des solutions complètes, de la conception au déploiement.",
    projectsCta: "Découvrir mes projets",
    contactCta: "Me contacter",
    aboutEyebrow: "UN PROFIL HYBRIDE",
    aboutTitle: (
      <>
        De l’électricité à la maintenance,
        <br />
        jusqu’au <em>développement logiciel.</em>
      </>
    ),
    aboutText:
      "Mon parcours a commencé dans les métiers techniques, comme électricien, avant d’évoluer vers la maintenance industrielle. Ces expériences m’ont appris la rigueur, le diagnostic, la logique et la résolution de problèmes. Aujourd’hui, je transpose cette approche dans la conception d’applications et de solutions numériques.",
    aboutPoints: [
      "Développement d’applications avec Java, Spring Boot et React",
      "Compréhension des systèmes techniques et des environnements industriels",
      "Déploiement et administration de serveurs Linux",
    ],
    skillsEyebrow: "OUTILS & TECHNOLOGIES",
    skillsTitle: "Mes compétences",
    skillsSub:
      "Les technologies que j’utilise et que je développe au quotidien.",
    projectsEyebrow: "SELECTED WORK",
    projectsTitle: "Projets personnels",
    projectsSub:
      "Des projets concrets pour apprendre, construire et progresser.",
    infraTitle: "De la conception au déploiement",
    infraText:
      "Je ne me limite pas au développement : je configure et administre mon propre environnement serveur sur VPS, avec Linux, Docker et Nginx. L’objectif : comprendre toute la chaîne, du code à la mise en production.",
    journeyEyebrow: "MON HISTOIRE",
    journeyTitle: "Un parcours technique",
    journeySub: "Des métiers de terrain au développement logiciel.",
    journey: [
      {
        title: "Développeur logiciel",
        date: "Aujourd’hui",
        text: "Formation continue et projets personnels autour de Java, Spring Boot, React et des pratiques de déploiement.",
      },
      {
        title: "Technicien de maintenance industrielle",
        date: "Expérience professionnelle",
        text: "Maintenance préventive et corrective, diagnostic, dépannage et amélioration continue des équipements industriels.",
      },
      {
        title: "Électricien",
        date: "Premières expériences",
        text: "Installation, câblage, mise en service et maintenance d’équipements électriques.",
      },
    ],
    contactEyebrow: "PARLONS ENSEMBLE",
    contactTitle: "Un projet, une question ou une opportunité ?",
    contactText:
      "N’hésitez pas à me contacter. Je serai ravi d’échanger avec vous.",
    name: "Nom",
    email: "Adresse e-mail",
    message: "Votre message",
    send: "Envoyer un e-mail",
    footer: "Conçu avec passion · React & TypeScript",
    view: "Explorer le projet",
    infraTag: "MON ENVIRONNEMENT",
    available: "Ouvert aux échanges et opportunités",
  },
  en: {
    nav: ["Home", "About", "Skills", "Projects", "Journey", "Contact"],
    role: "SOFTWARE DEVELOPER · BACKEND & FULLSTACK",
    heroTitle: (
      <>
        I design and build
        <br />
        robust, <em>modern</em>
        <br />
        web applications.
      </>
    ),
    heroText:
      "Backend-oriented developer focused on Java and Spring Boot, with a strong hands-on industrial background. I build complete solutions, from design to deployment.",
    projectsCta: "Explore my projects",
    contactCta: "Get in touch",
    aboutEyebrow: "A HYBRID BACKGROUND",
    aboutTitle: (
      <>
        From electrical work to industrial maintenance,
        <br />
        to <em>software development.</em>
      </>
    ),
    aboutText:
      "My career began in hands-on technical roles as an electrician, before moving into industrial maintenance. These experiences taught me discipline, diagnostics, logical thinking and problem-solving. Today, I bring that mindset to software and application development.",
    aboutPoints: [
      "Application development with Java, Spring Boot and React",
      "Understanding of technical systems and industrial environments",
      "Linux server deployment and administration",
    ],
    skillsEyebrow: "TOOLS & TECHNOLOGIES",
    skillsTitle: "My skills",
    skillsSub: "Technologies I use and continue to develop.",
    projectsEyebrow: "SELECTED WORK",
    projectsTitle: "Personal projects",
    projectsSub: "Practical projects to learn, build and improve.",
    infraTitle: "From design to deployment",
    infraText:
      "I go beyond writing code: I configure and manage my own VPS server environment using Linux, Docker and Nginx. The goal is to understand the whole journey, from code to production.",
    journeyEyebrow: "MY STORY",
    journeyTitle: "A technical journey",
    journeySub: "From hands-on technical work to software development.",
    journey: [
      {
        title: "Software Developer",
        date: "Today",
        text: "Continuous learning and personal projects with Java, Spring Boot, React and deployment practices.",
      },
      {
        title: "Industrial Maintenance Technician",
        date: "Professional experience",
        text: "Preventive and corrective maintenance, diagnostics, troubleshooting and continuous improvement of industrial equipment.",
      },
      {
        title: "Electrician",
        date: "Early career",
        text: "Electrical installation, wiring, commissioning and maintenance of electrical equipment.",
      },
    ],
    contactEyebrow: "LET’S CONNECT",
    contactTitle: "Have a project, a question or an opportunity?",
    contactText: "Feel free to reach out. I would be happy to connect.",
    name: "Name",
    email: "Email address",
    message: "Your message",
    send: "Send an email",
    footer: "Made with care · React & TypeScript",
    view: "Explore project",
    infraTag: "MY ENVIRONMENT",
    available: "Open to conversations and opportunities",
  },
};

const skills = [
  { name: "Java", detail: "Backend · API", color: "orange", icon: "java" },
  {
    name: "Spring Boot",
    detail: "Backend framework",
    color: "green",
    icon: "spring",
  },
  { name: "React", detail: "Modern interfaces", color: "cyan", icon: "react" },
  { name: "TypeScript", detail: "Typed JavaScript", color: "blue", icon: "ts" },
  { name: "PostgreSQL", detail: "Database", color: "blue", icon: "postgres" },
  { name: "MySQL", detail: "Database", color: "orange", icon: "mysql" },
  { name: "Docker", detail: "Containerization", color: "cyan", icon: "docker" },
  {
    name: "Linux",
    detail: "Server administration",
    color: "gold",
    icon: "linux",
  },
];

function SkillMark({ type }: { type: string }) {
  const common = { size: 25, strokeWidth: 1.8 };
  if (type === "java") return <span className="brand-mark java">♨</span>;
  if (type === "spring") return <span className="brand-mark spring">◉</span>;
  if (type === "react") return <span className="brand-mark react">⚛</span>;
  if (type === "ts") return <span className="brand-mark ts">TS</span>;
  if (type === "postgres") return <Database {...common} />;
  if (type === "mysql") return <span className="brand-mark mysql">◉</span>;
  if (type === "docker") return <span className="brand-mark docker">▦</span>;
  return <Terminal {...common} />;
}

function ProjectVisual({ visual }: { visual: string }) {
  if (visual === "bank")
    return (
      <div className="project-visual bank-visual">
        <div className="mock-window">
          <div className="mock-top">
            <i />
            <i />
            <i />
            <span>OVERVIEW / ACCOUNTS</span>
          </div>
          <div className="mock-content">
            <div className="mock-sidebar">
              <b />
              <b />
              <b />
              <b />
            </div>
            <div className="mock-main">
              <div className="mock-label">TOTAL BALANCE</div>
              <div className="mock-value">€ 128,450.00</div>
              <div className="mock-chart">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="mock-cards">
                <b />
                <b />
                <b />
              </div>
            </div>
          </div>
        </div>
        <span className="visual-glow" />
      </div>
    );
  if (visual === "shop")
    return (
      <div className="project-visual shop-visual">
        <div className="shop-window">
          <div className="shop-head">
            <b>
              HU<span>.</span>
            </b>
            <div>SHOP&nbsp;&nbsp; COLLECTION&nbsp;&nbsp; ABOUT</div>
            <span>⌕　♡　▢</span>
          </div>
          <div className="shop-hero">
            <small>NEW COLLECTION / 2026</small>
            <strong>
              Objects
              <br />
              with <i>character.</i>
            </strong>
            <button>DISCOVER</button>
          </div>
          <div className="shop-products">
            <b />
            <b />
            <b />
          </div>
        </div>
        <span className="visual-glow" />
      </div>
    );
  return (
    <div className="project-visual server-visual">
      <div className="server-rack">
        <div />
        <div />
        <div />
        <div />
      </div>
      <div className="server-rack second">
        <div />
        <div />
        <div />
        <div />
      </div>
      <span className="server-floor" />
      <span className="visual-glow" />
    </div>
  );
}

function App() {
  const [lang, setLang] = useState<Lang>("fr");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[lang];
  const reduceMotion = useReducedMotion();
  const reveal = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 22 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.65, ease: "easeOut" as const },
      };

  const navIds = ["home", "about", "skills", "projects", "journey", "contact"];
  const icons = [House, AtSign, Layers3, Code2, BriefcaseBusiness, Mail];
  const [showCv, setShowCv] = useState(false);

  return (
    <div className="site-shell">
      <aside className="side-rail">
        <a href="#home" className="rail-logo">
          HU<span>.</span>
        </a>
        <div className="rail-caption">
          PORTFOLIO
          <br />
          <span>DEVELOPMENT & INDUSTRY</span>
        </div>
        <nav className="rail-nav" aria-label="Navigation principale">
          {t.nav.map((label, i) => {
            const Icon = icons[i];
            return (
              <a key={navIds[i]} href={`#${navIds[i]}`}>
                <Icon size={17} />
                <span>{label}</span>
              </a>
            );
          })}
        </nav>
        <div className="rail-bottom">
          <span className="status-dot" /> {t.available}
        </div>
      </aside>

      <main>
        <header className="topbar">
          <a href="#home" className="top-logo">
            HU<span>.</span>
          </a>
          <nav className="top-nav">
            {t.nav.map((label, i) => (
              <a key={navIds[i]} href={`#${navIds[i]}`}>
                {label}
              </a>
            ))}
          </nav>
          <div className="top-actions">
            <div className="language-switch">
              <button
                className={lang === "fr" ? "active" : ""}
                onClick={() => setLang("fr")}
              >
                FR
              </button>
              <button
                className={lang === "en" ? "active" : ""}
                onClick={() => setLang("en")}
              >
                EN
              </button>
            </div>
            <button
              className="mobile-menu"
              aria-label="Ouvrir le menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
          {menuOpen && (
            <nav className="mobile-nav">
              {t.nav.map((label, i) => (
                <a
                  key={navIds[i]}
                  href={`#${navIds[i]}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
            </nav>
          )}
        </header>

        <section className="hero section-pad" id="home">
          <div className="hero-copy">
            <motion.div className="eyebrow" {...reveal}>
              <span className="eyebrow-line" />
              {t.role}
            </motion.div>
            <motion.h1 {...reveal}>{t.heroTitle}</motion.h1>
            <motion.p className="hero-description" {...reveal}>
              {t.heroText}
            </motion.p>
            <motion.div className="hero-buttons" {...reveal}>
              <a className="button button-primary" href="#projects">
                {t.projectsCta}
                <ArrowUpRight size={16} />
              </a>

              <button
                className="button button-outline"
                onClick={() => setShowCv(true)}
              >
                <Download size={15} />
                {lang === "fr" ? "Voir mon CV" : "View my CV"}
              </button>

              <a className="button button-outline" href="#contact">
                {t.contactCta}
              </a>
            </motion.div>
            <div className="hero-tech">
              {["Java", "React", "PostgreSQL", "MySQL", "Docker", "Linux"].map(
                (name, i) => (
                  <div className="hero-tech-item" key={name}>
                    <span className={`tech-symbol tech-${i}`}>
                      {["♨", "⚛", "▤", "◉", "▦", "⌘"][i]}
                    </span>
                    <b>{name}</b>
                  </div>
                ),
              )}
            </div>
          </div>
          <div
            className="hero-art"
            aria-label="Illustration d'un espace de travail de développeur"
          >
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="desk-glow" />
            <div className="monitor">
              <div className="monitor-bar">
                <span />
                <span />
                <span />
                <small>portfolio.tsx</small>
              </div>
              <div className="code-lines">
                <p>
                  <i>01</i> <b>const</b> developer = {"{"}
                </p>
                <p>
                  <i>02</i> &nbsp;name: <strong>'Hakan'</strong>,
                </p>
                <p>
                  <i>03</i> &nbsp;focus: <strong>'Java & Spring'</strong>,
                </p>
                <p>
                  <i>04</i> &nbsp;frontend: <strong>'React'</strong>,
                </p>
                <p>
                  <i>05</i> &nbsp;mindset: <strong>'Build & learn'</strong>
                </p>
                <p>
                  <i>06</i> {"}"}
                </p>
                <p className="code-cursor">▍</p>
              </div>
            </div>
            <div className="monitor-stand" />
            <div className="desk-keyboard">
              <span />
            </div>
            <div className="desk-cup">&lt;/&gt;</div>
            <div className="desk-plant">
              <i />
              <i />
              <i />
              <b />
            </div>
            <div className="desk-headphones">
              <span />
            </div>
            <div className="desk-surface" />
            <div className="art-caption">
              <span>01 / 06</span>
              <span>BUILDING THE NEXT</span>
            </div>
          </div>
          <a href="#about" className="scroll-cue">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>
        </section>

        <section className="about section-pad" id="about">
          <div className="section-heading">
            <span className="section-index">01</span>
            <span className="eyebrow">{t.aboutEyebrow}</span>
          </div>
          <div className="about-grid">
            <div className="about-portrait">
              <div className="portrait-art">
                <div className="portrait-screen">
                  <Code2 size={30} />
                  <span>
                    TECHNICAL
                    <br />
                    MINDSET
                  </span>
                </div>
                <div className="portrait-person">
                  <div className="person-head" />
                  <div className="person-body" />
                </div>
                <div className="portrait-glow" />
              </div>
              <span className="portrait-note">
                ELECTRICITY / INDUSTRY / SOFTWARE
              </span>
            </div>
            <div className="about-content">
              <h2>{t.aboutTitle}</h2>
              <p>{t.aboutText}</p>
              <ul className="check-list">
                {t.aboutPoints.map((point) => (
                  <li key={point}>
                    <span>
                      <Check size={13} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <a href="#journey" className="text-link">
                {lang === "fr"
                  ? "Découvrir mon parcours"
                  : "Explore my journey"}{" "}
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="skills section-pad" id="skills">
          <div className="section-heading">
            <span className="section-index">02</span>
            <span className="eyebrow">{t.skillsEyebrow}</span>
          </div>
          <div className="section-title-row">
            <h2>{t.skillsTitle}</h2>
            <p>{t.skillsSub}</p>
          </div>
          <div className="skills-grid">
            {skills.map((skill, i) => (
              <motion.div
                className="skill-card"
                key={skill.name}
                {...reveal}
                transition={{ duration: 0.45, delay: i * 0.045 }}
              >
                <div className={`skill-icon ${skill.color}`}>
                  <SkillMark type={skill.icon} />
                </div>
                <b>{skill.name}</b>
                <span>{skill.detail}</span>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="projects section-pad" id="projects">
          <div className="section-heading">
            <span className="section-index">03</span>
            <span className="eyebrow">{t.projectsEyebrow}</span>
          </div>
          <div className="section-title-row">
            <h2>{t.projectsTitle}</h2>
            <p>{t.projectsSub}</p>
          </div>
          <div className="projects-grid">
            {projects.map((project, i) => (
              <motion.article
                className={`project-card ${project.featured ? "featured" : ""}`}
                key={project.number}
                {...reveal}
                transition={{ duration: 0.55, delay: i * 0.08 }}
              >
                <a
                  className="project-card-link"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${t.view}: ${project.title}`}
                >
                  <div className="project-image">
                    <ProjectVisual visual={project.visual} />
                    <span className="project-number">{project.number}</span>
                    <span className="project-open">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                  <div className="project-info">
                    <span className="project-category">{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description[lang]}</p>
                    <div className="tag-list">
                      {project.stack.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <span className="project-visit">
                      {t.view} <ArrowUpRight size={14} />
                    </span>
                  </div>
                </a>
              </motion.article>
            ))}
          </div>
          <p className="placeholder-note">
            <span>NOTE</span>{" "}
            {lang === "fr"
              ? "Les liens GitHub sont provisoires : remplace-les dans src/data/projects.ts lorsque tes dépôts seront prêts."
              : "GitHub links are placeholders: replace them in src/data/projects.ts when your repositories are ready."}
          </p>
        </section>

        <section className="infrastructure section-pad" id="infrastructure">
          <div className="section-heading">
            <span className="section-index">04</span>
            <span className="eyebrow">{t.infraTag}</span>
          </div>
          <div className="infra-grid">
            <div className="infra-art">
              <div className="infra-platform">
                <div className="server-stack">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <span className="infra-art-label">SELF-HOSTED / VPS</span>
            </div>
            <div className="infra-copy">
              <h2>{t.infraTitle}</h2>
              <p>{t.infraText}</p>
              <div className="infra-tools">
                <div>
                  <Globe2 />
                  <b>Ubuntu</b>
                  <span>Linux server</span>
                </div>
                <div>
                  <Layers3 />
                  <b>Docker</b>
                  <span>Containers</span>
                </div>
                <div>
                  <Server />
                  <b>Nginx</b>
                  <span>Reverse proxy</span>
                </div>
                <div>
                  <ShieldCheck />
                  <b>HTTPS</b>
                  <span>SSL certificate</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="journey section-pad" id="journey">
          <div className="section-heading">
            <span className="section-index">05</span>
            <span className="eyebrow">{t.journeyEyebrow}</span>
          </div>
          <div className="section-title-row">
            <h2>{t.journeyTitle}</h2>
            <p>{t.journeySub}</p>
          </div>
          <div className="timeline">
            {t.journey.map((item, i) => (
              <motion.div
                className="timeline-item"
                key={item.title}
                {...reveal}
              >
                <div className="timeline-marker">
                  {i === 0 ? <Code2 /> : i === 1 ? <Wrench /> : <Zap />}
                </div>
                <div className="timeline-content">
                  <span>{item.date}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="section-heading">
            <span className="section-index">06</span>
            <span className="eyebrow">{t.contactEyebrow}</span>
          </div>
          <div className="contact-grid">
            <div>
              <h2>{t.contactTitle}</h2>
              <p>{t.contactText}</p>
              <div className="social-links">
                <a href={`mailto:${site.email}`}>
                  <Mail />
                  <span>
                    <b>Email</b>
                    <small>{site.email}</small>
                  </span>
                  <ArrowUpRight />
                </a>
                <a href={site.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin />
                  <span>
                    <b>LinkedIn</b>
                    <small>{lang === "fr" ? "Mon profil" : "My profile"}</small>
                  </span>
                  <ArrowUpRight />
                </a>
                <a href={site.github} target="_blank" rel="noreferrer">
                  <Github />
                  <span>
                    <b>GitHub</b>
                    <small>
                      {lang === "fr" ? "Mes projets" : "My projects"}
                    </small>
                  </span>
                  <ArrowUpRight />
                </a>
              </div>
            </div>
            <form
              className="contact-form"
              action={`mailto:${site.email}`}
              method="post"
              encType="text/plain"
            >
              <label>
                {t.name}
                <input name="name" placeholder={t.name} required />
              </label>
              <label>
                {t.email}
                <input
                  name="email"
                  type="email"
                  placeholder={t.email}
                  required
                />
              </label>
              <label>
                {t.message}
                <textarea
                  name="message"
                  rows={4}
                  placeholder={t.message}
                  required
                />
              </label>
              <button className="button button-primary" type="submit">
                <Send size={15} />
                {t.send}
              </button>
              <small>
                {lang === "fr"
                  ? "Le bouton ouvre votre application e-mail."
                  : "This button opens your email application."}
              </small>
            </form>
          </div>
        </section>

        <footer className="footer">
          <div className="footer-wave" />
          <div className="footer-inner">
            <a href="#home" className="footer-logo">
              HU<span>.</span>
            </a>
            <div>
              <b>Software Developer</b>
              <span>
                Java · Spring Boot · React · TypeScript · MySQL · PostgreSQL ·
                Docker
              </span>
            </div>
            <div className="footer-social">
              <a href={site.github} target="_blank" rel="noreferrer">
                <Github />
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer">
                <Linkedin />
              </a>
              <a href="#home" aria-label="Retour en haut">
                <ArrowUpRight />
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} HU.{" "}
              {lang === "fr" ? "Tous droits réservés." : "All rights reserved."}
            </span>
            <span>{t.footer}</span>
          </div>
        </footer>
      </main>

      {showCv && (
        <div className="cv-overlay" onClick={() => setShowCv(false)}>
          <div
            className="cv-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Aperçu de mon CV"
          >
            <div className="cv-modal-header">
              <div>
                <h2>{lang === "fr" ? "Mon CV" : "My Resume"}</h2>
                <span>Hakan Ugur · Software Developer</span>
              </div>

              <div className="cv-modal-actions">
                <a href={site.cv} download>
                  <Download size={16} />
                  {lang === "fr" ? "Télécharger" : "Download"}
                </a>

                <button onClick={() => setShowCv(false)} aria-label="Fermer">
                  <X size={21} />
                </button>
              </div>
            </div>

            <iframe
              src={`${site.cv}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`}
              title="CV Hakan Ugur"
              className="cv-frame"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
