import { useState, useEffect, useRef, useCallback } from "react";
import type { CSSProperties } from "react";

/* ============================================================
   CONFIG
============================================================ */
const PROFILE = {
  name: "Mugdha Shukla",
  role: "Data Science & Front-End Developer",
  tagline: "Building intelligent, user-centric products — blending data, design, and detail.",
  location: "India",
  email: "ac.mugdha14@gmail.com",
  phone: "+91-XXXXXXX164",
  resumeUrl: "https://drive.google.com/drive/u/0/folders/1H2oQZ2FN9Z3XIZpQGEbmEb6WMSMLc9Ts",
  social: {
    github: "https://github.com/AnshiiSh",
    linkedin: "https://www.linkedin.com/in/mugdha-shukla-03a5a025b/",
  },
  profilePictureUrl: "/Passport_Photograph.jpg",
};

const TECH_SKILLS = [
  { name: "Python", tags: ["Pandas", "NumPy", "Scikit-learn"] },
  { name: "Machine Learning", tags: ["Classification", "XGBoost", "SVM"] },
  { name: "Data Visualization", tags: ["Matplotlib", "Plotly"] },
  { name: "SQL", tags: ["Joins", "Window fns", "Indexes"] },
  { name: "Django", tags: ["REST", "ORM", "Auth"] },
  { name: "JavaScript", tags: ["ES6", "Fetch", "DOM"] },
  { name: "React", tags: ["Hooks", "State", "UI/UX"] },
  { name: "Android / Kotlin", tags: ["RecyclerView", "Retrofit", "Room"] },
];

const PROJECTS = [
  {
    title: "FraudShield — Fraud Detection System",
    blurb: "End-to-end fraud detection system with role-based dashboards, analytics, and ML models. Reduced false positives by 30%.",
    points: [
      "Designed cyberpunk-styled UI with admin/analyst workflows",
      "Built evaluation suite: precision, recall, F1, ROC-AUC",
      "Feature engineering and model comparison for insights",
      "Deployed with Docker, CI/CD, and monitoring",
    ],
    pills: ["React", "Python", "scikit-learn", "Tailwind"],
    link: "#",
  },
  {
    title: "PageTurner — Book Recommendation",
    blurb: "Hybrid recommendation engine with a clean web UI; moving from rule-based to ML-driven suggestions.",
    points: [
      "Simplified UI friction; building Django backend",
      "Explored content-based & collaborative signals",
      "Designed responsive front-end with modular components",
      "UI/UX focus: intuitive, engaging book discovery",
    ],
    pills: ["Django", "Python", "React", "SQL"],
    link: "#",
  },
  {
    title: "VigilAir — Smart Airport Security",
    blurb: "AI-powered surveillance system with real-time monitoring capabilities and threat detection.",
    points: [
      "Developed robust backend using Django and Flask",
      "Created responsive dashboard UI with React and Tailwind CSS",
      "Implemented motion detection algorithms with OpenCV",
      "Designed user authentication and role-based access control",
    ],
    pills: ["Django", "WebRTC", "React", "OpenCV"],
    link: "#",
  },
  {
    title: "Avenir — AI Job Intelligence Platform",
    blurb: "AI-powered job intelligence platform that helps students and early professionals become industry-ready.",
    points: [
      "AI-based career path recommendations and skill gap analysis",
      "Resume evaluation with improvement suggestions using ML models",
      "Personalized job recommendations based on user profiles",
      "Dashboard for tracking skills, opportunities, and progress",
    ],
    pills: ["React", "Tailwind", "Django", "Python", "SQL", "AI/ML"],
    link: "#",
  },
];

const EXPERIENCE = [
  {
    role: "Business Development Intern",
    org: "VidhyaShala",
    time: "Feb 2025 — Mar 2025",
    bullets: [
      "Researched market trends to identify growth opportunities",
      "Assisted in creating pitch decks and client proposals",
      "Collaborated with cross-functional teams to streamline outreach",
    ],
  },
  {
    role: "Student Mentor (Communication Domain)",
    org: "IEEE Mentorship Program",
    time: "2024 — Present",
    bullets: [
      "Guided juniors on communication, presentations, and tech roadmaps",
      "Organized peer-learning circles and feedback sessions",
    ],
  },
];

