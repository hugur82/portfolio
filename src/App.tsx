import {
  SiCloudflare,
  SiDocker,
  SiGit,
  SiJavascript,
  SiLinux,
  SiReact,
  SiSpring,
  SiTypescript,
} from "react-icons/si";

import { FaJava } from "react-icons/fa";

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
  X,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, useState } from "react";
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
        Le logiciel comme
        <br />
        rencontre entre
        <br />
        <em>précision et idée.</em>
      </>
    ),
    heroText:
      "Je conçois et développe des applications web avec une attention particulière portée à l’architecture backend, à l’expérience utilisateur et à la qualité du code.",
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
        Software shaped by
        <br />
        <em>precision and ideas.</em>
      </>
    ),
    heroText:
      "I design and build web applications with a focus on backend architecture, thoughtful user experiences and well-crafted code.",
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

const skillGroups = [
  { title: "Backend", items: ["Java", "Spring Boot", "Spring Security"] },
  { title: "Frontend", items: ["React", "TypeScript", "JavaScript"] },
  { title: "Database", items: ["SQL"] },
  {
    title: "Tools & Infrastructure",
    items: ["Git", "Docker", "Linux", "Cloudflare"],
  },
];

const skillDetails: Record<string, string> = {
  Java: "Backend development",
  "Spring Boot": "Application framework",
  "Spring Security": "Authentication & access control",
  React: "User interfaces",
  TypeScript: "Typed JavaScript",
  JavaScript: "Web development",
  SQL: "Data modelling & queries",
  Git: "Version control",
  Docker: "Containerization",
  Linux: "Server administration",
  Cloudflare: "DNS, tunnels & HTTPS",
};

function ScrollProjectCard({
  project,
  lang,
  label,
}: {
  project: (typeof projects)[number];
  lang: Lang;
  label: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.22, 0.5, 0.78, 1],
    [0, 0.82, 1, 0.82, 0],
  );
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [44, 0, -34]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.965, 1, 0.975]);
  return (
    <motion.article
      ref={ref}
      className={`project-card ${project.featured ? "featured" : ""}`}
      style={{ opacity, y, scale }}
      transition={{ duration: 0.2 }}
    >
      <a
        className="project-card-link"
        href={project.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`${label}: ${project.title}`}
      >
        <div className="project-image">
          <img
            src={project.image || "/images/projects/coming-soon.svg"}
            alt={`Aperçu de ${project.title}`}
            className="project-preview-image"
            loading="lazy"
          />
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
            {project.label[lang]} <ArrowUpRight size={14} />
          </span>
        </div>
      </a>
    </motion.article>
  );
}

function JourneyEntry({
  item,
  reduced,
}: {
  item: { title: string; date: string; text: string };
  reduced: boolean | null;
}) {
  const entryRef = useRef<HTMLDivElement>(null);

  // Each entry follows its own position in the viewport. It fades in from
  // the bottom, stays fully visible around the centre, then fades out above.
  const { scrollYProgress } = useScroll({
    target: entryRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.82, 1],
    [0, 1, 1, 0],
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.18, 0.82, 1],
    [0.97, 1, 1, 0.985],
  );

  return (
    <motion.div
      ref={entryRef}
      className="journey-entry is-active"
      style={{
        opacity: reduced ? 1 : opacity,
        scale: reduced ? 1 : scale,
      }}
    >
      <div className="journey-node-wrap">
        <span className="journey-node-halo" />
        <span className="journey-node">
          <i />
        </span>
      </div>
      <div className="journey-copy">
        <span className="journey-date">{item.date}</span>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </div>
    </motion.div>
  );
}

