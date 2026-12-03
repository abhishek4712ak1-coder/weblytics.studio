import { useEffect, useState } from "react";
import {
  ArrowRight, BarChart3, Bot, Check, ChevronDown, Code2, Mail,
  Menu, MessageCircle, Send, ShieldCheck, Sparkles, Target,
  Users, Zap, X, Sun, Moon,
} from "lucide-react";
import { FaInstagram, FaYoutube, FaGithub } from "react-icons/fa";
import { Link, Routes, Route, useParams } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const WHATSAPP_NUMBER = 8755720396;
const CONTACT_EMAIL = "team.weblytics@outlook.com";
const INSTAGRAM_URL = "https://www.instagram.com/team.weblytics/";
const YOUTUBE_URL = "https://www.youtube.com/@team.weblytics/";
const GITHUB_URL = "https://github.com/";
const THEME_KEY = "weblytics_theme";
const NAV = ["home", "services", "about", "projects", "contact"];

const fallbackServices = [
  { _id: "f-web", title: "Web Development", slug: "web-development",
    description: "Fast, responsive websites and web apps for businesses, startups, colleges and creators.",
    features: ["Business Websites", "MERN Applications", "Portfolio Websites", "Admin Dashboards", "Responsive Design"], status: "Active" },
  { _id: "f-ai", title: "AI & Automation", slug: "ai-automation",
    description: "AI-powered workflows that remove repetitive work and help your business move faster.",
    features: ["AI Integrations", "Workflow Automation", "Content Automation", "Chatbots", "API Integrations"], status: "Active" },
  { _id: "f-data", title: "Data Analytics", slug: "data-analytics",
    description: "Turn raw data into dashboards, reports and insights that support better decisions.",
    features: ["Data Cleaning", "Interactive Dashboards", "Business Reports", "Data Visualization", "Performance Analysis"], status: "Active" },
];



const benefits = [
  { icon: <Target size={22} />, title: "Business focused", description: "We build around your goals, not around unnecessary complexity." },
  { icon: <Sparkles size={22} />, title: "Modern stack", description: "Scalable architecture and current tools for reliable products." },
  { icon: <ShieldCheck size={22} />, title: "Reliable by design", description: "Security, responsiveness and maintainability from day one." },
  { icon: <Users size={22} />, title: "Personal support", description: "Work directly with a small team that knows your project." },
];

const scrollToSection = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