const EDUCATION = [
  {
    degree: "BCA, Computer Applications",
    org: "Teerthanker Mahaveer University, Moradabad",
    time: "2022 — 2025",
    highlights: ["Data structures, DBMS, OOP, Android, Web Dev"],
    score: "CGPA: 8.79 / 10",
  },
  {
    degree: "12th, PCM + Computer Science",
    org: "Gandhi Nagar Public School, Moradabad",
    time: "2022",
    highlights: ["Took part in NCC and Cultural events"],
    score: "60%",
  },
  {
    degree: "10th",
    org: "Gandhi Nagar Public School, Moradabad",
    time: "2020",
    highlights: ["Participated in Cricket and Badminton"],
    score: "81.2%",
  },
];

const CERTIFICATIONS = [
  { title: "Python for Data Science", issuer: "NPTEL / Coursera", year: "2024" },
  { title: "Machine Learning Foundations", issuer: "Online Certification", year: "2024" },
  { title: "Web Development Bootcamp", issuer: "Self-paced", year: "2023" },
];

const SECTION_IDS = ["about", "skills", "projects", "experience", "education", "certifications", "contact"];

/* ============================================================
   THEME — Clean & Subtle
============================================================ */
type Theme = {
  id: string; name: string;
  bg: string; surface: string;
  text: string; textSecondary: string; textMuted: string;
  border: string; borderHover: string;
  accent: string; accentSubtle: string;
  nav: string; navBorder: string;
  inputBg: string; inputBorder: string;
};

const themes: Record<string, Theme> = {
  dark: {
    id: "dark", name: "Dark",
    bg: "#111114", surface: "#1a1a1f",
    text: "#e4e4e7", textSecondary: "#a1a1aa", textMuted: "#71717a",
    border: "rgba(255,255,255,0.06)", borderHover: "rgba(255,255,255,0.12)",
    accent: "#818cf8", accentSubtle: "rgba(129,140,248,0.08)",
    nav: "rgba(17,17,20,0.8)", navBorder: "rgba(255,255,255,0.05)",
    inputBg: "#1a1a1f", inputBorder: "rgba(255,255,255,0.08)",
  },
  light: {
    id: "light", name: "Light",
    bg: "#fafafa", surface: "#ffffff",
    text: "#18181b", textSecondary: "#52525b", textMuted: "#a1a1aa",
    border: "rgba(0,0,0,0.06)", borderHover: "rgba(0,0,0,0.12)",
    accent: "#6366f1", accentSubtle: "rgba(99,102,241,0.06)",
    nav: "rgba(250,250,250,0.85)", navBorder: "rgba(0,0,0,0.05)",
    inputBg: "#ffffff", inputBorder: "rgba(0,0,0,0.1)",
  },
};

/* ============================================================
   HOOKS
============================================================ */
const useInView = (threshold = 0.15) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
};

const useScrollY = () => {
  const [y, setY] = useState(0);
  useEffect(() => {
    const h = () => setY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true }); h();
    return () => window.removeEventListener("scroll", h);
  }, []);
  return y;
};

const useMediaQuery = (q: string) => {
  const [m, setM] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mql = window.matchMedia(q);
    const h = (e: MediaQueryListEvent) => setM(e.matches);
    mql.addEventListener("change", h);
    return () => mql.removeEventListener("change", h);
  }, [q]);
  return m;
};

const useActiveSection = (ids: string[]) => {
  const [active, setActive] = useState("");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.find(e => e.isIntersecting)?.target;
        if (vis) setActive(vis.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0.01 }
    );
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [ids]);
  return active;
};

/* ============================================================
   ANIMATED SECTION WRAPPER
============================================================ */
function AnimatedSection({ children, id, delay = 0, style }: {
  children: React.ReactNode; id?: string; delay?: number; style?: CSSProperties;
}) {
  const { ref, visible } = useInView(0.08);
  return (
    <div ref={ref} id={id} style={{
      ...style,
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(24px)",
      transition: `opacity 0.8s cubic-bezier(.16,1,.3,1) ${delay}s, transform 0.8s cubic-bezier(.16,1,.3,1) ${delay}s`,
    }}>
      {children}
    </div>
  );
}

