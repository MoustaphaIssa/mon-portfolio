import { useState, useEffect, useRef } from "react";

const NAV_ITEMS = ["Accueil", "À propos", "Expérience", "Projets", "Stack", "Contact"];

const EXPERIENCES = [
 /* {
    id: 1,
    company: "Klanik / ProBTP — Mission STELLA",
    role: "Développeur Java · Consultant",
    type: "CDI",
    period: "Fév 2026 — Présent",
    location: "Cagnes-sur-Mer, PACA",
    description:
      "Mission de consulting chez ProBTP sur le projet STELLA (équipe Synchro). Synchronisation temps réel entre le système mainframe SYCA et le système moderne CLEFA via architecture event-driven (Kafka). Environnement SAFe/Agile.",
    stack: ["Java 8", "Spring", "Kafka", "PostgreSQL", "Angular 16/17", "Jenkins", "SonarQube", "GitLab"],
  },*/
  {
    id: 1,
    company: "Keepeek",
    role: "Développeur Java & Analyste Support",
    type: "CDI",
    period: "Nov 2024 — présent",
    location: "Paris, France",
    description:
      "Résolution d'incidents critiques en production pour des clients grands comptes (Dior, Guerlain, Stellantis, Orange, Système U, Airbus). Développement de scripts d'automatisation Java, et conception de solutions IA dont un système RAG pour réduire les allers-retours entre équipes.",
    stack: ["Java", "Spring Boot", "Quarkus", "Apache Kafka", "Azure", "MySQL", "Python", "LLM/RAG", "Angular 16/17", "Jenkins", "SonarQube", "GitLab"],
  },
  {
    id: 2,
    company: "Atos",
    role: "Alternant Développeur Full Stack",
    type: "Alternance",
    period: "Juil 2023 — Sep 2024",
    location: "Tours, France",
    description:
      "Développement de nouvelles fonctionnalités pour une plateforme SmartCity. Implémentation de modules de sécurité, gestion des droits d'accès, et migration d'applications legacy vers Spring Boot et Angular.",
    stack: ["Java", "Spring Boot", "Angular", "MongoDB", "GitLab", "Scrum"],
  },
  {
    id: 3,
    company: "Adias",
    role: "Développeur Java",
    type: "Alternance",
    period: "Oct 2021 — Juil 2022",
    location: "Nouakchott, Mauritanie",
    description:
      "Développement d'une plateforme de monitoring réseau temps réel : analyse et agrégation de logs provenant de routeurs et firewalls. Tableaux de bord et alertes automatisées pour la détection proactive d'incidents.",
    stack: ["Java", "Spring Boot", "Angular", "ELK Stack"],
  },
];

const PROJECTS = [
  {
    id: 1,
    name: "ImmunAlgo",
    tag: "IA · Santé",
    year: "2024",
    prize: "🏆 Prix Innovation Créa'Campus 2024",
    description:
      "Outil d'IA pour le diagnostic en immunothérapie. Modèle CNN pour l'analyse de données biologiques et aide à la décision clinique. Lauréat du concours d'innovation technologique Créa'Campus, Région Centre-Val de Loire.",
    stack: ["Python", "CNN", "Deep Learning", "Java", "FastAPI"],
    highlight: true,
  },
  {
    id: 2,
    name: "RAG Assistant — Keepeek",
    tag: "IA · SaaS",
    year: "2025",
    prize: null,
    description:
      "Système RAG permettant à l'équipe CSM d'interroger directement la base de connaissance avant de créer des tickets, réduisant ainsi significativement les allers-retours entre équipes.",
    stack: ["Python", "LLM", "RAG", "FastAPI", "ChromaDB"],
    highlight: false,
  },
  {
    id: 3,
    name: "Teyssir",
    tag: "E-commerce · Mobile",
    year: "2023",
    prize: null,
    description:
      "Application e-commerce cross-platform développée en Flutter, avec intégration de paiement mobile local. Projet entrepreneurial indépendant.",
    stack: ["Flutter", "Firebase", "Dart"],
    highlight: false,
  },
];