const getWhatsAppUrl = (msg = "Hello Weblytics Studio, I would like to discuss a project.") =>
  !WHATSAPP_NUMBER || WHATSAPP_NUMBER === "YOUR_WHATSAPP_NUMBER"
    ? null
    : `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

const themes = {
  dark: {
    bg: "#070b17", bg2: "#0b1122", card: "rgba(255,255,255,0.045)", cardHover: "rgba(255,255,255,0.08)",
    border: "rgba(255,255,255,0.09)", text: "#f4f6fb", muted: "#a3adc2", dim: "#6b7690",
    accent: "#8b8cff", accentSoft: "rgba(139,140,255,0.14)", success: "#34d399", successSoft: "rgba(52,211,153,0.14)",
    danger: "#f87171", dangerSoft: "rgba(248,113,113,0.14)", input: "rgba(255,255,255,0.05)",
    nav: "rgba(7,11,23,0.72)", shadow: "0 20px 50px rgba(0,0,0,0.45)",
    glowA: "rgba(99,102,241,0.35)", glowB: "rgba(6,182,212,0.22)",
  },
  light: {
    bg: "#f6f7fc", bg2: "#eef0fa", card: "rgba(255,255,255,0.75)", cardHover: "#ffffff",
    border: "rgba(15,23,42,0.08)", text: "#0f172a", muted: "#506079", dim: "#8a94ab",
    accent: "#4f46e5", accentSoft: "rgba(79,70,229,0.1)", success: "#059669", successSoft: "rgba(5,150,105,0.1)",
    danger: "#dc2626", dangerSoft: "rgba(220,38,38,0.08)", input: "rgba(255,255,255,0.9)",
    nav: "rgba(246,247,252,0.78)", shadow: "0 20px 50px rgba(79,70,229,0.12)",
    glowA: "rgba(99,102,241,0.22)", glowB: "rgba(6,182,212,0.16)",
  },
};

const GRAD = "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)";
const gradText = { background: GRAD, WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" };

/* Hover helper so inline styles can still react to the pointer */
function Hover({ as: Tag = "div", base, hover, children, ...rest }) {
  const [on, setOn] = useState(false);
  return (
    <Tag {...rest} style={{ ...base, ...(on ? hover : null) }}
      onMouseEnter={() => setOn(true)} onMouseLeave={() => setOn(false)}>
      {children}
    </Tag>
  );
}



function ProjectDetails() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) || "dark";
    } catch {
      return "dark";
    }
  });

  const c = themes[theme] || themes.dark;

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch { /* Ignore unavailable browser storage. */ }
  };

  useEffect(() => {
    let mounted = true;

    const loadProject = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/projects/${encodeURIComponent(slug)}`
        );
        const data = await response.json();

        if (!response.ok || !data.success || !data.project) {
          throw new Error(data.message || "Project not found.");
        }

        if (mounted) setProject(data.project);
      } catch (err) {
        if (mounted) {
          setError(err.message || "Unable to load this project.");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadProject();

    return () => {
      mounted = false;
    };
  }, [slug]);

  const page = {
    minHeight: "100vh",
    background: c.bg,
    color: c.text,
    fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
    padding: "24px 20px 80px",
    transition: "background .25s ease, color .25s ease",
  };

  const container = {
    width: "100%",
    maxWidth: 1120,
    margin: "0 auto",
  };

  const panel = {
    background: c.card,
    border: `1px solid ${c.border}`,
    borderRadius: 22,
    padding: "clamp(20px, 4vw, 32px)",
    boxShadow: c.shadow,
    backdropFilter: "blur(16px)",
  };

  const primaryButton = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    background: "linear-gradient(135deg,#6366f1,#8b5cf6,#06b6d4)",
    color: "#fff",
    padding: "13px 20px",
    borderRadius: 12,
    textDecoration: "none",
    fontWeight: 700,
    fontSize: 14,
    border: "none",
  };

  const secondaryButton = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    background: c.card,
    color: c.text,
    padding: "13px 20px",
    borderRadius: 12,
    textDecoration: "none",
    fontWeight: 700,
    fontSize: 14,
    border: `1px solid ${c.border}`,
  };

  const linkStyle = {
    color: c.accent,
    textDecoration: "none",
    fontWeight: 700,
    fontSize: 14,
  };

  const headingStyle = {
    fontSize: 22,
    fontWeight: 750,
    letterSpacing: "-0.025em",
    margin: "0 0 16px",
  };

  if (loading || error || !project) {
    return (
      <main style={page}>
        <div style={container}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 65,
          }}>
            <Link to="/" style={linkStyle}>← Weblytics Studio</Link>
            <button onClick={toggleTheme} style={secondaryButton}>
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              {theme === "dark" ? "Light mode" : "Dark mode"}
            </button>
          </div>

          <div style={{ ...panel, textAlign: "center", padding: 45 }}>
            {loading ? (
              <>
                <Sparkles size={30} color={c.accent} />
                <h2>Loading project details...</h2>
                <p style={{ color: c.muted }}>Please wait a moment.</p>
              </>
            ) : (
              <>
                <h1 style={{ fontSize: 30 }}>Project not found</h1>
                <p style={{ color: c.muted }}>{error || "This project is unavailable."}</p>
                <Link to="/#projects" style={linkStyle}>← Return to Projects</Link>
              </>
            )}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main style={page}>
      <div style={container}>
        <nav style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 15,
          marginBottom: 65,
        }}>
          <Link to="/" style={{
            color: c.text,
            textDecoration: "none",
            fontWeight: 800,
            fontSize: 19,
            letterSpacing: "-0.04em",
          }}>
            Weblytics<span style={{ color: c.accent }}> Studio.</span>
          </Link>

          <button onClick={toggleTheme} style={secondaryButton}>
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
        </nav>

        <Link to="/#projects" style={linkStyle}>
          ← Back to all projects
        </Link>

        <header style={{
          padding: "45px 0 35px",
          position: "relative",
        }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 14px",
            borderRadius: 30,
            background: c.accentSoft,
            border: `1px solid ${c.border}`,
            color: c.accent,
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: ".04em",
          }}>
            <Sparkles size={14} />
            {(project.category || "PROJECT").toUpperCase()}
            {project.featured ? " · FEATURED" : ""}
          </div>

          <h1 style={{
            fontSize: "clamp(38px, 7vw, 68px)",
            lineHeight: 1.06,
            letterSpacing: "-0.055em",
            fontWeight: 850,
            margin: "22px 0 18px",
            maxWidth: 900,
          }}>
            {project.title}
          </h1>

          <p style={{
            color: c.muted,
            fontSize: "clamp(16px, 2vw, 19px)",
            lineHeight: 1.8,
            maxWidth: 780,
            margin: 0,
          }}>
            {project.shortDescription || project.description}
          </p>

          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            marginTop: 28,
          }}>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank"
                rel="noopener noreferrer" style={primaryButton}>
                Live Demo <ArrowRight size={17} />
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank"
                rel="noopener noreferrer" style={secondaryButton}>
                <FaGithub size={17} /> Source Code
              </a>
            )}
          </div>
        </header>

        {project.imageUrl ? (
          <div style={{
            padding: 9,
            borderRadius: 25,
            border: `1px solid ${c.border}`,
            background: c.card,
            marginBottom: 32,
            boxShadow: c.shadow,
          }}>
            <img
              src={project.imageUrl}
              alt={`${project.title} preview`}
              style={{
                display: "block",
                width: "100%",
                maxHeight: 540,
                objectFit: "cover",
                borderRadius: 18,
              }}
            />
          </div>
        ) : (
          <div style={{
            ...panel,
            minHeight: 220,
            display: "grid",
            placeItems: "center",
            marginBottom: 32,
            color: c.accent,
          }}>
            <Code2 size={60} />
          </div>
        )}

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))",
          gap: 22,
          alignItems: "stretch",
        }}>
          <section style={panel}>
            <span style={{
              color: c.accent,
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: ".12em",
            }}>
              OVERVIEW
            </span>
            <h2 style={headingStyle}>About this project</h2>
            <p style={{
              color: c.muted,
              fontSize: 15,
              lineHeight: 1.9,
              whiteSpace: "pre-line",
              margin: 0,
            }}>
              {project.description || project.shortDescription || "Project overview coming soon."}
            </p>
          </section>

          {Array.isArray(project.features) && project.features.length > 0 && (
            <section style={panel}>
              <span style={{
                color: c.accent,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: ".12em",
              }}>
                WHAT IT OFFERS
              </span>
              <h2 style={headingStyle}>Key Features</h2>
              <ul style={{
                padding: 0,
                margin: 0,
                listStyle: "none",
                display: "grid",
                gap: 13,
              }}>
                {project.features.map((feature, index) => (
                  <li key={`${feature}-${index}`} style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 11,
                    color: c.muted,
                    fontSize: 14,
                    lineHeight: 1.6,
                  }}>
                    <span style={{
                      color: c.success,
                      flexShrink: 0,
                      marginTop: 2,
                    }}>
                      <Check size={17} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {Array.isArray(project.technologies) && project.technologies.length > 0 && (
          <section style={{ ...panel, marginTop: 22 }}>
            <span style={{
              color: c.accent,
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: ".12em",
            }}>
              BUILT WITH
            </span>
            <h2 style={headingStyle}>Technologies Used</h2>
            <div style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
            }}>
              {project.technologies.map((technology, index) => (
                <span key={`${technology}-${index}`} style={{
                  padding: "9px 15px",
                  borderRadius: 30,
                  background: c.accentSoft,
                  border: `1px solid ${c.border}`,
                  color: c.accent,
                  fontSize: 13,
                  fontWeight: 650,
                }}>
                  {technology}
                </span>
              ))}
            </div>
          </section>
        )}

        <footer style={{
          marginTop: 55,
          paddingTop: 25,
          borderTop: `1px solid ${c.border}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 15,
        }}>
          <Link to="/#projects" style={linkStyle}>
            ← Explore more projects
          </Link>
          <span style={{ color: c.dim, fontSize: 12 }}>
            Built with Weblytics Studio
          </span>
        </footer>
      </div>
    </main>
  );
}

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [services, setServices] = useState(fallbackServices);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [servicesError, setServicesError] = useState("");
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [formStatus, setFormStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem(THEME_KEY) || "dark"; } catch { return "dark"; }
  });
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);

  const c = themes[theme];
  const isMobile = w < 700;
  const isTablet = w < 1000;

  useEffect(() => {
    const onResize = () => {
      const nextWidth = window.innerWidth;
      setW(nextWidth);
      if (nextWidth >= 1000) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);



  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch { /* Ignore unavailable browser storage. */ }
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setServicesLoading(true);
        const res = await fetch(`${API_URL}/services`);
        const data = await res.json();
        if (!res.ok) throw new Error(data?.message || "Failed to load services.");
        const list = (Array.isArray(data) ? data : data.services || []).filter(
          (s) => s.status === undefined || String(s.status).toLowerCase() === "active"
        );
        if (mounted && list.length) setServices(list);
      } catch (e) {
        console.error("Services loading error:", e);
        if (mounted) setServicesError("Showing our standard services. Live data is temporarily unavailable.");
      } finally {
        if (mounted) setServicesLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        setProjectsLoading(true);
        setProjectsError("");

        const res = await fetch(`${API_URL}/projects`);
        const data = await res.json();

        if (!res.ok || data.success === false) {
          throw new Error(data?.message || "Failed to load projects.");
        }

        const list = Array.isArray(data) ? data : data.projects || [];

        if (mounted) {
          setProjects(list);
        }
      } catch (error) {
        console.error("Projects loading error:", error);
        if (mounted) {
          setProjectsError("Our projects are temporarily unavailable. Please check back soon.");
        }
      } finally {
        if (mounted) {
          setProjectsLoading(false);
        }
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const getServiceIcon = (s) => {
    const k = (s?.slug || s?.title || "").toLowerCase();
    if (k.includes("ai") || k.includes("automation")) return <Bot size={26} />;
    if (k.includes("data") || k.includes("analytics")) return <BarChart3 size={26} />;
    return <Code2 size={26} />;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (formStatus.message) setFormStatus({ type: "", message: "" });
  };

  const handleServiceSelect = (s) => {
    setFormData((p) => ({ ...p, service: typeof s === "string" ? s : s?.title || "" }));
    scrollToSection("contact");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = (message) => setFormStatus({ type: "error", message });
    if (!formData.name.trim()) return err("Please enter your name.");
    if (!formData.email.trim()) return err("Please enter your email.");
    if (!formData.service.trim()) return err("Please select a service.");
    if (!formData.message.trim()) return err("Please enter your project details.");
    try {
      setSubmitting(true);
      const res = await fetch(`${API_URL}/leads`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Unable to submit your enquiry.");
      setFormStatus({ type: "success", message: "Thank you! Your enquiry was sent. We will contact you soon." });
      setFormData({ name: "", email: "", phone: "", service: "", message: "" });
    } catch (error) {
      console.error("Lead submission error:", error);
      err(error.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const openWhatsApp = () => {
    const url = getWhatsAppUrl();
    if (url) window.open(url, "_blank", "noopener,noreferrer");
    else scrollToSection("contact");
  };

  const go = (id) => { setMenuOpen(false); scrollToSection(id); };


  /* ---------- shared styles ---------- */
  const pad = isMobile ? "64px 18px" : isTablet ? "80px 28px" : "104px 32px";
  const wrap = { maxWidth: 1180, margin: "0 auto" };
  const glass = {
    background: c.card, border: `1px solid ${c.border}`, borderRadius: 24,
    backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", boxShadow: c.shadow,
  };
  const cardHover = { background: c.cardHover, transform: "translateY(-6px)", borderColor: c.accent };
  const cardBase = { ...glass, transition: "all .3s ease" };
  const btnPrimary = {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "14px 26px",
    borderRadius: 999, border: "none", background: GRAD, color: "#fff", fontWeight: 600, fontSize: 15,
    cursor: "pointer", boxShadow: "0 12px 28px rgba(99,102,241,0.38)", transition: "all .25s ease", fontFamily: "inherit",
  };
  const btnGhost = {
    ...btnPrimary, background: c.card, color: c.text, border: `1px solid ${c.border}`, boxShadow: "none",
  };
  const input = {
    width: "100%", padding: "14px 16px", borderRadius: 14, border: `1px solid ${c.border}`,
    background: c.input, color: c.text, fontSize: 14, outline: "none", fontFamily: "inherit",
  };
  const label = { display: "block", marginBottom: 6, fontSize: 12, fontWeight: 500, color: c.muted };
  const eyebrow = { display: "inline-block", fontSize: 13, fontWeight: 600, color: c.accent, marginBottom: 12 };
  const h2 = {
    margin: "0 0 14px", fontSize: isMobile ? 28 : isTablet ? 34 : 42, fontWeight: 800,
    letterSpacing: "-0.03em", lineHeight: 1.15, color: c.text,
  };
  const iconBox = (size = 48, tone = c.accentSoft, color = c.accent) => ({
    width: size, height: size, borderRadius: 14, background: tone, color,
    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
  });
  const cols = (n) => ({
    display: "grid", gap: 20,
    gridTemplateColumns: isMobile ? "1fr" : isTablet ? `repeat(${Math.min(n, 2)}, 1fr)` : `repeat(${n}, 1fr)`,
  });

  return (
    <div style={{ minHeight: "100vh", background: c.bg, color: c.text, lineHeight: 1.6, overflowX: "hidden",
      fontFamily: "'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif", transition: "background .3s" }}>

      {/* ============ NAVBAR ============ */}
      <header style={{ position: "sticky", top: 0, zIndex: 100, background: c.nav,
        backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderBottom: `1px solid ${c.border}` }}>
        <div style={{ ...wrap, padding: isMobile ? "12px 18px" : "14px 32px", display: "flex",
          alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <button type="button" onClick={() => go("home")} aria-label="Weblytics Studio home"
            style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
            <div style={{ ...iconBox(40, GRAD, "#fff"), fontWeight: 800, fontSize: 18, boxShadow: "0 8px 18px rgba(99,102,241,0.4)" }}>W</div>
            <div style={{ textAlign: "left", color: c.text }}>
              <div style={{ fontWeight: 700, fontSize: 16, lineHeight: 1.1 }}>Weblytics</div>
              <div style={{ fontSize: 11, color: c.muted }}>Studio</div>
            </div>
          </button>

          {!isTablet && (
            <nav style={{ display: "flex", gap: 4, padding: 5, borderRadius: 999, background: c.card, border: `1px solid ${c.border}` }}>
              {NAV.map((item) => (
                <Hover as="button" key={item} type="button" onClick={() => go(item)}
                  base={{ background: "transparent", border: "none", color: c.muted, fontWeight: 500, fontSize: 14,
                    padding: "8px 16px", borderRadius: 999, cursor: "pointer", textTransform: "capitalize", transition: "all .2s", fontFamily: "inherit" }}
                  hover={{ color: c.text, background: c.accentSoft }}>
                  {item}
                </Hover>
              ))}
            </nav>
          )}

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button type="button" onClick={toggleTheme} aria-label="Toggle theme"
              style={{ ...iconBox(42, c.card, c.muted), border: `1px solid ${c.border}`, cursor: "pointer" }}>
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            {!isTablet && (
              <button type="button" onClick={() => go("contact")} style={{ ...btnPrimary, padding: "11px 22px" }}>
                Start a project <ArrowRight size={16} />
              </button>
            )}
            {isTablet && (
              <button type="button" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu"
                style={{ ...iconBox(42, c.card, c.text), border: `1px solid ${c.border}`, cursor: "pointer" }}>
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            )}
          </div>
        </div>

        {isTablet && menuOpen && (
          <div style={{ padding: "8px 18px 20px", borderTop: `1px solid ${c.border}`, display: "flex", flexDirection: "column", gap: 4 }}>
            {NAV.map((item) => (
              <button key={item} type="button" onClick={() => go(item)}
                style={{ background: "none", border: "none", color: c.text, fontWeight: 500, fontSize: 16, padding: "12px 10px",
                  borderRadius: 12, cursor: "pointer", textAlign: "left", textTransform: "capitalize", fontFamily: "inherit" }}>
                {item}
              </button>
            ))}
            <button type="button" onClick={() => go("contact")} style={{ ...btnPrimary, marginTop: 8 }}>
              Start a project <ArrowRight size={16} />
            </button>
          </div>
        )}
      </header>

      <main>
        {/* ============ HERO ============ */}
        <section id="home" style={{
          position: "relative",
          overflow: "hidden",
          padding: isMobile ? "64px 18px 76px" : isTablet ? "82px 28px" : "110px 32px 125px",
          background: `radial-gradient(ellipse at 78% 35%, ${c.glowA}, transparent 38%), radial-gradient(ellipse at 12% 85%, ${c.glowB}, transparent 32%), ${c.bg}`,
        }}>
          <div aria-hidden style={{
            position: "absolute", inset: 0, pointerEvents: "none", opacity: theme === "dark" ? 0.12 : 0.22,
            backgroundImage: "linear-gradient(rgba(139,140,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(139,140,255,.12) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "linear-gradient(to bottom, black, transparent 90%)",
          }} />

          <div style={{
            ...wrap, position: "relative", display: "grid", alignItems: "center",
            gridTemplateColumns: isTablet ? "1fr" : "1.02fr 0.98fr",
            gap: isTablet ? 54 : 66,
          }}>
            <div style={{ textAlign: isTablet ? "center" : "left" }}>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 9,
                padding: "8px 14px", borderRadius: 999,
                background: c.card, border: `1px solid ${c.border}`,
                color: c.muted, fontSize: 12, fontWeight: 600, marginBottom: 26,
              }}>
                <span style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: c.success, boxShadow: `0 0 0 4px ${c.successSoft}`,
                }} />
                YOUR DIGITAL GROWTH PARTNER
              </div>

              <h1 style={{
                margin: "0 0 23px",
                fontSize: isMobile ? 43 : isTablet ? 58 : 72,
                fontWeight: 850, lineHeight: 1.04, letterSpacing: "-0.055em",
              }}>
                We build digital
                <br />
                <span style={gradText}>that moves you</span>
                <br />
                forward.
              </h1>

              <p style={{
                margin: isTablet ? "0 auto 30px" : "0 0 32px",
                fontSize: isMobile ? 16 : 18, color: c.muted,
                maxWidth: 550, lineHeight: 1.8,
              }}>
                From high-performing websites to intelligent automation and data-driven decisions,
                we turn ambitious ideas into practical digital solutions.
              </p>

              <div style={{
                display: "flex", flexWrap: "wrap", gap: 13,
                marginBottom: 34, justifyContent: isTablet ? "center" : "flex-start",
                flexDirection: isMobile ? "column" : "row",
              }}>
                <button type="button" onClick={() => go("contact")} style={{
                  ...btnPrimary, padding: "15px 24px", fontSize: 15,
                  boxShadow: "0 12px 30px rgba(99,102,241,.28)",
                }}>
                  Let's build together <ArrowRight size={17} />
                </button>
                <button type="button" onClick={() => go("projects")} style={{
                  ...btnGhost, padding: "15px 24px", fontSize: 15,
                }}>
                  Explore our work
                </button>
              </div>

              <div style={{
                display: "flex", flexWrap: "wrap", gap: "12px 21px",
                justifyContent: isTablet ? "center" : "flex-start",
                color: c.muted, fontSize: 13,
              }}>
                {["Built around your goals", "Modern technology", "Focused on results"].map((item) => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <Check size={15} style={{ color: c.success }} />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div style={{
              position: "relative", width: "100%", maxWidth: 550,
              margin: "0 auto", padding: isMobile ? 0 : "24px 12px",
            }}>
              <div style={{
                ...glass, position: "relative", zIndex: 2,
                padding: isMobile ? 18 : 25, borderRadius: 24,
                boxShadow: c.shadow,
              }}>
                <div style={{
                  display: "flex", alignItems: "center",
                  justifyContent: "space-between", gap: 12,
                  paddingBottom: 18, borderBottom: `1px solid ${c.border}`,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={iconBox(40, GRAD, "#fff")}><Sparkles size={19} /></div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 750 }}>Weblytics Studio</div>
                      <div style={{ fontSize: 11, color: c.muted }}>Digital solutions dashboard</div>
                    </div>
                  </div>
                  <span style={{
                    fontSize: 10, fontWeight: 700, color: c.success,
                    background: c.successSoft, borderRadius: 999, padding: "6px 9px",
                  }}>● INNOVATE</span>
                </div>

                <div style={{ padding: "22px 0 16px" }}>
                  <div style={{ fontSize: 12, color: c.muted, marginBottom: 6 }}>One studio. Multiple possibilities.</div>
                  <div style={{ fontSize: isMobile ? 22 : 27, fontWeight: 800, letterSpacing: "-.04em" }}>
                    Ideas into <span style={gradText}>impact.</span>
                  </div>
                </div>

                <div style={{
                  display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: 10, marginBottom: 18,
                }}>
                  {[
                    { icon: <Code2 size={19} />, title: "Web", sub: "Development" },
                    { icon: <Bot size={19} />, title: "AI", sub: "Automation" },
                    { icon: <BarChart3 size={19} />, title: "Data", sub: "Analytics" },
                  ].map((item) => (
                    <div key={item.title} style={{
                      padding: isMobile ? "13px 5px" : "16px 10px",
                      borderRadius: 14, background: c.input,
                      border: `1px solid ${c.border}`, textAlign: "center",
                    }}>
                      <div style={{ color: c.accent, marginBottom: 7 }}>{item.icon}</div>
                      <div style={{ fontWeight: 750, fontSize: 13 }}>{item.title}</div>
                      <div style={{ color: c.muted, fontSize: 10 }}>{item.sub}</div>
                    </div>
                  ))}
                </div>

                <div style={{
                  border: `1px solid ${c.border}`, borderRadius: 15,
                  background: c.input, padding: 15,
                }}>
                  <div style={{
                    display: "flex", justifyContent: "space-between",
                    alignItems: "center", marginBottom: 14,
                  }}>
                    <span style={{ fontSize: 12, fontWeight: 700 }}>Our approach</span>
                    <span style={{ fontSize: 10, color: c.muted }}>IDEA → EXECUTION</span>
                  </div>
                  {[
                    ["01", "Understand your vision", "100%"],
                    ["02", "Design the right solution", "85%"],
                    ["03", "Build for what's next", "70%"],
                  ].map(([number, label, width]) => (
                    <div key={number} style={{ marginBottom: 12 }}>
                      <div style={{
                        display: "flex", alignItems: "center", gap: 9,
                        fontSize: 11, marginBottom: 6,
                      }}>
                        <span style={{ color: c.accent, fontWeight: 800 }}>{number}</span>
                        <span style={{ color: c.muted }}>{label}</span>
                      </div>
                      <div style={{
                        height: 5, borderRadius: 99,
                        background: c.border, overflow: "hidden",
                      }}>
                        <div style={{
                          height: "100%", width, borderRadius: 99,
                          background: GRAD,
                        }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {!isMobile && (
                <>
                  <div style={{
                    ...glass, position: "absolute", zIndex: 3,
                    top: 0, left: -18, padding: "11px 15px",
                    display: "flex", alignItems: "center", gap: 10,
                    borderRadius: 14, animation: "float 7s ease-in-out infinite",
                  }}>
                    <div style={iconBox(34)}><Code2 size={17} /></div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 750 }}>Development</div>
                      <div style={{ fontSize: 10, color: c.muted }}>Built to scale</div>
                    </div>
                  </div>

                  <div style={{
                    ...glass, position: "absolute", zIndex: 3,
                    bottom: 0, right: -15, padding: "11px 15px",
                    display: "flex", alignItems: "center", gap: 10,
                    borderRadius: 14, animation: "float 8s ease-in-out 1s infinite",
                  }}>
                    <div style={iconBox(34)}><Zap size={17} /></div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 750 }}>Smart automation</div>
                      <div style={{ fontSize: 10, color: c.muted }}>Work smarter</div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* ============ SERVICES ============ */}
        <section id="services" style={{
          position: "relative",
          overflow: "hidden",
          padding: pad,
          background: `radial-gradient(ellipse at 50% 0%, ${c.glowA}, transparent 42%), ${c.bg2}`,
        }}>
          <div style={wrap}>
            <div style={{
              textAlign: "center",
              maxWidth: 700,
              margin: "0 auto 58px",
            }}>
              <span style={eyebrow}>WHAT WE DO</span>
              <h2 style={{
                ...h2,
                marginTop: 15,
                marginBottom: 17,
              }}>
                Digital services built for{" "}
                <span style={gradText}>real growth.</span>
              </h2>
              <p style={{
                margin: "0 auto",
                maxWidth: 590,
                fontSize: 16,
                lineHeight: 1.8,
                color: c.muted,
              }}>
                The right technology can change how your business works.
                We create digital solutions that help you work smarter,
                reach more people and move forward.
              </p>
            </div>

            {servicesError && (
              <div style={{
                textAlign: "center",
                padding: "13px 18px",
                borderRadius: 14,
                background: c.accentSoft,
                color: c.accent,
                fontSize: 14,
                marginBottom: 24,
              }}>
                {servicesError}
              </div>
            )}

            {servicesLoading ? (
              <div style={{
                textAlign: "center",
                padding: 50,
                color: c.muted,
              }}>
                <div style={{
                  width: 34,
                  height: 34,
                  border: `3px solid ${c.border}`,
                  borderTopColor: c.accent,
                  borderRadius: "50%",
                  margin: "0 auto 14px",
                  animation: "spin .8s linear infinite",
                }} />
                Loading our services...
              </div>
            ) : services.length === 0 ? (
              <div style={{
                ...glass,
                textAlign: "center",
                padding: 42,
                borderRadius: 20,
                color: c.muted,
              }}>
                Our services are being updated. Please check back soon.
              </div>
            ) : (
              <div style={{
                ...cols(3),
                gap: 22,
                marginBottom: 34,
              }}>
                {services.map((s, i) => (
                  <Hover
                    as="article"
                    key={s._id || s.slug || i}
                    base={{
                      ...cardBase,
                      position: "relative",
                      overflow: "hidden",
                      padding: 27,
                      display: "flex",
                      flexDirection: "column",
                      minHeight: 330,
                    }}
                    hover={cardHover}
                  >
                    <div style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 3,
                      background: GRAD,
                    }} />

                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 25,
                    }}>
                      <div style={iconBox(54, c.accentSoft, c.accent)}>
                        {getServiceIcon(s)}
                      </div>

                      <span style={{
                        fontSize: 12,
                        fontWeight: 750,
                        color: c.dim,
                        letterSpacing: ".08em",
                      }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 style={{
                      margin: "0 0 12px",
                      fontSize: 21,
                      lineHeight: 1.35,
                      fontWeight: 800,
                      letterSpacing: "-.025em",
                    }}>
                      {s.title}
                    </h3>

                    <p style={{
                      margin: "0 0 22px",
                      fontSize: 14,
                      lineHeight: 1.8,
                      color: c.muted,
                      flex: 1,
                    }}>
                      {s.description}
                    </p>

                    {Array.isArray(s.features) && s.features.length > 0 && (
                      <div style={{
                        borderTop: `1px solid ${c.border}`,
                        paddingTop: 17,
                        marginBottom: 22,
                      }}>
                        <div style={{
                          fontSize: 11,
                          fontWeight: 750,
                          color: c.dim,
                          letterSpacing: ".08em",
                          marginBottom: 13,
                          textTransform: "uppercase",
                        }}>
                          What you get
                        </div>

                        <ul style={{
                          listStyle: "none",
                          padding: 0,
                          margin: 0,
                          display: "flex",
                          flexDirection: "column",
                          gap: 10,
                        }}>
                          {s.features.map((f, k) => (
                            <li key={k} style={{
                              display: "flex",
                              alignItems: "flex-start",
                              gap: 9,
                              fontSize: 13,
                              lineHeight: 1.5,
                              color: c.muted,
                            }}>
                              <Check
                                size={15}
                                style={{
                                  color: c.success,
                                  flexShrink: 0,
                                  marginTop: 2,
                                }}
                              />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => handleServiceSelect(s)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        width: "100%",
                        padding: "13px 15px",
                        borderRadius: 11,
                        background: c.accentSoft,
                        border: `1px solid ${c.border}`,
                        color: c.accent,
                        fontWeight: 700,
                        fontSize: 13,
                        cursor: "pointer",
                        fontFamily: "inherit",
                        transition: "all .2s ease",
                      }}
                    >
                      Discuss this service
                      <ArrowRight size={16} />
                    </button>
                  </Hover>
                ))}
              </div>
            )}

            <div style={{
              ...glass,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16,
              padding: "20px 24px",
              borderRadius: 17,
            }}>
              <div>
                <div style={{
                  fontSize: 15,
                  fontWeight: 750,
                  marginBottom: 4,
                }}>
                  Have a different idea in mind?
                </div>
                <div style={{
                  fontSize: 13,
                  color: c.muted,
                }}>
                  Let's discuss a solution that fits your goals.
                </div>
              </div>

              <button
                type="button"
                onClick={() => go("contact")}
                style={{
                  ...btnPrimary,
                  padding: "12px 19px",
                  fontSize: 13,
                }}
              >
                Tell us what you need
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </section>

        {/* ============ ABOUT ============ */}
        <section id="about" style={{
          position: "relative",
          overflow: "hidden",
          padding: pad,
          background: c.bg,
        }}>
          <div style={{
            ...wrap,
            display: "grid",
            alignItems: "center",
            gridTemplateColumns: isTablet ? "1fr" : "0.95fr 1.05fr",
            gap: isTablet ? 48 : 76,
          }}>

            {/* Brand visual */}
            <div style={{
              position: "relative",
              maxWidth: 540,
              width: "100%",
              margin: "0 auto",
            }}>
              <div style={{
                position: "absolute",
                inset: "12% 5%",
                background: c.glowA,
                filter: "blur(65px)",
                borderRadius: "50%",
                opacity: 0.65,
              }} />

              <div style={{
                ...glass,
                position: "relative",
                overflow: "hidden",
                padding: isMobile ? 24 : 34,
                borderRadius: 26,
                background: `linear-gradient(145deg, ${c.accentSoft}, ${c.card})`,
              }}>
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 38,
                }}>
                  <div style={{
                    ...iconBox(58, GRAD, "#fff"),
                    fontSize: 27,
                    fontWeight: 850,
                    boxShadow: "0 12px 30px rgba(99,102,241,.3)",
                  }}>
                    W
                  </div>
                  <span style={{
                    padding: "7px 12px",
                    borderRadius: 999,
                    background: c.successSoft,
                    color: c.success,
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: ".08em",
                  }}>
                    DIGITAL FIRST
                  </span>
                </div>

                <div style={{
                  fontSize: 12,
                  color: c.accent,
                  fontWeight: 750,
                  letterSpacing: ".12em",
                  marginBottom: 13,
                }}>
                  WEBLYTICS STUDIO
                </div>

                <h3 style={{
                  margin: "0 0 15px",
                  fontSize: isMobile ? 29 : 38,
                  fontWeight: 850,
                  lineHeight: 1.13,
                  letterSpacing: "-.045em",
                }}>
                  Technology should
                  <br />
                  <span style={gradText}>move you forward.</span>
                </h3>

                <p style={{
                  margin: "0 0 30px",
                  color: c.muted,
                  fontSize: 14,
                  lineHeight: 1.8,
                  maxWidth: 390,
                }}>
                  We bring development, automation and analytics together
                  to solve real problems and create meaningful digital experiences.
                </p>

                <div style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}>
                  {[
                    { icon: <Code2 size={18} />, title: "Web Development", detail: "Modern websites and applications" },
                    { icon: <Bot size={18} />, title: "Intelligent Automation", detail: "Smarter digital workflows" },
                    { icon: <BarChart3 size={18} />, title: "Data Analytics", detail: "Insights for better decisions" },
                  ].map((item, i) => (
                    <div key={item.title} style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 13,
                      padding: 13,
                      borderRadius: 13,
                      border: `1px solid ${c.border}`,
                      background: c.input,
                    }}>
                      <div style={{
                        ...iconBox(39, c.accentSoft, c.accent),
                        borderRadius: 11,
                      }}>
                        {item.icon}
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 750 }}>
                          {item.title}
                        </div>
                        <div style={{ fontSize: 11, color: c.muted, marginTop: 3 }}>
                          {item.detail}
                        </div>
                      </div>
                      <div style={{
                        marginLeft: "auto",
                        color: c.dim,
                        fontSize: 11,
                        fontWeight: 750,
                      }}>
                        0{i + 1}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* About content */}
            <div style={{ textAlign: isTablet ? "center" : "left" }}>
              <span style={eyebrow}>GET TO KNOW US</span>

              <h2 style={{
                ...h2,
                marginTop: 15,
                marginBottom: 20,
              }}>
                More than technology.
                <br />
                <span style={gradText}>A partner in progress.</span>
              </h2>

              <p style={{
                margin: "0 0 16px",
                fontSize: 15,
                lineHeight: 1.85,
                color: c.muted,
              }}>
                Weblytics Studio is a digital solutions studio helping
                businesses, startups, colleges, students and creators
                build and improve their online presence.
              </p>

              <p style={{
                margin: "0 0 29px",
                fontSize: 15,
                lineHeight: 1.85,
                color: c.muted,
              }}>
                We combine web development, AI automation and data analytics
                to create practical solutions designed around your goals.
                Our focus is not just on building technology, but on making
                it useful.
              </p>

              <div style={{
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: ".1em",
                color: c.dim,
                marginBottom: 17,
                textAlign: isTablet ? "center" : "left",
              }}>
                WHY WORK WITH WEBLYTICS?
              </div>

              <div style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
                gap: 13,
                marginBottom: 30,
                textAlign: "left",
              }}>
                {[
                  {
                    icon: <Sparkles size={17} />,
                    title: "Tailored solutions",
                    detail: "Built around your actual needs.",
                  },
                  {
                    icon: <Code2 size={17} />,
                    title: "Modern technology",
                    detail: "Current tools and clean development.",
                  },
                  {
                    icon: <Zap size={17} />,
                    title: "Practical innovation",
                    detail: "Technology that solves problems.",
                  },
                  {
                    icon: <Check size={17} />,
                    title: "Growth focused",
                    detail: "Designed with your goals in mind.",
                  },
                ].map((item) => (
                  <div key={item.title} style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 12,
                    padding: 15,
                    borderRadius: 14,
                    border: `1px solid ${c.border}`,
                    background: c.card,
                  }}>
                    <div style={{
                      ...iconBox(35, c.accentSoft, c.accent),
                      borderRadius: 10,
                      flexShrink: 0,
                    }}>
                      {item.icon}
                    </div>
                    <div>
                      <div style={{
                        fontSize: 13,
                        fontWeight: 750,
                        marginBottom: 5,
                      }}>
                        {item.title}
                      </div>
                      <div style={{
                        fontSize: 11,
                        lineHeight: 1.6,
                        color: c.muted,
                      }}>
                        {item.detail}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => go("contact")}
                style={{
                  ...btnPrimary,
                  padding: "14px 22px",
                }}
              >
                Let's work together
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* ============ WHY US ============ */}
        <section style={{
          position: "relative",
          overflow: "hidden",
          padding: pad,
          background: `radial-gradient(ellipse at 50% 0%, ${c.glowA}, transparent 42%), ${c.bg2}`,
        }}>
          <div style={wrap}>
            <div style={{
              textAlign: "center",
              maxWidth: 690,
              margin: "0 auto 54px",
            }}>
              <span style={eyebrow}>THE WEBLYTICS DIFFERENCE</span>
              <h2 style={{
                ...h2,
                marginTop: 15,
                marginBottom: 17,
              }}>
                Not just a service.
                <br />
                <span style={gradText}>A smarter way forward.</span>
              </h2>
              <p style={{
                margin: "0 auto",
                maxWidth: 560,
                fontSize: 15,
                lineHeight: 1.85,
                color: c.muted,
              }}>
                Great digital solutions start with understanding your goals.
                Here's what you can expect when you work with Weblytics Studio.
              </p>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: isMobile
                ? "1fr"
                : isTablet
                  ? "repeat(2, minmax(0, 1fr))"
                  : "repeat(4, minmax(0, 1fr))",
              gap: 18,
            }}>
              {benefits.map((b, i) => (
                <Hover
                  key={b.title}
                  as="article"
                  base={{
                    ...cardBase,
                    position: "relative",
                    overflow: "hidden",
                    padding: "27px 23px",
                    minHeight: 235,
                    display: "flex",
                    flexDirection: "column",
                  }}
                  hover={cardHover}
                >
                  <div style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    background: GRAD,
                    opacity: 0.85,
                  }} />

                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 24,
                  }}>
                    <div style={{
                      ...iconBox(49, c.accentSoft, c.accent),
                      borderRadius: 14,
                    }}>
                      {b.icon}
                    </div>
                    <span style={{
                      fontSize: 12,
                      fontWeight: 800,
                      color: c.dim,
                      letterSpacing: ".08em",
                    }}>
                      0{i + 1}
                    </span>
                  </div>

                  <h3 style={{
                    margin: "0 0 10px",
                    fontSize: 17,
                    lineHeight: 1.4,
                    fontWeight: 800,
                  }}>
                    {b.title}
                  </h3>

                  <p style={{
                    margin: 0,
                    fontSize: 13,
                    lineHeight: 1.8,
                    color: c.muted,
                  }}>
                    {b.description}
                  </p>

                  <div style={{
                    marginTop: "auto",
                    paddingTop: 22,
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                    color: c.success,
                    fontSize: 11,
                    fontWeight: 750,
                  }}>
                    <Check size={14} />
                    BUILT AROUND YOUR GOALS
                  </div>
                </Hover>
              ))}
            </div>

            <div style={{
              ...glass,
              marginTop: 26,
              padding: isMobile ? "19px" : "22px 27px",
              borderRadius: 17,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 16,
            }}>
              <div>
                <div style={{
                  fontSize: 15,
                  fontWeight: 750,
                  marginBottom: 5,
                }}>
                  Your goals deserve the right digital partner.
                </div>
                <div style={{
                  fontSize: 13,
                  color: c.muted,
                }}>
                  Let's turn your next idea into something meaningful.
                </div>
              </div>

              <button
                type="button"
                onClick={() => go("contact")}
                style={{
                  ...btnPrimary,
                  padding: "12px 19px",
                  fontSize: 13,
                }}
              >
                Start a conversation
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </section>

        {/* ============ PROJECTS ============ */}
        <section id="projects" style={{
          position: "relative",
          overflow: "hidden",
          padding: pad,
          background: c.bg,
        }}>
          <div style={wrap}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 22,
              marginBottom: 43,
            }}>
              <div style={{
                maxWidth: 650,
                textAlign: isTablet ? "center" : "left",
                margin: isTablet ? "0 auto" : 0,
              }}>
                <span style={eyebrow}>OUR SELECTED WORK</span>
                <h2 style={{
                  ...h2,
                  marginTop: 15,
                  marginBottom: 16,
                }}>
                  Ideas turned into
                  <br />
                  <span style={gradText}>real-world solutions.</span>
                </h2>
                <p style={{
                  margin: 0,
                  maxWidth: 570,
                  fontSize: 15,
                  lineHeight: 1.8,
                  color: c.muted,
                }}>
                  Explore digital products and practical solutions
                  built to solve problems, improve experiences and
                  help ideas move forward.
                </p>
              </div>

              {!isTablet && (
                <div style={{
                  fontSize: 12,
                  fontWeight: 750,
                  color: c.muted,
                  padding: "10px 15px",
                  border: `1px solid ${c.border}`,
                  borderRadius: 999,
                  background: c.card,
                }}>
                  <span style={{ color: c.accent }}>
                    {projects.length}
                  </span>{" "}
                  {projects.length === 1 ? "PROJECT" : "PROJECTS"}
                </div>
              )}
            </div>

            {projectsLoading ? (
              <div style={{
                textAlign: "center",
                padding: 55,
                color: c.muted,
              }}>
                <div style={{
                  width: 34,
                  height: 34,
                  border: `3px solid ${c.border}`,
                  borderTopColor: c.accent,
                  borderRadius: "50%",
                  margin: "0 auto 14px",
                  animation: "spin .8s linear infinite",
                }} />
                Loading our projects...
              </div>
            ) : projectsError ? (
              <p role="status" style={{
                color: c.danger,
                textAlign: "center",
                padding: 30,
              }}>
                {projectsError}
              </p>
            ) : projects.length === 0 ? (
              <div style={{
                ...glass,
                textAlign: "center",
                padding: 45,
                borderRadius: 20,
              }}>
                <div style={{
                  ...iconBox(54),
                  margin: "0 auto 17px",
                }}>
                  <Code2 size={24} />
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: 19 }}>
                  New work is on the way
                </h3>
                <p style={{
                  margin: 0,
                  color: c.muted,
                  fontSize: 14,
                }}>
                  Our latest projects will appear here soon.
                </p>
              </div>
            ) : (
              <div style={{
                display: "grid",
                gridTemplateColumns: isMobile
                  ? "1fr"
                  : isTablet
                    ? "repeat(2, minmax(0, 1fr))"
                    : "repeat(3, minmax(0, 1fr))",
                gap: 22,
              }}>
                {projects.map((p, index) => (
                  <Hover
                    key={p._id || p.slug}
                    as="article"
                    base={{
                      ...cardBase,
                      padding: 13,
                      display: "flex",
                      flexDirection: "column",
                      overflow: "hidden",
                      borderRadius: 21,
                    }}
                    hover={cardHover}
                  >
                    <div style={{
                      position: "relative",
                      width: "100%",
                      height: isMobile ? 215 : 195,
                      overflow: "hidden",
                      borderRadius: 15,
                      marginBottom: 19,
                      background: c.bg2,
                    }}>
                      {p.imageUrl ? (
                        <img
                          src={p.imageUrl}
                          alt={p.title}
                          loading="lazy"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                            transition: "transform .45s ease",
                          }}
                        />
                      ) : (
                        <div style={{
                          width: "100%",
                          height: "100%",
                          background: `linear-gradient(135deg, ${c.accentSoft}, ${c.successSoft})`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: c.accent,
                        }}>
                          <Code2 size={45} />
                        </div>
                      )}

                      <div style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(to top, rgba(5,8,20,.28), transparent 55%)",
                        pointerEvents: "none",
                      }} />

                      {p.featured && (
                        <span style={{
                          position: "absolute",
                          top: 12,
                          left: 12,
                          padding: "7px 11px",
                          borderRadius: 999,
                          background: "rgba(10,14,30,.82)",
                          border: "1px solid rgba(255,255,255,.2)",
                          color: "#fff",
                          fontSize: 10,
                          fontWeight: 800,
                          letterSpacing: ".06em",
                          backdropFilter: "blur(10px)",
                        }}>
                          ★ FEATURED
                        </span>
                      )}

                      <span style={{
                        position: "absolute",
                        bottom: 12,
                        right: 12,
                        padding: "6px 10px",
                        borderRadius: 999,
                        background: "rgba(10,14,30,.78)",
                        color: "#fff",
                        fontSize: 10,
                        fontWeight: 700,
                        backdropFilter: "blur(10px)",
                      }}>
                        {p.category || "Project"}
                      </span>
                    </div>

                    <div style={{
                      padding: "0 10px 10px",
                      display: "flex",
                      flexDirection: "column",
                      flex: 1,
                    }}>
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 10,
                        marginBottom: 9,
                      }}>
                        <span style={{
                          color: c.dim,
                          fontSize: 11,
                          fontWeight: 800,
                          letterSpacing: ".09em",
                        }}>
                          PROJECT {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 style={{
                        margin: "0 0 10px",
                        fontSize: 20,
                        fontWeight: 800,
                        lineHeight: 1.35,
                        letterSpacing: "-.025em",
                      }}>
                        {p.title}
                      </h3>

                      <p style={{
                        margin: "0 0 19px",
                        fontSize: 13,
                        lineHeight: 1.8,
                        color: c.muted,
                        flex: 1,
                        whiteSpace: "pre-line",
                      }}>
                        {p.shortDescription || p.description || ""}
                      </p>

                      {Array.isArray(p.technologies) &&
                        p.technologies.length > 0 && (
                        <div style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: 7,
                          marginBottom: 20,
                        }}>
                          {p.technologies.map((technology, techIndex) => (
                            <span
                              key={`${technology}-${techIndex}`}
                              style={{
                                padding: "6px 10px",
                                borderRadius: 8,
                                background: c.input,
                                border: `1px solid ${c.border}`,
                                fontSize: 10,
                                fontWeight: 650,
                                color: c.muted,
                              }}
                            >
                              {technology}
                            </span>
                          ))}
                        </div>
                      )}

                      <div style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 9,
                        paddingTop: 15,
                        borderTop: `1px solid ${c.border}`,
                        marginTop: "auto",
                      }}>
                        {p.slug && (
                          <Link
                            to={`/projects/${encodeURIComponent(p.slug)}`}
                            style={{
                              ...btnPrimary,
                              padding: "10px 13px",
                              fontSize: 12,
                              textDecoration: "none",
                              flex: 1,
                              justifyContent: "center",
                            }}
                          >
                            View case study
                            <ArrowRight size={14} />
                          </Link>
                        )}

                        {p.liveUrl && (
                          <a
                            href={p.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              ...btnGhost,
                              padding: "10px 12px",
                              fontSize: 12,
                              textDecoration: "none",
                              justifyContent: "center",
                            }}
                          >
                            Live Demo
                          </a>
                        )}

                        {p.githubUrl && (
                          <a
                            href={p.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${p.title} source on GitHub`}
                            style={{
                              ...btnGhost,
                              padding: "10px 12px",
                              fontSize: 12,
                              textDecoration: "none",
                              justifyContent: "center",
                            }}
                          >
                            <FaGithub size={15} />
                          </a>
                        )}
                      </div>
                    </div>
                  </Hover>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ============ CTA ============ */}
        <section style={{ padding: isMobile ? "0 18px 72px" : "0 32px 110px" }}>
          <div style={{
            ...wrap,
            position: "relative",
            overflow: "hidden",
            borderRadius: isMobile ? 24 : 32,
            padding: isMobile ? "38px 24px" : "64px 64px",
            background: "linear-gradient(125deg, #171b45 0%, #3730a3 48%, #0e7490 100%)",
            boxShadow: "0 28px 80px rgba(79,70,229,0.24)",
            border: "1px solid rgba(255,255,255,0.16)",
          }}>
            <div aria-hidden style={{
              position: "absolute", width: 340, height: 340, borderRadius: "50%",
              right: isMobile ? -170 : -80, top: -190,
              background: "rgba(255,255,255,0.10)", filter: "blur(2px)",
            }} />
            <div aria-hidden style={{
              position: "absolute", width: 240, height: 240, borderRadius: "50%",
              left: "35%", bottom: -190,
              background: "rgba(34,211,238,0.16)", filter: "blur(8px)",
            }} />

            <div style={{
              position: "relative", zIndex: 1, display: "flex",
              flexDirection: isTablet ? "column" : "row",
              alignItems: isTablet ? "flex-start" : "center",
              justifyContent: "space-between", gap: 32,
            }}>
              <div style={{ maxWidth: 620 }}>
                <div style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  padding: "7px 12px", borderRadius: 999,
                  background: "rgba(255,255,255,0.12)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  color: "#dbeafe", fontSize: 11, fontWeight: 800,
                  letterSpacing: "0.13em", textTransform: "uppercase",
                  marginBottom: 20,
                }}>
                  <Sparkles size={14} /> Have an idea in mind?
                </div>

                <h2 style={{
                  margin: "0 0 16px", color: "#fff",
                  fontSize: isMobile ? 30 : 46, lineHeight: 1.12,
                  letterSpacing: "-0.045em", fontWeight: 850,
                  maxWidth: 580,
                }}>
                  Your next big idea deserves a great digital start.
                </h2>

                <p style={{
                  margin: 0, color: "rgba(255,255,255,0.78)",
                  fontSize: isMobile ? 14 : 16, lineHeight: 1.8,
                  maxWidth: 510,
                }}>
                  Tell us what you're planning. We'll help turn your goals into a
                  thoughtful website, smarter workflow or data-driven solution.
                </p>
              </div>

              <div style={{
                position: "relative", display: "flex", flexDirection: "column",
                gap: 14, width: isMobile ? "100%" : "auto",
                minWidth: isMobile ? 0 : 210,
              }}>
                <button type="button" onClick={() => go("contact")}
                  style={{
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    gap: 10, padding: "16px 24px", borderRadius: 999,
                    border: "1px solid rgba(255,255,255,0.75)",
                    background: "#fff", color: "#312e81",
                    fontWeight: 800, fontSize: 14, cursor: "pointer",
                    whiteSpace: "nowrap", fontFamily: "inherit",
                    boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
                    width: isMobile ? "100%" : "auto",
                  }}>
                  Let's talk about your project <ArrowRight size={17} />
                </button>

                <a href="mailto:team.weblytics@outlook.com"
                  style={{
                    color: "rgba(255,255,255,0.9)", textAlign: "center",
                    fontSize: 13, fontWeight: 600, textDecoration: "none",
                    padding: "8px 4px",
                  }}>
                  Or email us directly
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ============ CONTACT ============ */}
        <section id="contact" style={{
          padding: isMobile ? "76px 18px" : "112px 32px",
          background: c.bg2,
          position: "relative",
          overflow: "hidden",
        }}>
          <div aria-hidden style={{
            position: "absolute", width: 420, height: 420,
            borderRadius: "50%", top: -240, left: -180,
            background: c.glowA, filter: "blur(100px)", opacity: 0.22,
            pointerEvents: "none",
          }} />

          <div style={{
            ...wrap, position: "relative", zIndex: 1,
          }}>
            <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 52px" }}>
              <span style={eyebrow}>LET'S CONNECT</span>
              <h2 style={{
                ...h2, marginTop: 14,
                fontSize: isMobile ? 32 : 46,
                lineHeight: 1.12,
              }}>
                Let's turn your <span style={gradText}>idea into reality.</span>
              </h2>
              <p style={{
                color: c.muted, fontSize: isMobile ? 14 : 16,
                lineHeight: 1.8, margin: "16px auto 0", maxWidth: 540,
              }}>
                Tell us what you're building. Whether it's a website, automation
                or analytics solution, we'd love to hear about it.
              </p>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: isTablet ? "1fr" : "0.85fr 1.15fr",
              gap: isMobile ? 28 : 40,
              alignItems: "start",
            }}>
              <div style={{
                padding: isMobile ? 4 : "12px 8px 12px 0",
              }}>
                <div style={{
                  fontSize: 12, fontWeight: 800, letterSpacing: "0.14em",
                  color: c.accent, marginBottom: 14,
                }}>
                  GET IN TOUCH
                </div>
                <h3 style={{
                  color: c.text, fontSize: isMobile ? 25 : 31,
                  lineHeight: 1.25, letterSpacing: "-0.035em",
                  fontWeight: 800, margin: "0 0 14px",
                }}>
                  Good projects start with a conversation.
                </h3>
                <p style={{
                  color: c.muted, fontSize: 14, lineHeight: 1.85,
                  margin: "0 0 30px", maxWidth: 430,
                }}>
                  Share your goals, challenges and ideas. We'll get back to you
                  and discuss how Weblytics Studio can help.
                </p>

                <div style={{
                  display: "flex", flexDirection: "column",
                  gap: 13, marginBottom: 30,
                }}>
                  <Hover as="a" href={`mailto:${CONTACT_EMAIL}`}
                    base={{
                      ...cardBase, display: "flex", alignItems: "center",
                      gap: 15, padding: "18px", borderRadius: 18,
                      textDecoration: "none", color: "inherit",
                    }}
                    hover={{ borderColor: c.accent, transform: "translateY(-2px)" }}>
                    <div style={iconBox(48)}>
                      <Mail size={20} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ color: c.dim, fontSize: 11, marginBottom: 5 }}>
                        EMAIL US
                      </div>
                      <div style={{
                        color: c.text, fontWeight: 700, fontSize: 14,
                        wordBreak: "break-all",
                      }}>
                        {CONTACT_EMAIL}
                      </div>
                    </div>
                    <ArrowRight size={17} style={{ marginLeft: "auto", color: c.dim, flexShrink: 0 }} />
                  </Hover>

                  <Hover as="button" type="button" onClick={openWhatsApp}
                    base={{
                      ...cardBase, display: "flex", alignItems: "center",
                      gap: 15, padding: "18px", borderRadius: 18,
                      cursor: "pointer", textAlign: "left", width: "100%",
                      color: "inherit", fontFamily: "inherit",
                    }}
                    hover={{ borderColor: c.success, transform: "translateY(-2px)" }}>
                    <div style={iconBox(48, c.successSoft, c.success)}>
                      <MessageCircle size={20} />
                    </div>
                    <div>
                      <div style={{ color: c.dim, fontSize: 11, marginBottom: 5 }}>
                        WHATSAPP
                      </div>
                      <div style={{ color: c.text, fontWeight: 700, fontSize: 14 }}>
                        Start a conversation
                      </div>
                    </div>
                    <ArrowRight size={17} style={{ marginLeft: "auto", color: c.dim }} />
                  </Hover>
                </div>

                <div style={{
                  color: c.dim, fontSize: 11, fontWeight: 800,
                  letterSpacing: "0.12em", marginBottom: 14,
                }}>
                  FOLLOW OUR WORK
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {[
                    [INSTAGRAM_URL, <FaInstagram size={16} />, "Instagram"],
                    [YOUTUBE_URL, <FaYoutube size={16} />, "YouTube"],
                    [GITHUB_URL, <FaGithub size={16} />, "GitHub"],
                  ].map(([href, ic, t]) => (
                    <Hover as="a" key={t} href={href} target="_blank" rel="noreferrer"
                      base={{
                        display: "flex", alignItems: "center", gap: 8,
                        padding: "10px 15px", borderRadius: 999,
                        background: c.card, border: `1px solid ${c.border}`,
                        color: c.muted, textDecoration: "none",
                        fontSize: 12, fontWeight: 600, transition: "all .2s",
                      }}
                      hover={{ color: c.text, borderColor: c.accent }}>
                      {ic}{t}
                    </Hover>
                  ))}
                </div>
              </div>

              <div style={{
                ...glass,
                padding: isMobile ? 22 : 34,
                borderRadius: 26,
                boxShadow: c.shadow,
              }}>
                <div style={{
                  display: "flex", alignItems: "center",
                  justifyContent: "space-between", gap: 12,
                  marginBottom: 26,
                }}>
                  <div>
                    <h3 style={{
                      margin: "0 0 6px", fontSize: 21,
                      fontWeight: 800, color: c.text,
                    }}>
                      Tell us about your project
                    </h3>
                    <p style={{ margin: 0, fontSize: 13, color: c.muted }}>
                      Fill in the details and let's get started.
                    </p>
                  </div>
                  <div style={{
                    width: 42, height: 42, borderRadius: 14,
                    display: "grid", placeItems: "center",
                    background: c.accentSoft, color: c.accent,
                    flexShrink: 0,
                  }}>
                    <Send size={19} />
                  </div>
                </div>

                {formStatus.message && (
                  <div role="status" style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "13px 15px", borderRadius: 13,
                    marginBottom: 20, fontSize: 13,
                    background: formStatus.type === "success" ? c.successSoft : c.dangerSoft,
                    color: formStatus.type === "success" ? c.success : c.danger,
                  }}>
                    {formStatus.type === "success" ? <Check size={17} /> : <X size={17} />}
                    <span>{formStatus.message}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                  <div style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
                    gap: 15, marginBottom: 17,
                  }}>
                    <div>
                      <label htmlFor="name" style={label}>Name *</label>
                      <input id="name" name="name" type="text"
                        value={formData.name} onChange={handleInputChange}
                        placeholder="Your name" autoComplete="name" style={input} />
                    </div>
                    <div>
                      <label htmlFor="email" style={label}>Email *</label>
                      <input id="email" name="email" type="email"
                        value={formData.email} onChange={handleInputChange}
                        placeholder="you@example.com" autoComplete="email" style={input} />
                    </div>
                  </div>

                  <div style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
                    gap: 15, marginBottom: 17,
                  }}>
                    <div>
                      <label htmlFor="phone" style={label}>Phone</label>
                      <input id="phone" name="phone" type="tel"
                        value={formData.phone} onChange={handleInputChange}
                        placeholder="Optional" autoComplete="tel" style={input} />
                    </div>
                    <div>
                      <label htmlFor="service" style={label}>Service *</label>
                      <div style={{ position: "relative" }}>
                        <select id="service" name="service"
                          value={formData.service} onChange={handleInputChange}
                          style={{
                            ...input, paddingRight: 40,
                            appearance: "none", WebkitAppearance: "none",
                            cursor: "pointer",
                          }}>
                          <option value="">Select a service</option>
                          {services.map((s) => (
                            <option key={s._id || s.slug} value={s.title}>{s.title}</option>
                          ))}
                          <option value="Other">Other</option>
                        </select>
                        <ChevronDown size={15} style={{
                          position: "absolute", right: 14, top: "50%",
                          transform: "translateY(-50%)", color: c.dim,
                          pointerEvents: "none",
                        }} />
                      </div>
                    </div>
                  </div>

                  <div style={{ marginBottom: 22 }}>
                    <label htmlFor="message" style={label}>Project details *</label>
                    <textarea id="message" name="message"
                      value={formData.message} onChange={handleInputChange}
                      rows={5}
                      placeholder="Tell us about your project, requirements, budget or goals..."
                      style={{ ...input, resize: "vertical", minHeight: 125 }} />
                  </div>

                  <button type="submit" disabled={submitting}
                    style={{
                      ...btnPrimary, width: "100%", minHeight: 52,
                      opacity: submitting ? 0.7 : 1,
                      cursor: submitting ? "not-allowed" : "pointer",
                      justifyContent: "center",
                    }}>
                    {submitting ? (
                      <>
                        <span style={{
                          width: 16, height: 16,
                          border: "2px solid rgba(255,255,255,0.35)",
                          borderTopColor: "#fff", borderRadius: "50%",
                          animation: "spin .8s linear infinite",
                        }} />
                        Sending your enquiry...
                      </>
                    ) : (
                      <>Send project enquiry <ArrowRight size={17} /></>
                    )}
                  </button>
                  <p style={{
                    textAlign: "center", fontSize: 11,
                    color: c.dim, margin: "14px 0 0",
                  }}>
                    Your information will only be used to respond to your enquiry.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer style={{
        position: "relative",
        overflow: "hidden",
        borderTop: `1px solid ${c.border}`,
        padding: isMobile ? "58px 18px 24px" : "76px 32px 28px",
        background: c.bg,
      }}>
        <div style={{
          ...wrap,
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : isTablet ? "1fr 1fr" : "1.5fr 0.8fr 1fr 0.9fr",
          gap: isMobile ? 36 : 42,
          paddingBottom: 48,
        }}>
          <div>
            <div style={{
              display: "flex", alignItems: "center",
              gap: 12, marginBottom: 18,
            }}>
              <div style={{
                ...iconBox(44, GRAD, "#fff"),
                fontSize: 19, fontWeight: 900,
                borderRadius: 14,
                boxShadow: "0 8px 24px rgba(99,102,241,0.25)",
              }}>
                W
              </div>
              <div>
                <div style={{
                  fontWeight: 850, fontSize: 18,
                  lineHeight: 1.1, color: c.text,
                  letterSpacing: "-0.04em",
                }}>
                  Weblytics
                </div>
                <div style={{
                  fontSize: 11, color: c.muted,
                  letterSpacing: "0.12em", fontWeight: 700,
                  textTransform: "uppercase", marginTop: 4,
                }}>
                  Studio
                </div>
              </div>
            </div>

            <p style={{
              margin: "0 0 20px", fontSize: 13,
              color: c.muted, maxWidth: 300, lineHeight: 1.9,
            }}>
              We build meaningful digital experiences through web development,
              intelligent automation and data analytics.
            </p>

            <a href={`mailto:${CONTACT_EMAIL}`}
              style={{
                display: "inline-flex", alignItems: "center",
                gap: 9, color: c.accent, fontSize: 13,
                fontWeight: 650, textDecoration: "none",
                wordBreak: "break-all",
              }}>
              <Mail size={15} /> {CONTACT_EMAIL}
            </a>
          </div>

          {[
            ["Explore", [
              { k: "about", t: "About us", f: () => go("about") },
              { k: "services", t: "Our services", f: () => go("services") },
              { k: "projects", t: "Our projects", f: () => go("projects") },
              { k: "contact", t: "Contact us", f: () => go("contact") },
            ]],
            ["What we do", services.slice(0, 5).map((s) => ({
              k: s._id || s.slug,
              t: s.title,
              f: () => handleServiceSelect(s),
            }))],
          ].map(([title, items]) => (
            <div key={title}>
              <h4 style={{
                margin: "0 0 20px", fontSize: 12,
                fontWeight: 850, letterSpacing: "0.12em",
                textTransform: "uppercase", color: c.text,
              }}>
                {title}
              </h4>
              <div style={{
                display: "flex", flexDirection: "column", gap: 14,
              }}>
                {items.map((it) => (
                  <Hover as="button" key={it.k}
                    type="button" onClick={it.f}
                    base={{
                      background: "none", border: "none",
                      color: c.muted, fontSize: 13,
                      cursor: "pointer", textAlign: "left",
                      padding: 0, fontFamily: "inherit",
                      transition: "color .2s",
                    }}
                    hover={{ color: c.accent }}>
                    {it.t}
                  </Hover>
                ))}
              </div>
            </div>
          ))}

          <div>
            <h4 style={{
              margin: "0 0 20px", fontSize: 12,
              fontWeight: 850, letterSpacing: "0.12em",
              textTransform: "uppercase", color: c.text,
            }}>
              Connect with us
            </h4>

            <p style={{
              margin: "0 0 18px", fontSize: 13,
              color: c.muted, lineHeight: 1.8,
            }}>
              Follow our journey and see what we're building.
            </p>

            <div style={{ display: "flex", gap: 10 }}>
              {[
                [INSTAGRAM_URL, <FaInstagram size={17} />, "Instagram"],
                [YOUTUBE_URL, <FaYoutube size={17} />, "YouTube"],
                [GITHUB_URL, <FaGithub size={17} />, "GitHub"],
              ].map(([href, ic, t]) => (
                <Hover as="a" key={t} href={href}
                  target="_blank" rel="noreferrer" aria-label={t}
                  base={{
                    ...iconBox(42, c.card, c.muted),
                    border: `1px solid ${c.border}`,
                    textDecoration: "none",
                    transition: "all .2s",
                    borderRadius: 13,
                  }}
                  hover={{
                    color: c.accent,
                    borderColor: c.accent,
                    transform: "translateY(-3px)",
                  }}>
                  {ic}
                </Hover>
              ))}
            </div>

            <button type="button" onClick={openWhatsApp}
              style={{
                display: "inline-flex", alignItems: "center",
                gap: 8, marginTop: 20, padding: "10px 14px",
                borderRadius: 999, border: `1px solid ${c.border}`,
                background: c.card, color: c.text,
                fontFamily: "inherit", fontSize: 12,
                fontWeight: 700, cursor: "pointer",
              }}>
              <MessageCircle size={15} color={c.success} />
              Chat on WhatsApp
            </button>
          </div>
        </div>

        <div style={{
          ...wrap,
          display: "flex", flexWrap: "wrap",
          justifyContent: "space-between", alignItems: "center",
          gap: 14, paddingTop: 22,
          borderTop: `1px solid ${c.border}`,
          fontSize: 12, color: c.dim,
        }}>
          <span>
            © {new Date().getFullYear()} Weblytics Studio. All rights reserved.
          </span>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{
              display: "inline-flex", alignItems: "center", gap: 7,
              border: "none", background: "none", color: c.muted,
              cursor: "pointer", fontFamily: "inherit", fontSize: 12,
              fontWeight: 650,
            }}>
            Back to top <ArrowRight size={14} style={{ transform: "rotate(-90deg)" }} />
          </button>
          <span>Built with purpose. Designed for growth.</span>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <button type="button" onClick={openWhatsApp} aria-label="Contact on WhatsApp"
        style={{ position: "fixed", bottom: 22, right: 22, width: 56, height: 56, borderRadius: "50%", background: "#25D366", color: "#fff",
          border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", zIndex: 90,
          boxShadow: "0 10px 26px rgba(37,211,102,0.45)", animation: "pulse 2.6s ease-out infinite" }}>
        <MessageCircle size={25} />
      </button>

      {/* Keyframes, reset and focus styles (cannot be expressed inline) */}
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
        @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(37,211,102,0.5); } 70%,100% { box-shadow: 0 0 0 16px rgba(37,211,102,0); } }
        *, *::before, *::after { box-sizing: border-box; }
        html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
        body { margin: 0; }
        button:active:not(:disabled) { transform: scale(0.97); }
        input::placeholder, textarea::placeholder { color: ${c.dim}; }
        input:focus, textarea:focus, select:focus, button:focus-visible, a:focus-visible { outline: 2px solid ${c.accent}; outline-offset: 2px; }
        select option { background: ${c.bg2}; color: ${c.text}; }
        @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
      `}</style>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/projects/:slug" element={<ProjectDetails />} />
      <Route path="*" element={
        <main style={{
          minHeight: "100vh",
          background: "#0b1020",
          color: "#f8fafc",
          display: "grid",
          placeItems: "center",
          textAlign: "center",
          padding: 24,
        }}>
          <div>
            <h1>404 — Page not found</h1>
            <Link to="/" style={{ color: "#a5b4fc" }}>Return to Homepage</Link>
          </div>
        </main>
      } />
    </Routes>
  );
}

export default function App() {
  return <AppRoutes />;
}