/* ============================================================
   AMBIENT BACKGROUND — visible animated atmosphere
============================================================ */
function AmbientBackground({ theme }: { theme: Theme }) {
  const isDark = theme.id === "dark";

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
      {/* Animated gradient mesh — covers the full viewport */}
      <div style={{
        position: "absolute", inset: 0,
        background: isDark
          ? "radial-gradient(ellipse 80% 60% at 10% 20%, rgba(99,102,241,0.15) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 80% 80%, rgba(139,92,246,0.12) 0%, transparent 60%)"
          : "radial-gradient(ellipse 80% 60% at 10% 20%, rgba(99,102,241,0.07) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 80% 80%, rgba(139,92,246,0.06) 0%, transparent 60%)",
        animation: "meshShift 20s ease-in-out infinite alternate",
      }} />

      {/* Large slow-drifting gradient orbs */}
      {[
        { size: 700, x: "-15%", y: "-10%", color: isDark ? "rgba(99,102,241,0.2)" : "rgba(99,102,241,0.1)", idx: 0, dur: 22 },
        { size: 550, x: "55%", y: "15%", color: isDark ? "rgba(167,139,250,0.18)" : "rgba(167,139,250,0.08)", idx: 1, dur: 28 },
        { size: 500, x: "20%", y: "55%", color: isDark ? "rgba(129,140,248,0.15)" : "rgba(129,140,248,0.07)", idx: 2, dur: 25 },
        { size: 400, x: "75%", y: "65%", color: isDark ? "rgba(139,92,246,0.16)" : "rgba(139,92,246,0.07)", idx: 3, dur: 30 },
      ].map((orb) => (
        <div key={orb.idx} style={{
          position: "absolute",
          width: orb.size,
          height: orb.size,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
          left: orb.x,
          top: orb.y,
          animation: `ambientFloat${orb.idx} ${orb.dur}s ease-in-out infinite`,
          filter: "blur(60px)",
        }} />
      ))}

      {/* Faint dot grid overlay */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `radial-gradient(${isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)"} 1px, transparent 1px)`,
        backgroundSize: "28px 28px",
      }} />

      {/* Floating particles — small dots drifting upward */}
      {[...Array(12)].map((_, i) => (
        <div key={`particle-${i}`} style={{
          position: "absolute",
          width: 2 + (i % 3),
          height: 2 + (i % 3),
          borderRadius: "50%",
          background: isDark ? `rgba(129,140,248,${0.15 + (i % 4) * 0.08})` : `rgba(99,102,241,${0.1 + (i % 4) * 0.05})`,
          left: `${5 + i * 8}%`,
          bottom: `-${5 + (i % 5) * 3}%`,
          animation: `particleRise ${14 + i * 2}s linear infinite`,
          animationDelay: `${i * 1.5}s`,
        }} />
      ))}

      {/* Horizontal light beam sweep */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0,
        height: 200,
        background: `linear-gradient(180deg, transparent, ${isDark ? "rgba(99,102,241,0.04)" : "rgba(99,102,241,0.02)"}, transparent)`,
        animation: "beamSweep 8s ease-in-out infinite",
      }} />
    </div>
  );
}

