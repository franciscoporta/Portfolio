"use client";

import { useState, useEffect, useRef } from "react";
import Lenis from "lenis";
import { useTranslation } from "react-i18next";
import "./App.css";
import "./i18n";
import earthAmbiental from "./assets/earth.png";
import arguttiImg from "./assets/argutti.jpg";
import tallerImg from "./assets/taller-app.jpg";
import profile from "./assets/perfil.jpg";
import LanguageSelector from "./components/LanguageSelector";

const EMAIL = "franciscoporta19@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/franciscoporta/";
const GITHUB = "https://github.com/franciscoporta";
const CV = `${process.env.PUBLIC_URL}/CV-Francisco-Porta.pdf`;

const pad = (n) => String(n + 1).padStart(2, "0");

function App() {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lenisRef = useRef(null);

  // Smooth, inertial scrolling (Lenis)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 1,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let frameId;
    const raf = (time) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    };
    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = ["hero", "about", "skills", "projects", "contact"];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -70, duration: 1.4 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
    setMobileMenuOpen(false);
  };

  const navigationItems = [
    { id: "about", label: t("navigation.about") },
    { id: "skills", label: t("navigation.skills") },
    { id: "projects", label: t("navigation.projects") },
    { id: "contact", label: t("navigation.contact") },
  ];

  const aboutBlocks = [
    {
      title: t("about.mission.title"),
      text: t("about.mission.description"),
    },
    {
      title: t("about.approach.title"),
      text: t("about.approach.description"),
    },
    {
      title: t("about.passion.title"),
      text: t("about.passion.description"),
    },
  ];

  const values = [
    {
      title: t("about.values.communication.title"),
      description: t("about.values.communication.description"),
    },
    {
      title: t("about.values.codeQuality.title"),
      description: t("about.values.codeQuality.description"),
    },
    {
      title: t("about.values.growth.title"),
      description: t("about.values.growth.description"),
    },
  ];

  const skills = [
    {
      name: t("skills.react.name"),
      description: t("skills.react.description"),
    },
    {
      name: t("skills.javascript.name"),
      description: t("skills.javascript.description"),
    },
    {
      name: t("skills.nodejs.name"),
      description: t("skills.nodejs.description"),
    },
    {
      name: t("skills.database.name"),
      description: t("skills.database.description"),
    },
    {
      name: t("skills.tools.name"),
      description: t("skills.tools.description"),
    },
    {
      name: t("skills.ai.name"),
      description: t("skills.ai.description"),
    },
    {
      name: t("skills.reliability.name"),
      description: t("skills.reliability.description"),
    },
  ];

  const projects = [
    {
      title: t("projects.earthAmbiental.title"),
      description: t("projects.earthAmbiental.description"),
      image: earthAmbiental,
      tags: ["React", "Next.js", "CSS"],
      demo: "https://www.earthambiental.com/",
    },
    {
      title: t("projects.argutti.title"),
      description: t("projects.argutti.description"),
      image: arguttiImg,
      tags: ["Web", "Responsive", "SEO"],
      demo: "https://www.metalurgicaargutti.com.ar/",
    },
    {
      title: t("projects.taller.title"),
      description: t("projects.taller.description"),
      image: tallerImg,
      tags: ["Flutter", "NestJS", "PostgreSQL"],
      phone: true,
    },
  ];

  const [nameFirst, ...nameParts] = t("hero.creative").split(" ");
  const nameRest = nameParts.join(" ");

  const tickerItems = [
    "React",
    "Next.js",
    "TypeScript",
    "NestJS",
    "PostgreSQL",
    "Redis",
    "Kafka",
    "Docker",
    "LLMs + RAG",
    "Python",
  ];

  const handleContactEmail = () => {
    window.location.href = `mailto:${EMAIL}?subject=Hablemos de tu proyecto&body=Hola Francisco, me interesa hablar sobre un proyecto contigo.`;
  };

  return (
    <div className="portfolio">
      {/* Navigation */}
      <header className="navbar">
        <div className="nav-container">
          <div className="nav-content">
            <button className="logo" onClick={() => scrollToSection("hero")}>
              <span className="logo-juan">Francisco</span>
              <span className="logo-dev">Porta</span>
            </button>

            <nav className={`nav-links ${mobileMenuOpen ? "mobile-open" : ""}`}>
              {navigationItems.map((section, index) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`nav-link ${
                    activeSection === section.id ? "active" : ""
                  }`}
                >
                  <span className="nav-num">{pad(index)}</span>
                  {section.label}
                </button>
              ))}
              <LanguageSelector />
            </nav>

            <button
              className="mobile-menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              <svg
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="hero" className="hero-section">
        <div className="hero-container">
          <div className={`hero-grid ${isVisible ? "visible" : ""}`}>
            <div className="hero-text">
              <p className="eyebrow">[ {t("hero.subtitle")} ]</p>
              <h1 className="main-title">
                <span className="t-fill">{nameFirst}</span>{" "}
                <span className="t-outline">{nameRest}</span>
                <span className="dot">.</span>
              </h1>
              <p className="hero-description">{t("hero.description")}</p>

              <div className="hero-buttons">
                <button className="btn-primary" onClick={handleContactEmail}>
                  {t("hero.buttons.letsTalk")}
                  <span aria-hidden="true">→</span>
                </button>
                <a
                  className="btn-secondary"
                  href={CV}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("hero.buttons.myCV")}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className="social-links">
                <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
                <a href={`mailto:${EMAIL}`}>Email ↗</a>
              </div>
            </div>

            <figure className="hero-photo">
              <img src={profile} alt="Francisco Porta" />
            </figure>
          </div>
        </div>
      </section>

      {/* Ticker */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div className="ticker-group" key={copy}>
              {tickerItems.map((item) => (
                <span className="ticker-item" key={`${copy}-${item}`}>
                  {item}
                  <span className="ticker-star">✳</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* About */}
      <section id="about" className="about-section">
        <div className="about-container">
          <div className="section-layout">
            <div className="section-side">
              <span className="section-num">
                [ 01 / {t("navigation.about")} ]
              </span>
              <h2 className="section-title">
                {t("about.title")}
                <span className="dot">.</span>
              </h2>
              <p className="section-description">{t("about.subtitle")}</p>

              <div className="stats">
                <div className="stat">
                  <div className="stat-number">5+</div>
                  <div className="stat-label">{t("about.stats.years")}</div>
                </div>
              </div>
            </div>

            <div className="section-main">
              {aboutBlocks.map((block) => (
                <article key={block.title} className="about-block">
                  <h3>{block.title}</h3>
                  <p>{block.text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="values-section">
            <h3 className="values-title">{t("about.values.title")}</h3>
            <div className="values-grid">
              {values.map((value, index) => (
                <div key={value.title} className="value-item">
                  <span className="value-num">{pad(index)}</span>
                  <h4>{value.title}</h4>
                  <p>{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="skills-section">
        <div className="skills-container">
          <div className="section-layout skills-layout">
            <div className="section-side">
              <span className="section-num">
                [ 02 / {t("navigation.skills")} ]
              </span>
              <h2 className="section-title">
                {t("skills.title")}
                <span className="dot">.</span>
              </h2>
              <p className="section-description">{t("skills.subtitle")}</p>
            </div>

            <ul className="skills-list">
              {skills.map((skill, index) => (
                <li key={skill.name} className="skill-row">
                  <span className="skill-index">{pad(index)}</span>
                  <h3>{skill.name}</h3>
                  <p>{skill.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="projects-section">
        <div className="projects-container">
          <div className="section-header">
            <span className="section-num">
              [ 03 / {t("navigation.projects")} ]
            </span>
            <h2 className="section-title">
              {t("projects.title")}
              <span className="dot">.</span>
            </h2>
            <p className="section-description">{t("projects.subtitle")}</p>
          </div>

          <div className="projects-list">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className={`project-row ${index % 2 === 1 ? "reverse" : ""}`}
              >
                {project.demo ? (
                  <a
                    className="project-image"
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={project.title}
                  >
                    <img src={project.image} alt={project.title} />
                  </a>
                ) : (
                  <div
                    className={`project-image ${project.phone ? "phone" : ""}`}
                  >
                    <img src={project.image} alt={project.title} />
                  </div>
                )}

                <div className="project-content">
                  <div className="project-meta">
                    <span className="project-index">{pad(index)}</span>
                  </div>
                  <h3>
                    {project.title.split(" ").map((word) => (
                      <span key={word} className="title-line">
                        {word}
                      </span>
                    ))}
                  </h3>
                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.demo && (
                    <a
                      className="project-link"
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t("projects.visit")} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact-section">
        <div className="contact-container">
          <span className="section-num">[ 04 / {t("navigation.contact")} ]</span>
          <h2 className="contact-title">{t("contact.title")}</h2>
          <p className="section-description">{t("contact.subtitle")}</p>

          <a className="contact-mail" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>

          <div className="contact-buttons">
            <a
              className="contact-btn"
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              className="contact-btn"
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          {t("footer.copyright", { year: new Date().getFullYear() })}
        </p>
      </footer>
    </div>
  );
}

export default App;