const STACK_ITEMS = [
  { cat: "Backend", items: ["Java 8 / 17+", "Spring Boot", "Spring Kafka", "Quarkus", "REST API", "JPA/Hibernate"] },
  { cat: "Messaging & EDA", items: ["Apache Kafka", "Event-Driven Architecture", "Microservices"] },
  { cat: "IA & Data", items: ["Python", "FastAPI", "LLM", "RAG", "Fine-tuning", "CNN"] },
  { cat: "Frontend", items: ["Angular 16/17", "React", "TypeScript", "JavaScript"] },
  { cat: "DevOps & Outils", items: ["Docker", "Kubernetes", "GitLab CI", "Jenkins", "SonarQube", "JUnit", "Mockito", "JaCoCo"] },
  { cat: "Bases de données", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  { cat: "Méthodo", items: ["SAFe Agile", "Scrum", "Kanban"] },
  { cat: "Cloud", items: ["AWS Lambda", "AWS S3", "Azure"] },
];

// Wrapper centré réutilisable
const W = ({ children, style = {} }) => (
  <div style={{ width: "100%", maxWidth: "960px", margin: "0 auto", padding: "0 24px", ...style }}>
    {children}
  </div>
);

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function AnimatedSection({ children, delay = 0 }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(20px)",
      transition: `opacity 0.55s ease ${delay}s, transform 0.55s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
}

function TypeWriter({ text, speed = 42 }) {
  const [displayed, setDisplayed] = useState("");
  const [blink, setBlink] = useState(true);
  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => { i++; setDisplayed(text.slice(0, i)); if (i >= text.length) clearInterval(iv); }, speed);
    const bi = setInterval(() => setBlink(b => !b), 530);
    return () => { clearInterval(iv); clearInterval(bi); };
  }, [text, speed]);
  return <span>{displayed}<span style={{ opacity: blink ? 1 : 0, color: "#2d7a4f" }}>|</span></span>;
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("Accueil");

  const sectionIds = {
    "Accueil": "accueil", "À propos": "a-propos",
    "Expérience": "experience", "Projets": "projets",
    "Stack": "stack", "Contact": "contact",
  };

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div style={{ fontFamily: "'Lora', Georgia, serif", background: "#fafaf8", color: "#1a1a1a", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #fafaf8; }
        ::-webkit-scrollbar-thumb { background: #2d7a4f55; border-radius: 2px; }
        .sans { font-family: 'Plus Jakarta Sans', sans-serif; }
        .nav-link {
          background: none; border: none; color: #666; cursor: pointer;
          font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.875rem;
          font-weight: 500; padding: 7px 14px; border-radius: 6px;
          transition: all 0.2s; letter-spacing: 0.01em;
        }
        .nav-link:hover { color: #1a1a1a; background: #f0f0ec; }
        .nav-link.active { color: #2d7a4f; font-weight: 600; }
        .exp-card {
          border: 1px solid #e8e8e2; border-radius: 14px;
          padding: 24px 28px; background: #fff; transition: all 0.25s;
        }
        .exp-card:hover { border-color: #c8ddd1; box-shadow: 0 4px 20px #2d7a4f0d; }
        .project-card {
          border: 1px solid #e8e8e2; border-radius: 14px;
          padding: 24px 28px; background: #fff; transition: all 0.25s;
        }
        .project-card:hover { border-color: #c8ddd1; box-shadow: 0 4px 20px #2d7a4f0d; }
        .project-card.highlight { border-color: #b8d8c4; background: linear-gradient(135deg, #fff 0%, #f4faf7 100%); }
        .pill {
          background: #f0f5f2; border: 1px solid #d4e8db; color: #2d6b45;
          padding: 4px 12px; border-radius: 100px; font-size: 0.75rem; font-weight: 600;
          font-family: 'Plus Jakarta Sans', sans-serif; display: inline-block; margin: 4px 4px 0 0;
        }
        .type-badge {
          font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.71rem;
          font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
          padding: 2px 9px; border-radius: 100px;
        }
        .type-cdi { background: #e8f5ee; color: #2d7a4f; border: 1px solid #b8d8c4; }
        .type-alternance { background: #eef2fa; color: #3a5fa0; border: 1px solid #bccbec; }
        .cta-btn {
          background: #2d7a4f; color: #fff; border: none; padding: 12px 28px;
          border-radius: 8px; font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.9rem; font-weight: 600; cursor: pointer; transition: all 0.2s;
        }
        .cta-btn:hover { background: #246040; transform: translateY(-1px); box-shadow: 0 5px 18px #2d7a4f30; }
        .outline-btn {
          background: transparent; color: #2d7a4f; border: 1.5px solid #a8cdb8;
          padding: 11px 24px; border-radius: 8px; font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.9rem; font-weight: 500; cursor: pointer; transition: all 0.2s;
        }
        .outline-btn:hover { border-color: #2d7a4f; background: #f0f8f4; }
        .skill-cat {
          background: #fff; border: 1px solid #e8e8e2; border-radius: 12px;
          padding: 18px 20px; transition: border-color 0.2s;
        }
        .skill-cat:hover { border-color: #c8ddd1; }
        .divider {
          height: 1px; background: linear-gradient(90deg, transparent, #e0e0d8, transparent);
          margin: 0 auto; width: 60%;
        }
        .info-card {
          background: #fff; border: 1px solid #e8e8e2; border-radius: 12px;
          padding: 14px 18px; display: flex; gap: 14px; align-items: center;
        }
        .dot-alive {
          width: 7px; height: 7px; background: #2d7a4f; border-radius: 50%;
          display: inline-block; animation: breathe 2.4s ease-in-out infinite;
        }
        @keyframes breathe {
          0%, 100% { opacity: 1; } 50% { opacity: 0.5; }
        }
        .section-title-container {
          text-align: center;
          margin-bottom: 36px;
        }
        .section-subtitle {
          font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.75rem; 
          font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; 
          color: #2d7a4f; margin-bottom: 12px; display: block;
        }
        .section-title {
          font-family: 'Lora', serif; font-weight: 600; 
          font-size: clamp(1.8rem, 3vw, 2.4rem); line-height: 1.2; color: #1a1a1a;
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(250,250,248,0.93)", backdropFilter: "blur(16px)",
        borderBottom: "1px solid #e8e8e2",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 24px", height: "58px",
      }}>
        <div style={{ fontFamily: "'Lora', serif", fontWeight: 600, fontSize: "1rem", color: "#1a1a1a" }}>
          M. <span style={{ color: "#2d7a4f" }}>Issa</span>
        </div>
        <div style={{ display: "flex", gap: "2px" }}>
          {NAV_ITEMS.map(item => (
            <button key={item} className={`nav-link ${activeSection === item ? "active" : ""}`}
              onClick={() => { scrollTo(sectionIds[item]); setActiveSection(item); }}>
              {item}
            </button>
          ))}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="accueil" style={{
        minHeight: "85vh", display: "flex", alignItems: "center", justifyContent: "center",
        background: "linear-gradient(160deg, #fafaf8 0%, #f2f8f5 100%)",
        padding: "80px 0 40px 0", textAlign: "center"
      }}>
        <W>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: "24px" }}>
            <span className="dot-alive" />
            <span className="sans" style={{ color: "#2d7a4f", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Disponible · CDI & Freelance (Portage Salarial)
            </span>
          </div>

          <h1 style={{
            fontFamily: "'Lora', serif", fontWeight: 600,
            fontSize: "clamp(2.6rem, 5.5vw, 4.2rem)",
            lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: "18px", color: "#111",
          }}>
            Mohamed El<br />
            Moustafa <em style={{ color: "#2d7a4f", fontStyle: "italic" }}>Issa</em>
          </h1>

          <p className="sans" style={{ fontSize: "1.1rem", color: "#444", fontWeight: 500, marginBottom: "16px", lineHeight: 1.5 }}>
            <TypeWriter text="Ingénieur Java · Architecture événementielle · IA générative" speed={38} />
          </p>

          <p style={{ fontSize: "1rem", color: "#666", maxWidth: "640px", margin: "0 auto 36px auto", lineHeight: 1.85 }}>
            Ingénieur en informatique diplômé de Polytech Tours (option IA), avec plus de 3 ans d'expérience
            dans l'écosystème Java/Spring, les architectures Kafka et les solutions IA générative (RAG, LLM, fine-tuning).
          </p>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
            <button className="cta-btn" onClick={() => scrollTo("contact")}>Me contacter</button>
            <button className="outline-btn" onClick={() => scrollTo("experience")}>Mon parcours</button>
            <a href="https://www.linkedin.com/in/mohamed-el-moustafa-issa" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
              <button className="outline-btn">LinkedIn ↗</button>
            </a>
          </div>

          <div style={{ marginTop: "64px", display: "flex", gap: "48px", flexWrap: "wrap", justifyContent: "center" }}>
            {[["3+", "ans d'expérience"], ["Grands comptes", "Dior, Stellantis, Orange…"], ["Paris", "Île-de-France · Remote ok"]].map(([val, label]) => (
              <div key={label}>
                <div style={{ fontFamily: "'Lora', serif", fontSize: "2.2rem", fontWeight: 600, color: "#2d7a4f", lineHeight: 1 }}>{val}</div>
                <div className="sans" style={{ fontSize: "0.8rem", color: "#888", marginTop: "8px", fontWeight: 500 }}>{label}</div>
              </div>
            ))}
          </div>
        </W>
      </section>

      <div className="divider" />

      {/* ── À PROPOS ── */}
      <section id="a-propos" style={{ padding: "56px 0" }}>
        <W>
          <AnimatedSection>
            <div className="section-title-container">
              <span className="section-subtitle">À propos</span>
              <h2 className="section-title">
                Java & IA, <em style={{ color: "#2d7a4f" }}>au service des systèmes critiques.</em>
              </h2>
            </div>
            
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "48px", alignItems: "center" }}>
              <div>
                <p style={{ color: "#555", lineHeight: 1.85, marginBottom: "16px", fontSize: "1rem" }}>
                  Ingénieur logiciel passionné par les systèmes distribués et les architectures événementielles.
                  J'interviens sur des projets de modernisation SI, d'intégration Kafka, et de développement
                  backend Java pour des environnements exigeants.
                </p>
                <p style={{ color: "#555", lineHeight: 1.85, fontSize: "1rem" }}>
                  Mon profil allie expertise technique Java/Spring, expérience en production sur des grands comptes
                  (Dior, Guerlain, Stellantis, Orange, Airbus), et une vraie appétence pour l'IA — RAG, LLM, fine-tuning —
                  que je mets concrètement au service de la productivité des équipes.
                </p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  { icon: "🎓", title: "Formation", desc: "Ingénieur Polytech Tours, option IA · 2024" },
                  { icon: "📍", title: "Localisation", desc: "Paris (Île-de-France) · Remote accepté" },
                  { icon: "🌍", title: "Langues", desc: "Français · Arabe · Anglais" },
                  { icon: "💼", title: "Disponibilité", desc: "CDI ou Freelance (portage salarial)" },
                ].map(({ icon, title, desc }) => (
                  <div key={title} className="info-card">
                    <span style={{ fontSize: "1.3rem" }}>{icon}</span>
                    <div>
                      <div className="sans" style={{ fontWeight: 600, fontSize: "0.9rem", color: "#222", marginBottom: "2px" }}>{title}</div>
                      <div className="sans" style={{ color: "#777", fontSize: "0.85rem" }}>{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </W>
      </section>

      <div className="divider" />

      {/* ── EXPÉRIENCE ── */}
      <section id="experience" style={{ padding: "56px 0" }}>
        <W>
          <AnimatedSection>
            <div className="section-title-container">
              <span className="section-subtitle">Parcours professionnel</span>
              <h2 className="section-title">Expériences</h2>
            </div>
          </AnimatedSection>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {EXPERIENCES.map((exp, i) => (
              <AnimatedSection key={exp.id} delay={i * 0.07}>
                <div className="exp-card">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "10px", marginBottom: "12px" }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                        <h3 className="sans" style={{ fontSize: "1.1rem", fontWeight: 700, color: "#111" }}>{exp.company}</h3>
                        <span className={`type-badge type-${exp.type.toLowerCase()}`}>{exp.type}</span>
                      </div>
                      <div className="sans" style={{ color: "#2d7a4f", fontWeight: 600, fontSize: "0.9rem" }}>{exp.role}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div className="sans" style={{ fontSize: "0.85rem", color: "#777", fontWeight: 600 }}>{exp.period}</div>
                      <div className="sans" style={{ fontSize: "0.8rem", color: "#aaa", marginTop: "2px" }}>{exp.location}</div>
                    </div>
                  </div>
                  <p style={{ color: "#666", lineHeight: 1.75, fontSize: "0.95rem", marginBottom: "16px" }}>{exp.description}</p>
                  <div>{exp.stack.map(s => <span key={s} className="pill">{s}</span>)}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </W>
      </section>

      <div className="divider" />

      {/* ── PROJETS ── */}
      <section id="projets" style={{ padding: "56px 0" }}>
        <W>
          <AnimatedSection>
            <div className="section-title-container">
              <span className="section-subtitle">Réalisations</span>
              <h2 className="section-title">Projets sélectionnés</h2>
            </div>
          </AnimatedSection>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {PROJECTS.map((p, i) => (
              <AnimatedSection key={p.id} delay={i * 0.08}>
                <div className={`project-card ${p.highlight ? "highlight" : ""}`}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span className="sans" style={{
                        background: "#f5f5f0", border: "1px solid #e0e0d8", color: "#666",
                        padding: "3px 12px", borderRadius: "100px", fontSize: "0.75rem", fontWeight: 600,
                      }}>{p.tag}</span>
                      <span className="sans" style={{ color: "#aaa", fontSize: "0.8rem", fontWeight: 500 }}>{p.year}</span>
                    </div>
                    {p.highlight && (
                      <span className="sans" style={{
                        background: "#e8f5ee", border: "1px solid #b8d8c4", color: "#2d7a4f",
                        padding: "3px 12px", borderRadius: "100px", fontSize: "0.75rem", fontWeight: 700,
                        textTransform: "uppercase", letterSpacing: "0.05em",
                      }}>Projet phare</span>
                    )}
                  </div>

                  <h3 style={{ fontFamily: "'Lora', serif", fontSize: "1.3rem", fontWeight: 600, marginBottom: "8px", color: "#111" }}>
                    {p.name}
                  </h3>

                  {p.prize && (
                    <div className="sans" style={{ marginBottom: "12px", fontSize: "0.85rem", color: "#2d7a4f", fontWeight: 600 }}>
                      {p.prize}
                    </div>
                  )}

                  <p style={{ color: "#666", lineHeight: 1.75, fontSize: "0.95rem", marginBottom: "18px" }}>{p.description}</p>
                  <div>{p.stack.map(s => <span key={s} className="pill">{s}</span>)}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </W>
      </section>

      <div className="divider" />

      {/* ── STACK ── */}
      <section id="stack" style={{ padding: "56px 0" }}>
        <W>
          <AnimatedSection>
            <div className="section-title-container">
              <span className="section-subtitle">Compétences</span>
              <h2 className="section-title">Stack technique</h2>
            </div>
          </AnimatedSection>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px" }}>
            {STACK_ITEMS.map((cat, i) => (
              <AnimatedSection key={cat.cat} delay={i * 0.06}>
                <div className="skill-cat">
                  <div className="sans" style={{ color: "#2d7a4f", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "14px" }}>
                    {cat.cat}
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                    {cat.items.map(item => <span key={item} className="pill">{item}</span>)}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </W>
      </section>

      <div className="divider" />

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "56px 0 80px" }}>
        <W style={{ maxWidth: "680px" }}>
          <AnimatedSection>
            <div className="section-title-container">
              <span className="section-subtitle">Contact</span>
              <h2 className="section-title">
                Parlons de votre <em style={{ color: "#2d7a4f" }}>projet</em>
              </h2>
            </div>
            
            <p className="sans" style={{ color: "#666", lineHeight: 1.85, fontSize: "1rem", marginBottom: "40px", textAlign: "center" }}>
              Disponible immédiatement pour des missions en CDI ou en freelance (portage salarial).
              Backend Java, modernisation SI, architecture Kafka, IA générative. Île-de-France, Lille et remote.
            </p>

            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", marginBottom: "36px" }}>
              <a href="mailto:mostaphamedali17@gmail.com" style={{ textDecoration: "none" }}>
                <button className="cta-btn">Envoyer un mail</button>
              </a>
              <a href="https://www.linkedin.com/in/mohamed-el-moustafa-issa" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                <button className="outline-btn">LinkedIn ↗</button>
              </a>
              <a href="https://www.malt.fr/profile/mohamedelmoustafaissa" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                <button className="outline-btn">Malt ↗</button>
              </a>
            </div>

            <div style={{
              background: "#fff", border: "1px solid #e0ece5", borderRadius: "12px",
              padding: "24px 32px", display: "flex", alignItems: "center", gap: "32px",
              flexWrap: "wrap", justifyContent: "center",
            }}>
              {[
                ["TJM freelance", "380 €/jour", true],
                ["Disponibilité", "Immédiate", false],
                ["Format", "CDI · Freelance (Portage Salarial)", false],
              ].map(([label, val, isGreen], idx) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: "32px" }}>
                  {idx > 0 && <div style={{ width: "1px", height: "40px", background: "#e8e8e2" }} />}
                  <div style={{ textAlign: "center" }}>
                    <div className="sans" style={{ fontSize: "0.75rem", color: "#999", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "4px" }}>{label}</div>
                    <div style={{ fontFamily: isGreen ? "'Lora', serif" : "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: isGreen ? "1.2rem" : "1rem", color: isGreen ? "#2d7a4f" : "#333" }}>{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </W>
      </section>

      {/* FOOTER */}
      <footer style={{
        borderTop: "1px solid #e8e8e2", padding: "24px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        flexWrap: "wrap", gap: "10px", background: "#fff",
      }}>
        <span style={{ fontFamily: "'Lora', serif", fontWeight: 600, color: "#aaa" }}>
          M. <span style={{ color: "#b8d8c4" }}>Issa</span>
        </span>
        <span className="sans" style={{ color: "#aaa", fontSize: "0.85rem" }}>
          © 2026 · Ingénieur Java & IA · Paris - Île-de-France
        </span>
      </footer>
    </div>
  );
}