/* ============================================================
   NAVBAR
============================================================ */
function Navbar({ themeName, setTheme, activeSection, isMobile }: {
  themeName: string; setTheme: (t: string) => void; activeSection: string; isMobile: boolean;
}) {
  const theme = themes[themeName];
  const scrollY = useScrollY();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = scrollY > 50;

  const navStyle: CSSProperties = {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    background: scrolled ? theme.nav : "transparent",
    backdropFilter: scrolled ? "blur(24px) saturate(1.2)" : "none",
    WebkitBackdropFilter: scrolled ? "blur(24px) saturate(1.2)" : "none",
    borderBottom: scrolled ? `1px solid ${theme.navBorder}` : "1px solid transparent",
    transition: "all 0.4s ease",
    padding: isMobile ? "0.8rem 1.2rem" : "0.8rem 2.5rem",
  };

  const linkBase: CSSProperties = {
    textDecoration: "none", fontWeight: 500, fontSize: "0.85rem",
    letterSpacing: "0.02em", textTransform: "capitalize",
    padding: "0.4rem 0.75rem", borderRadius: "6px",
    transition: "all 0.2s ease",
  };

  return (
    <>
      <nav style={navStyle} aria-label="Primary">
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <a href="#" style={{
            fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "1.15rem",
            color: theme.text, textDecoration: "none", letterSpacing: "-0.02em",
          }}>
            Mugdha<span style={{ color: theme.accent }}>.</span>
          </a>

          {isMobile ? (
            <button onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu" style={{
              background: "transparent", padding: 8, display: "flex", flexDirection: "column", gap: 5,
            }}>
              <span style={{ width: 20, height: 1.5, background: theme.text, borderRadius: 2, transition: "all .3s", transform: menuOpen ? "rotate(45deg) translate(4px,4px)" : "none" }} />
              <span style={{ width: 20, height: 1.5, background: theme.text, borderRadius: 2, transition: "all .3s", opacity: menuOpen ? 0 : 1 }} />
              <span style={{ width: 20, height: 1.5, background: theme.text, borderRadius: 2, transition: "all .3s", transform: menuOpen ? "rotate(-45deg) translate(4px,-4px)" : "none" }} />
            </button>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
              {SECTION_IDS.map(id => (
                <a key={id} href={`#${id}`} style={{
                  ...linkBase,
                  color: activeSection === id ? theme.accent : theme.textSecondary,
                  background: activeSection === id ? theme.accentSubtle : "transparent",
                }}>{id}</a>
              ))}
              <div style={{ width: 1, height: 20, background: theme.border, margin: "0 0.75rem" }} />
              <button
                onClick={() => setTheme(themeName === "dark" ? "light" : "dark")}
                title={`Switch to ${themeName === "dark" ? "light" : "dark"} mode`}
                style={{
                  width: 32, height: 32, borderRadius: "50%",
                  background: theme.accentSubtle, border: `1px solid ${theme.border}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "0.9rem", transition: "all .2s",
                }}
              >
                {themeName === "dark" ? "☀️" : "🌙"}
              </button>
              <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer" style={{
                marginLeft: 8, padding: "0.45rem 1.1rem", borderRadius: 8,
                background: theme.accent, color: "#fff",
                fontWeight: 600, fontSize: "0.82rem", textDecoration: "none",
                transition: "opacity .2s",
              }}>Resume</a>
            </div>
          )}
        </div>
      </nav>

      {isMobile && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 99,
          background: theme.bg, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: "1.5rem",
          transition: "transform .35s cubic-bezier(.4,0,.2,1), opacity .35s",
          transform: menuOpen ? "translateY(0)" : "translateY(-110%)",
          opacity: menuOpen ? 1 : 0,
        }}>
          {SECTION_IDS.map(id => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}
              style={{ ...linkBase, color: activeSection === id ? theme.accent : theme.text, fontSize: "1.1rem" }}>
              {id}
            </a>
          ))}
          <div style={{ width: 40, height: 1, background: theme.border, margin: "0.5rem 0" }} />
          <button
            onClick={() => { setTheme(themeName === "dark" ? "light" : "dark"); setMenuOpen(false); }}
            style={{ background: theme.accentSubtle, border: `1px solid ${theme.border}`, borderRadius: 8, padding: "0.5rem 1.5rem", color: theme.text, fontWeight: 500 }}
          >{themeName === "dark" ? "Light Mode" : "Dark Mode"}</button>
          <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)} style={{
            padding: "0.5rem 2rem", borderRadius: 8, background: theme.accent, color: "#fff", fontWeight: 600, textDecoration: "none",
          }}>Resume</a>
        </div>
      )}
    </>
  );
}

/* ============================================================
   HERO — Clean and minimal
============================================================ */
function Hero({ theme, isMobile }: { theme: Theme; isMobile: boolean }) {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);

  return (
    <section id="home" style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      position: "relative", zIndex: 1,
      padding: isMobile ? "7rem 1.2rem 3rem" : "0 2.5rem",
    }}>
      <div style={{
        maxWidth: 1100, margin: "0 auto", width: "100%",
        display: "flex", flexDirection: isMobile ? "column-reverse" : "row",
        alignItems: "center", gap: isMobile ? "2.5rem" : "5rem",
      }}>
        {/* Text */}
        <div style={{
          flex: 2, textAlign: isMobile ? "center" : "left",
          opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(20px)",
          transition: "all 1s cubic-bezier(.16,1,.3,1)",
        }}>
          <p style={{
            fontSize: "0.85rem", fontWeight: 500, letterSpacing: "0.08em",
            textTransform: "uppercase", color: theme.accent, marginBottom: "1rem",
          }}>
            Open for opportunities
          </p>

          <h1 style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: isMobile ? "2.2rem" : "3.5rem",
            fontWeight: 700, lineHeight: 1.1,
            margin: "0 0 1.2rem",
            color: theme.text, letterSpacing: "-0.03em",
          }}>
            Hi, I'm Mugdha Shukla.
          </h1>

          <p style={{
            fontSize: isMobile ? "1rem" : "1.15rem", color: theme.textSecondary,
            lineHeight: 1.7, maxWidth: 520,
            margin: isMobile ? "0 auto 2rem" : "0 0 2rem",
          }}>
            {PROFILE.tagline}
          </p>

          <div style={{
            display: "flex", gap: "0.75rem", flexWrap: "wrap",
            justifyContent: isMobile ? "center" : "flex-start",
          }}>
            <a href="#projects" style={{
              padding: "0.7rem 1.5rem", borderRadius: 8, fontWeight: 600,
              background: theme.accent, color: "#fff",
              textDecoration: "none", fontSize: "0.9rem",
              transition: "opacity .2s",
            }}>View Projects</a>
            <a href="#contact" style={{
              padding: "0.7rem 1.5rem", borderRadius: 8, fontWeight: 600,
              background: "transparent", color: theme.text,
              border: `1px solid ${theme.border}`, textDecoration: "none",
              fontSize: "0.9rem", transition: "all .2s",
            }}>Contact Me</a>
          </div>

          <div style={{
            marginTop: "2rem", display: "flex", gap: "1.2rem",
            justifyContent: isMobile ? "center" : "flex-start",
          }}>
            {[
              { label: "GitHub", url: PROFILE.social.github },
              { label: "LinkedIn", url: PROFILE.social.linkedin },
            ].map(s => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer" style={{
                color: theme.textMuted, textDecoration: "none", fontWeight: 500,
                fontSize: "0.85rem", transition: "color .2s",
                borderBottom: `1px solid ${theme.border}`, paddingBottom: 2,
              }}>
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>

        {/* Photo */}
        <div style={{
          flex: 1, display: "flex", justifyContent: "center",
          opacity: loaded ? 1 : 0, transform: loaded ? "scale(1)" : "scale(0.95)",
          transition: "all 1s cubic-bezier(.16,1,.3,1) 0.15s",
        }}>
          <img src={PROFILE.profilePictureUrl} alt={PROFILE.name} style={{
            width: isMobile ? 180 : 280, height: isMobile ? 180 : 280,
            borderRadius: "50%", objectFit: "cover",
            border: `2px solid ${theme.border}`,
            filter: "grayscale(10%)",
          }} />
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SECTION TITLE
============================================================ */
function SectionTitle({ children, theme, isMobile }: { children: string; theme: Theme; isMobile: boolean }) {
  return (
    <h2 style={{
      fontFamily: "'Outfit', sans-serif",
      fontSize: isMobile ? "1.6rem" : "2rem",
      fontWeight: 700, textAlign: "left",
      color: theme.text, letterSpacing: "-0.02em",
      marginBottom: isMobile ? "1.5rem" : "2rem",
      paddingBottom: "0.75rem",
      borderBottom: `1px solid ${theme.border}`,
    }}>{children}</h2>
  );
}

/* ============================================================
   CARD HELPER
============================================================ */
function card(theme: Theme): CSSProperties {
  return {
    background: theme.surface,
    borderRadius: 12,
    border: `1px solid ${theme.border}`,
    padding: "1.5rem",
    transition: "border-color 0.3s ease, box-shadow 0.3s ease",
  };
}

/* ============================================================
   ABOUT
============================================================ */
function About({ theme, isMobile }: { theme: Theme; isMobile: boolean }) {
  return (
    <AnimatedSection id="about" style={{ padding: isMobile ? "3rem 0" : "5rem 0" }}>
      <SectionTitle theme={theme} isMobile={isMobile}>About</SectionTitle>
      <div style={{ ...card(theme), lineHeight: 1.8, maxWidth: 760 }}>
        <p style={{ marginBottom: "1rem", color: theme.textSecondary }}>
          Hello! I'm <strong style={{ color: theme.text }}>Mugdha Shukla</strong>, a BCA graduate with a deep passion for technology and continuous learning.
        </p>
        <p style={{ marginBottom: "1rem", color: theme.textSecondary }}>
          I have hands-on experience in <strong style={{ color: theme.text }}>Web Development, Android Development, AI/ML, and Data Science</strong>. I enjoy turning ideas into reality through code — from designing frontends to building intelligent systems.
        </p>
        <p style={{ marginBottom: "1rem", color: theme.textSecondary }}>
          Outside of coding, I am an avid reader and a student mentor in the IEEE mentorship program, where I guide peers in communication and soft skills.
        </p>
        <p style={{ color: theme.textSecondary }}>
          Currently, I'm preparing for the AFCAT and SSC Level Civil Examination (2026), aiming to combine my technical knowledge with public service.
        </p>
      </div>
    </AnimatedSection>
  );
}

/* ============================================================
   SKILLS
============================================================ */
function Skills({ theme, isMobile }: { theme: Theme; isMobile: boolean }) {
  return (
    <AnimatedSection id="skills" style={{ padding: isMobile ? "3rem 0" : "5rem 0" }}>
      <SectionTitle theme={theme} isMobile={isMobile}>Skills</SectionTitle>
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)",
        gap: isMobile ? "0.75rem" : "1rem",
      }}>
        {TECH_SKILLS.map((s, i) => {
          const { ref, visible } = useInView(0.1);
          return (
            <div key={s.name} ref={ref} style={{
              ...card(theme), textAlign: "center",
              padding: isMobile ? "1rem 0.75rem" : "1.25rem",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(16px)",
              transition: `all 0.6s cubic-bezier(.16,1,.3,1) ${i * 0.05}s`,
            }}>
              <h3 style={{ margin: 0, fontSize: "0.95rem", fontWeight: 600, color: theme.text }}>{s.name}</h3>
              <p style={{ fontSize: "0.75rem", color: theme.textMuted, marginTop: "0.5rem", lineHeight: 1.5 }}>
                {s.tags.join(" · ")}
              </p>
            </div>
          );
        })}
      </div>
    </AnimatedSection>
  );
}

/* ============================================================
   PROJECTS
============================================================ */
function Projects({ theme, isMobile }: { theme: Theme; isMobile: boolean }) {
  return (
    <AnimatedSection id="projects" style={{ padding: isMobile ? "3rem 0" : "5rem 0" }}>
      <SectionTitle theme={theme} isMobile={isMobile}>Projects</SectionTitle>
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
        gap: isMobile ? "1rem" : "1.25rem",
      }}>
        {PROJECTS.map((p, i) => {
          const { ref, visible } = useInView(0.1);
          return (
            <div key={p.title} ref={ref} style={{
              ...card(theme), display: "flex", flexDirection: "column",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: `all 0.7s cubic-bezier(.16,1,.3,1) ${i * 0.08}s`,
            }}>
              <h3 style={{ margin: "0 0 0.5rem", fontSize: "1.05rem", fontWeight: 600, color: theme.text }}>
                {p.title}
              </h3>
              <p style={{ fontSize: "0.88rem", color: theme.textSecondary, lineHeight: 1.6, marginBottom: "0.75rem" }}>
                {p.blurb}
              </p>
              <ul style={{
                paddingLeft: 16, fontSize: "0.82rem", color: theme.textMuted,
                lineHeight: 1.7, flex: 1, margin: 0,
              }}>
                {p.points.map((pt, j) => <li key={j} style={{ marginBottom: "0.2rem" }}>{pt}</li>)}
              </ul>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: "1rem" }}>
                {p.pills.map(pill => (
                  <span key={pill} style={{
                    background: theme.accentSubtle, color: theme.accent,
                    padding: "0.2rem 0.6rem", borderRadius: 6,
                    fontSize: "0.72rem", fontWeight: 500,
                    border: `1px solid ${theme.border}`,
                  }}>{pill}</span>
                ))}
              </div>
              {p.link !== "#" && (
                <a href={p.link} target="_blank" rel="noreferrer" style={{
                  display: "inline-block", marginTop: "0.75rem",
                  color: theme.accent, fontWeight: 500, fontSize: "0.85rem",
                  textDecoration: "none",
                }}>
                  View Details →
                </a>
              )}
            </div>
          );
        })}
      </div>
    </AnimatedSection>
  );
}

/* ============================================================
   EXPERIENCE — Clean timeline
============================================================ */
function Experience({ theme, isMobile }: { theme: Theme; isMobile: boolean }) {
  return (
    <AnimatedSection id="experience" style={{ padding: isMobile ? "3rem 0" : "5rem 0" }}>
      <SectionTitle theme={theme} isMobile={isMobile}>Experience</SectionTitle>
      <div style={{ maxWidth: 760, display: "flex", flexDirection: "column", gap: "1rem" }}>
        {EXPERIENCE.map((exp, i) => {
          const { ref, visible } = useInView(0.15);
          return (
            <div key={exp.role} ref={ref} style={{
              ...card(theme),
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(16px)",
              transition: `all 0.6s cubic-bezier(.16,1,.3,1) ${i * 0.1}s`,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.5rem" }}>
                <h3 style={{ margin: 0, fontSize: "1rem", fontWeight: 600, color: theme.text }}>{exp.role}</h3>
                <span style={{ fontSize: "0.78rem", color: theme.textMuted, fontWeight: 500 }}>{exp.time}</span>
              </div>
              <p style={{ color: theme.accent, fontSize: "0.82rem", fontWeight: 500, margin: "0.25rem 0 0.75rem" }}>
                {exp.org}
              </p>
              <ul style={{ paddingLeft: 16, fontSize: "0.85rem", color: theme.textSecondary, lineHeight: 1.7, margin: 0 }}>
                {exp.bullets.map((b, j) => <li key={j}>{b}</li>)}
              </ul>
            </div>
          );
        })}
      </div>
    </AnimatedSection>
  );
}

/* ============================================================
   EDUCATION
============================================================ */
function Education({ theme, isMobile }: { theme: Theme; isMobile: boolean }) {
  return (
    <AnimatedSection id="education" style={{ padding: isMobile ? "3rem 0" : "5rem 0" }}>
      <SectionTitle theme={theme} isMobile={isMobile}>Education</SectionTitle>
      <div style={{ maxWidth: 760, display: "flex", flexDirection: "column", gap: "1rem" }}>
        {EDUCATION.map((ed, i) => {
          const { ref, visible } = useInView(0.15);
          return (
            <div key={ed.degree} ref={ref} style={{
              ...card(theme),
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(16px)",
              transition: `all 0.6s cubic-bezier(.16,1,.3,1) ${i * 0.1}s`,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.5rem" }}>
                <h3 style={{ margin: 0, fontSize: "1rem", fontWeight: 600, color: theme.text }}>{ed.degree}</h3>
                <span style={{ fontSize: "0.78rem", color: theme.textMuted, fontWeight: 500 }}>{ed.time}</span>
              </div>
              <p style={{ color: theme.accent, fontSize: "0.82rem", fontWeight: 500, margin: "0.25rem 0 0.4rem" }}>
                {ed.org}
              </p>
              <p style={{ color: theme.textSecondary, fontSize: "0.82rem", margin: "0.2rem 0" }}>
                {ed.score}
              </p>
              <p style={{ color: theme.textMuted, fontSize: "0.8rem", margin: 0 }}>
                {ed.highlights.join(", ")}
              </p>
            </div>
          );
        })}
      </div>
    </AnimatedSection>
  );
}

/* ============================================================
   CERTIFICATIONS
============================================================ */
function Certifications({ theme, isMobile }: { theme: Theme; isMobile: boolean }) {
  return (
    <AnimatedSection id="certifications" style={{ padding: isMobile ? "3rem 0" : "5rem 0" }}>
      <SectionTitle theme={theme} isMobile={isMobile}>Certifications</SectionTitle>
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
        gap: "1rem", maxWidth: 760,
      }}>
        {CERTIFICATIONS.map((c, i) => {
          const { ref, visible } = useInView(0.15);
          return (
            <div key={c.title} ref={ref} style={{
              ...card(theme),
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(16px)",
              transition: `all 0.5s cubic-bezier(.16,1,.3,1) ${i * 0.08}s`,
            }}>
              <h3 style={{ fontSize: "0.9rem", fontWeight: 600, color: theme.text, margin: "0 0 0.25rem" }}>
                {c.title}
              </h3>
              <p style={{ fontSize: "0.78rem", color: theme.textSecondary, margin: 0 }}>{c.issuer}</p>
              <p style={{ fontSize: "0.72rem", color: theme.textMuted, marginTop: "0.3rem" }}>{c.year}</p>
            </div>
          );
        })}
      </div>
    </AnimatedSection>
  );
}

/* ============================================================
   CONTACT
============================================================ */
function Contact({ theme, isMobile }: { theme: Theme; isMobile: boolean }) {
  const handleSubmit = useCallback((e: React.FormEvent) => { e.preventDefault(); alert("Message sent! (Demo)"); }, []);

  const inputStyle: CSSProperties = {
    padding: "0.75rem 0.9rem", borderRadius: 8,
    border: `1px solid ${theme.inputBorder}`,
    background: theme.inputBg, color: theme.text,
    fontSize: "0.88rem", fontFamily: "inherit", outline: "none",
    transition: "border-color .2s",
  };

  return (
    <AnimatedSection id="contact" style={{ padding: isMobile ? "3rem 0" : "5rem 0" }}>
      <SectionTitle theme={theme} isMobile={isMobile}>Contact</SectionTitle>
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
        gap: "2rem", maxWidth: 760,
      }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <p style={{ color: theme.textSecondary, lineHeight: 1.7, fontSize: "0.9rem" }}>
            Let's build something together. Whether you have a project in mind or just want to say hi, feel free to reach out.
          </p>
          {[
            { label: PROFILE.email, href: `mailto:${PROFILE.email}` },
            { label: "GitHub", href: PROFILE.social.github },
            { label: "LinkedIn", href: PROFILE.social.linkedin },
          ].map(c => (
            <a key={c.label} href={c.href} target="_blank" rel="noreferrer" style={{
              display: "flex", alignItems: "center",
              color: theme.text, textDecoration: "none", fontWeight: 500,
              padding: "0.6rem 0.9rem", borderRadius: 8, fontSize: "0.85rem",
              background: theme.accentSubtle, border: `1px solid ${theme.border}`,
              transition: "border-color .2s",
            }}>
              {c.label}
            </a>
          ))}
        </div>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <input type="text" placeholder="Your Name" required style={inputStyle} />
          <input type="email" placeholder="Your Email" required style={inputStyle} />
          <textarea placeholder="Your Message" rows={4} required style={{ ...inputStyle, resize: "vertical" }} />
          <button type="submit" style={{
            padding: "0.7rem 1.5rem", borderRadius: 8, fontWeight: 600,
            background: theme.accent, color: "#fff",
            fontSize: "0.85rem", transition: "opacity .2s",
          }}>Send Message</button>
        </form>
      </div>
    </AnimatedSection>
  );
}

/* ============================================================
   FOOTER
============================================================ */
function Footer({ theme }: { theme: Theme }) {
  return (
    <footer style={{
      textAlign: "center", padding: "2.5rem 1rem",
      borderTop: `1px solid ${theme.border}`, color: theme.textMuted,
      fontSize: "0.8rem", marginTop: "2rem",
    }}>
      <p>Designed & Built by <span style={{ color: theme.text, fontWeight: 500 }}>{PROFILE.name}</span></p>
      <p style={{ marginTop: 4 }}>© {new Date().getFullYear()}</p>
    </footer>
  );
}

/* ============================================================
   SCROLL TO TOP
============================================================ */
function ScrollToTop({ show, theme }: { show: boolean; theme: Theme }) {
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Scroll to top"
      style={{
        position: "fixed", bottom: 24, right: 24, width: 40, height: 40,
        borderRadius: 8, background: theme.surface,
        color: theme.text, fontSize: 16,
        display: "flex", alignItems: "center", justifyContent: "center",
        border: `1px solid ${theme.border}`,
        opacity: show ? 1 : 0, transform: show ? "translateY(0)" : "translateY(60px)",
        transition: "all .3s ease", zIndex: 1000,
      }}>↑</button>
  );
}

/* ============================================================
   APP
============================================================ */
export default function App() {
  const [themeName, setThemeName] = useState<string>("dark");
  const theme = themes[themeName] || themes.dark;
  const scrollY = useScrollY();
  const isMobile = useMediaQuery("(max-width: 768px)");
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <div style={{
      fontFamily: "'Inter', 'Outfit', -apple-system, BlinkMacSystemFont, sans-serif",
      color: theme.text,
      background: theme.bg,
      minHeight: "100vh",
      position: "relative",
      transition: "background 0.4s ease, color 0.4s ease",
    }}>
      <AmbientBackground theme={theme} />
      <Navbar themeName={themeName} setTheme={setThemeName} activeSection={activeSection} isMobile={isMobile} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Hero theme={theme} isMobile={isMobile} />
        <main style={{ maxWidth: 1100, margin: "0 auto", padding: isMobile ? "0 1.2rem" : "0 2.5rem" }}>
          <About theme={theme} isMobile={isMobile} />
          <Skills theme={theme} isMobile={isMobile} />
          <Projects theme={theme} isMobile={isMobile} />
          <Experience theme={theme} isMobile={isMobile} />
          <Education theme={theme} isMobile={isMobile} />
          <Certifications theme={theme} isMobile={isMobile} />
          <Contact theme={theme} isMobile={isMobile} />
        </main>
        <Footer theme={theme} />
      </div>
      <ScrollToTop show={scrollY > 400} theme={theme} />
    </div>
  );
}