function JourneyTimeline({
  items,
  reduced,
  eyebrow,
  heading,
  sub,
}: {
  items: { title: string; date: string; text: string }[];
  reduced: boolean | null;
  eyebrow: string;
  heading: string;
  sub: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });
  const lineScale = useTransform(scrollYProgress, [0.2, 0.8], [0, 1]);

  return (
    <section className="journey section-pad" id="journey">
      <div className="section-heading">
        <span className="section-index">05</span>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <div className="section-title-row">
        <h2>{heading}</h2>
        <p>{sub}</p>
      </div>
      <div className="journey-scroll-stage" ref={stageRef}>
        <div className="timeline-sticky">
          <div className="journey-track">
            <motion.span
              className="journey-track-fill"
              style={{ scaleY: lineScale }}
            />
          </div>
          <div className="journey-entries">
            {items.map((item) => (
              <JourneyEntry key={item.title} item={item} reduced={reduced} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillMark({ type }: { type: string }) {
  const iconProps = {
    size: 25,
    color: "#A77B5B",
  };

  switch (type.toLowerCase()) {
    case "java":
      return <FaJava {...iconProps} />;

    case "spring":
      return <SiSpring {...iconProps} />;

    case "react":
      return <SiReact {...iconProps} />;

    case "ts":
    case "typescript":
      return <SiTypescript {...iconProps} />;

    case "js":
    case "javascript":
      return <SiJavascript {...iconProps} />;

    case "git":
      return <SiGit {...iconProps} />;

    case "docker":
      return <SiDocker {...iconProps} />;

    case "linux":
      return <SiLinux {...iconProps} />;

    case "cloudflare":
      return <SiCloudflare {...iconProps} />;

    case "sql":
      return <Database {...iconProps} />;

    default:
      return <Terminal {...iconProps} />;
  }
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
              <span className="signature-name">Hakan Ugur</span>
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
          <span className="signature-name">Hakan Ugur</span>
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
            <span className="signature-name">Hakan Ugur</span>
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
            <motion.div
              className="hero-signature-wrap"
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, clipPath: "inset(0 100% 0 0)" }
              }
              whileInView={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="hero-signature">Hakan Ugur</span>
            </motion.div>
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
              {["Java", "React", "SQL", "Docker", "Linux"].map((name, i) => (
                <div className="hero-tech-item" key={name}>
                  <span className={`tech-symbol tech-${i}`}>
                    {["♨", "⚛", "▤", "▦", "⌘"][i]}
                  </span>
                  <b>{name}</b>
                </div>
              ))}
            </div>
          </div>
          <motion.div
            className="hero-art"
            aria-label="Sculpture 3D abstraite représentant l'ingénierie logicielle"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          >
            <div className="hero-art-grid" />
            <img
              className="hero-sculpture"
              src="/engineering-sculpture.png"
              alt="Sculpture abstraite en métal brossé, verre et accents bronze"
            />
            <div className="hero-art-coordinate coordinate-top">
              DIGITAL CRAFT / 2026
            </div>
            <div className="hero-art-coordinate coordinate-bottom">
              SOFTWARE / SYSTEMS / DESIGN
            </div>
            <div className="hero-art-index">01</div>
          </motion.div>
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
              <div className="portrait-art portrait-photo-frame">
                <img
                  className="profile-photo"
                  src="/hakan-ugur-portrait-bw.jpg"
                  alt="Portrait noir et blanc de Hakan Ugur"
                  loading="lazy"
                />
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
          <div className="skill-groups">
            {skillGroups.map((group, groupIndex) => (
              <div className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <div className="skills-grid">
                  {group.items.map((name, i) => (
                    <motion.div
                      className="skill-card"
                      key={name}
                      {...reveal}
                      transition={{
                        duration: 0.45,
                        delay: (groupIndex * 3 + i) * 0.035,
                      }}
                    >
                      <div className="skill-icon">
                        <SkillMark
                          type={
                            name === "Java"
                              ? "java"
                              : name === "Spring Boot" ||
                                  name === "Spring Security"
                                ? "spring"
                                : name === "React"
                                  ? "react"
                                  : name === "TypeScript"
                                    ? "ts"
                                    : name === "JavaScript"
                                      ? "javascript"
                                      : name === "SQL"
                                        ? "sql"
                                        : name.toLowerCase()
                          }
                        />
                      </div>
                      <b>{name}</b>
                      <span>{skillDetails[name]}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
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
              <ScrollProjectCard
                key={project.number}
                project={project}
                lang={lang}
                label={t.view}
              />
            ))}
          </div>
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

        <JourneyTimeline
          items={t.journey}
          reduced={reduceMotion}
          eyebrow={t.journeyEyebrow}
          heading={t.journeyTitle}
          sub={t.journeySub}
        />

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
              <span className="signature-name">Hakan Ugur</span>
            </a>
            <div>
              <b>Software Developer</b>
              <span>
                Java · Spring Boot · React · TypeScript · SQL · Docker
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
              © {new Date().getFullYear()} Hakan Ugur.{" "}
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
