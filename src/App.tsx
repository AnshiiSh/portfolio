import React, { useState, useEffect, useRef } from "react";

/* -----------------------------------------------------------
   CONFIG — personalize these
----------------------------------------------------------- */
const PROFILE = {
  name: "Mugdha Shukla",
  role: "Data Science, Front-End Enthusiast",
  tagline:
    "I build intelligent, user-centric products—blending data, design, and detail.",
  location: "India",
  email: "ac.mugdha14@gmail.com",
  phone: "+91-XXXXXXX164",
  resumeUrl: "https://drive.google.com/drive/u/0/folders/1H2oQZ2FN9Z3XIZpQGEbmEb6WMSMLc9Ts", // put drive link or file path
  social: {
    github: "https://github.com/AnshiiSh",
    linkedin: "https://www.linkedin.com/in/mugdha-shukla-03a5a025b/",
  },
  profilePictureUrl: "/Passport_Photograph.jpg", // put image link or file path
};

const TECH_SKILLS = [
  { name: "Python", level: 85, tags: ["Pandas", "NumPy", "Scikit-learn"] },
  { name: "Machine Learning", level: 80, tags: ["Classification", "XGBoost", "SVM"] },
  { name: "Data Viz", level: 75, tags: ["Matplotlib", "Plotly"] },
  { name: "SQL", level: 78, tags: ["Joins", "Window fns", "Indexes"] },
  { name: "Django", level: 72, tags: ["REST", "ORM", "Auth"] },
  { name: "JavaScript", level: 70, tags: ["ES6", "Fetch", "DOM"] },
  { name: "React", level: 74, tags: ["Hooks", "State", "UI/UX"] },
  { name: "Android/Kotlin", level: 60, tags: ["RecyclerView", "Retrofit", "Room"] },
];

const PROJECTS = [
  {
    title: "FraudShield-FDS",
    blurb:
      "End-to-end fraud detection system with role-based dashboards, analytics, and ML models. Reduced false positives by 30%.",
    points: [
      "Designed cyberpunk-styled UI with admin/analyst workflows",
      "Built evaluation suite: precision, recall, F1, ROC-AUC",
      "Feature engineering and model comparison for insights",
      " Deployed with Docker, CI/CD, and monitoring",
    ],
    pills: ["React", "Python", "scikit-learn", "Tailwind"],
    link: "#",
  },
  {
    title: "PageTurner — Book Recommendation System",
    blurb:
      "Hybrid recommendation engine with a clean web UI; moving from rule-based to ML-driven suggestions.Created a sleek web interface for book discovery.",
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
    title: "VigilAir — AI Based Smart Airport Security System",
    blurb:
      " A comprehensive surveillance system with real-time monitoring capabilities. My role involved developing the backend infrastructure and integrating machine learning models for threat detection.",
    points: [
      "Developed robust backend using Django and Flask",
      "Created the responsive dashboard UI with React and Tailwind CSS",
      "Implemented motion detection algorithms with OpenCV and Python",
      "Designed the user authenticationand role-based access control system",
    ],
    pills: ["Django", "WebRTC", "React", "OpenCV"],
    link: "#",
  },
];

const EXPERIENCE = [
  {
    role: "Student Mentor (Communication Domain)",
    org: "IEEE Mentorship Program",
    time: "2024 — Present",
    bullets: [
      "Guided juniors on communication, presentations, and tech roadmaps",
      "Organized peer-learning circles and feedback sessions",
    ],
  },
    {
    role: "Business Development Intern",
    org: "VidhyaShala ",
    time: "Feb 2025-March 2025",
    bullets: [
      "Researched market trends to identify growth opportunities",
      "Assisted in creating pitch decks and client proposals",
      " Collaborated with cross-functional teams to streamline outreach",
    ],
  },
];

const EDUCATION = [
  {
    degree: "BCA, Computer Applications",
    org: "Teerthanker Mahaveer University, Moradabad",
    time: "2022— 2025",
    highlights: ["Data structures, DBMS, OOP, Android, Web Dev"],
    cgpa: "8.79/10",
  },
  {
    degree: "12th, PCM+CS",
    org: "Gandhi Nagar Public School, Moradabad",
    time: "2022",
    highlights: ["Took part in NCC and Cultural events"],
    percentage: "60%",
  },
  {
    degree: "10th",
    org: "Gandhi Nagar Public School, Moradabad",
    time: "2020",
    highlights: ["Participated in Cricket and Badminton competitions"],
    percentage: "81.2%",
  },
];

const SECTION_IDS = ["about", "skills", "projects", "experience", "education", "contact"];

/* -----------------------------------------------------------
   THEME CONFIG  (added id to fix light/dark checks)
----------------------------------------------------------- */
type Theme = {
  id: string;
  name: string;
  background: string;
  text: string;
  subtleText: string;
  cardBg: string;
  navbarBg: string;
  borderColor: string;
  primary: string;
  secondary: string;
  secondaryText: string;
  dotColor: string;
};

const themes: Record<string, Theme> = {
  light: {
    id: "light",
    name: "Light",
    background: "linear-gradient(to bottom right, #f4f7f9, #e2e8f0)",
    text: "#2d3748",
    subtleText: "#718096",
    cardBg: "white",
    navbarBg: "rgba(255, 255, 255, 0.8)",
    borderColor: "#e2e8f0",
    primary: "#4299e1",
    secondary: "#edf2f7",
    secondaryText: "#2d3748",
    dotColor: "#2d3748",
  },
  dark: {
    id: "dark",
    name: "Dark",
    background: "linear-gradient(to bottom right, #1a202c, #2d3748)",
    text: "#e2e8f0",
    subtleText: "#a0aec0",
    cardBg: "#2d3748",
    navbarBg: "rgba(26, 32, 44, 0.8)",
    borderColor: "#4a5568",
    primary: "#4299e1",
    secondary: "#4a5568",
    secondaryText: "#e2e8f0",
    dotColor: "#e2e8f0",
  },
  ocean: {
    id: "ocean",
    name: "Ocean Blue",
    background: "linear-gradient(to bottom right, #ebf8ff, #bee3f8)",
    text: "#2c5282",
    subtleText: "#4299e1",
    cardBg: "white",
    navbarBg: "rgba(235, 248, 255, 0.8)",
    borderColor: "#bee3f8",
    primary: "#3182ce",
    secondary: "#ebf8ff",
    secondaryText: "#2b6cb0",
    dotColor: "#3182ce",
  },
  forest: {
    id: "forest",
    name: "Forest Green",
    background: "linear-gradient(to bottom right, #f0fff4, #c6f6d5)",
    text: "#2f855a",
    subtleText: "#48bb78",
    cardBg: "white",
    navbarBg: "rgba(240, 255, 244, 0.8)",
    borderColor: "#c6f6d5",
    primary: "#38a169",
    secondary: "#f0fff4",
    secondaryText: "#2f855a",
    dotColor: "#38a169",
  },
};

/* -----------------------------------------------------------
   HOOKS
----------------------------------------------------------- */
const useTypewriter = (text:string, speed = 50) => {
  const [displayText, setDisplayText] = useState("");
  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < text.length) {
        setDisplayText(text.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, speed);
    return () => clearInterval(typingInterval);
  }, [text, speed]);
  return displayText;
};

const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState<{ width: number | undefined; height: number | undefined }>({ 
    width: undefined,
    height: undefined 
  });
  useEffect(() => {
    const handleResize = () =>
      setWindowSize({ 
        width: window.innerWidth || document.documentElement.clientWidth,
        height: window.innerHeight || document.documentElement.clientHeight
      });
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return windowSize;
};

const useScrollPosition = () => {
  const [scrollPosition, setScrollPosition] = useState(0);
  useEffect(() => {
    const updatePosition = () => setScrollPosition(window.pageYOffset);
    window.addEventListener("scroll", updatePosition, { passive: true });
    updatePosition();
    return () => window.removeEventListener("scroll", updatePosition);
  }, []);
  return scrollPosition;
};

const useActiveSection = (sectionIds: string[]) => {
  const [activeSection, setActiveSection] = useState("");
 const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
      if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)?.target;
        if (visible) setActiveSection(visible.id);
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0.01 }
    );

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (observer.current) {
      elements.forEach((el) => observer.current!.observe(el));
    }

    return () => {
      if (observer.current) {
        elements.forEach((el) => {
          if (observer.current) observer.current.unobserve(el);
        });
        observer.current.disconnect();
      }
    };
  }, [sectionIds]);

  return activeSection;
};

// Custom hook for detecting screen orientation
const useScreenOrientation = () => {
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>(
    window.matchMedia('(orientation: portrait)').matches ? 'portrait' : 'landscape'
  );

  useEffect(() => {
    const handleOrientationChange = (e: MediaQueryListEvent) => {
      setOrientation(e.matches ? 'portrait' : 'landscape');
    };

    const mediaQuery = window.matchMedia('(orientation: portrait)');
    mediaQuery.addEventListener('change', handleOrientationChange);

    return () => {
      mediaQuery.removeEventListener('change', handleOrientationChange);
    };
  }, []);

  return orientation;
};

/* -----------------------------------------------------------
   MAIN
----------------------------------------------------------- */
export default function App() {
  const [themeName, setThemeName] = useState<keyof typeof themes>("light");
  const theme = themes[themeName] || themes.light;

  const { width } = useWindowSize();
  const scrollPosition = useScrollPosition();
  const orientation = useScreenOrientation();
  const isMobile = width !== undefined && width < 768;
  const isTablet = width !== undefined && width >= 768 && width < 1024;
  const isDesktop = width !== undefined && width >= 1024;
  const currentStyles = styles(theme, isMobile, isTablet, isDesktop, orientation);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const styleTag = document.createElement("style");
    styleTag.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');
      html { scroll-behavior: smooth; }
      /* Prevent layout shift due to scrollbar on large desktops */
      body { overflow-y: scroll; }
    `;
    document.head.appendChild(styleTag);
    return () => {
      document.head.removeChild(styleTag);
    };
  }, []);

  return (
    <div style={currentStyles.app}>
      <Navbar
        currentTheme={themeName}
        setTheme={setThemeName}
        availableThemes={Object.keys(themes)}
        isMobile={isMobile}
        activeSection={activeSection}
      />
      <Hero styles={currentStyles} />
      <main style={currentStyles.mainContent}>
        <About styles={currentStyles} />
        <Skills styles={currentStyles} />
        <Projects styles={currentStyles} />
        <Experience styles={currentStyles} />
        <Education styles={currentStyles} />
        <Contact styles={currentStyles} />
      </main>
      <Footer styles={currentStyles} />
      <ScrollToTopButton show={scrollPosition > 300} styles={currentStyles} />
    </div>
  );
}

/* -----------------------------------------------------------
   SUB-COMPONENTS
----------------------------------------------------------- */
function Navbar({ currentTheme, setTheme, availableThemes, isMobile, activeSection }: {
  currentTheme: string;
  setTheme: (theme: string) => void;
  availableThemes: string[];
  isMobile: boolean;
  activeSection: string;
}) {
  const theme = themes[currentTheme as keyof typeof themes] || themes.light;
  const { width } = useWindowSize();
  const orientation = useScreenOrientation();
  const isTablet = width !== undefined && width >= 768 && width < 1024;
  const isDesktop = width !== undefined && width >= 1024;
  const currentStyles = styles(theme, isMobile, isTablet, isDesktop, orientation);
  const [menuOpen, setMenuOpen] = useState(false);

  const NavLinks = () =>
    SECTION_IDS.map((id) => (
      <a
        key={id}
        href={`#${id}`}
        style={
          activeSection === id
            ? { ...currentStyles.navLink, ...currentStyles.navLinkActive }
            : currentStyles.navLink
        }
        onClick={() => setMenuOpen(false)}
      >
        {id.charAt(0).toUpperCase() + id.slice(1)}
      </a>
    ));

  return (
    <>
      <nav style={currentStyles.navbar as React.CSSProperties} aria-label="Primary">
        <div style={currentStyles.navbarContent}>
          <a href="#" style={currentStyles.navLogo} aria-label="Home">
            ✨ Mugdha
          </a>
          {isMobile ? (
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              style={currentStyles.hamburgerButton}
            >
              <span
                style={{
                  ...currentStyles.hamburgerLine,
                  ...(menuOpen ? currentStyles.hamburgerLine1Open : {}),
                }}
              />
              <span
                style={{
                  ...currentStyles.hamburgerLine,
                  ...(menuOpen ? currentStyles.hamburgerLine2Open : {}),
                }}
              />
              <span
                style={{
                  ...currentStyles.hamburgerLine,
                  ...(menuOpen ? currentStyles.hamburgerLine3Open : {}),
                }}
              />
            </button>
          ) : (
            <div style={currentStyles.navLinksContainer}>
              <NavLinks />
              <div style={currentStyles.themeSelector}>
                {availableThemes.map((name) => (
                  <button
                    type="button"
                    key={name}
                    onClick={() => setTheme(name)}
                    title={`Switch to ${themes[name as keyof typeof themes].name} theme`}
                    aria-label={`Switch to ${themes[name as keyof typeof themes].name} theme`}
                    style={{
                      ...currentStyles.themeDot,
                      backgroundColor: themes[name as keyof typeof themes].dotColor,
                      border:
                        currentTheme === name
                          ? `2px solid ${themes[name as keyof typeof themes].primary}`
                          : "2px solid transparent",
                    }}
                  />
                ))}
              </div>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  ...currentStyles.resumeButtonNav,
                  pointerEvents: PROFILE.resumeUrl === "#" ? "none" : "auto",
                  opacity: PROFILE.resumeUrl === "#" ? 0.6 : 1,
                }}
              >
                Resume
              </a>
            </div>
          )}
        </div>
      </nav>

      {isMobile && (
        <div
          style={{
            ...currentStyles.mobileMenu,
            ...(menuOpen ? { transform: "translateY(0)" } : { transform: "translateY(-150%)" }),
          }}
        >
          <NavLinks />
          <div style={currentStyles.themeSelector}>
            {availableThemes.map((name) => (
              <button
                type="button"
                key={name}
                onClick={() => {
                  setTheme(name);
                  setMenuOpen(false);
                }}
                title={`Switch to ${themes[name as keyof typeof themes].name} theme`}
                aria-label={`Switch to ${themes[name as keyof typeof themes].name} theme`}
                style={{
                  ...currentStyles.themeDot,
                  backgroundColor: themes[name as keyof typeof themes].dotColor,
                  border:
                    currentTheme === name
                      ? `2px solid ${themes[name as keyof typeof themes].primary}`
                      : "2px solid transparent",
                }}
              />
            ))}
          </div>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              ...currentStyles.resumeButtonNav,
              pointerEvents: PROFILE.resumeUrl === "#" ? "none" : "auto",
              opacity: PROFILE.resumeUrl === "#" ? 0.6 : 1,
            }}
          >
            Resume
          </a>
        </div>
      )}
    </>
  );
}

function ScrollToTopButton({ show, styles }: { show: boolean; styles: any }) {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      style={{ ...styles.scrollToTop, ...(show ? styles.scrollToTopShow : {}) }}
    >
      ↑
    </button>
  );
}

function Hero({ styles }: { styles: any }) {
  const animatedTagline = useTypewriter(PROFILE.tagline);
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => setIsLoaded(true), []);
  return (
    <section style={styles.heroSectionContainer} id="home" aria-label="Hero">
      <div style={styles.heroGrid}>
        <div style={{ ...styles.heroTextContainer, ...(isLoaded ? styles.heroTextLoaded : {}) }}>
          <div style={styles.heroBadge}>🚀 Open for Internships & Collabs</div>
          <h1 style={styles.heroTitle}>Hi, I'm {PROFILE.name}.</h1>
          <p style={styles.heroSubtitle}>
            {PROFILE.role} — {animatedTagline}
          </p>
          <div style={styles.heroButtons}>
            <a href="#projects" style={styles.buttonPrimary}>
              View Projects
            </a>
            <a href="#contact" style={styles.buttonSecondary}>
              Contact Me
            </a>
          </div>
          <div style={styles.socialLinksContainer}>
            <a href={PROFILE.social.github} target="_blank" rel="noreferrer" style={styles.socialLink}>
              GitHub
            </a>
            <a href={PROFILE.social.linkedin} target="_blank" rel="noreferrer" style={styles.socialLink}>
              LinkedIn
            </a>
          </div>
        </div>
        <div style={{ ...styles.heroImageContainer, ...(isLoaded ? styles.heroImageLoaded : {}) }}>
          <img src={PROFILE.profilePictureUrl} alt="Mugdha Shukla" style={styles.heroImage} />
        </div>
      </div>
    </section>
  );
}

function About({ styles }: { styles: any }) {
  return (
    <section id="about" style={styles.section} aria-label="About">
      <h2 style={styles.sectionTitle}>About Me</h2>
      <div style={{ ...styles.card, padding: "2rem", lineHeight: 1.6 }}>
        <p>
          Hello! I’m <strong>Mugdha Shukla</strong>, a <strong>BCA graduate</strong> with a deep passion for
          technology and continuous learning.
        </p>
        <p>
          I have hands-on experience in <strong>Web Development, Android Development, AI/ML, and Data Science</strong>.
          I enjoy turning ideas into reality through code, from designing frontends to building intelligent systems.
        </p>
        <p>
          Outside of coding, I am an avid reader and a <strong>student mentor</strong> in the IEEE mentorship program,
          where I guide peers in communication and soft skills.
        </p>
        <p>
          Currently, I’m preparing for the <strong>AFCAT and SSC Level Civil Examination</strong> (2026), aiming to combine
          my technical knowledge with public service to build impactful solutions for society.
        </p>
      </div>
    </section>
  );
}

function SkillCard({ skill, styles }: { skill: typeof TECH_SKILLS[0]; styles: any }) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      style={isHovered ? { ...styles.card, ...styles.cardHover } : styles.card}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <h3 style={styles.skillTitle}>{skill.name}</h3>
      <p style={styles.skillTags}>{skill.tags.join(" • ")}</p>
      <div style={styles.progressContainer}>
        <div style={{ ...styles.progressBar, width: `${skill.level}%` }} />
      </div>
      <p style={styles.progressText}>{skill.level}%</p>
    </div>
  );
}

function Skills({ styles }: { styles: any }) {
  return (
    <section id="skills" style={styles.section} aria-label="Skills">
      <h2 style={styles.sectionTitle}>Technical Skills</h2>
      <div style={styles.skillsGrid}>
        {TECH_SKILLS.map((s) => (
          <SkillCard key={s.name} skill={s} styles={styles} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, styles }: { project: typeof PROJECTS[0]; styles: any }) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      style={isHovered ? { ...styles.card, ...styles.cardHover } : styles.card}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <h3 style={styles.projectTitle}>{project.title}</h3>
      <p style={styles.projectBlurb}>{project.blurb}</p>
      <ul style={styles.projectPoints}>
        {project.points.map((pt: string, i: number) => (
          <li key={i}>{pt}</li>
        ))}
      </ul>
      <div style={styles.pillsContainer}>
        {project.pills.map((tag: string) => (
          <span key={tag} style={styles.pill}>
            {tag}
          </span>
        ))}
      </div>
      <a href={project.link} target="_blank" rel="noreferrer" style={styles.projectLink}>
        View Details →
      </a>
    </div>
  );
}

function Projects({ styles }: { styles: any }) {
  return (
    <section id="projects" style={styles.section} aria-label="Projects">
      <h2 style={styles.sectionTitle}>Projects</h2>
      <div style={styles.projectsGrid}>
        {PROJECTS.map((p) => (
          <ProjectCard key={p.title} project={p} styles={styles} />
        ))}
      </div>
    </section>
  );
}

function Experience({ styles }: { styles: any }) {
  return (
    <section id="experience" style={styles.section} aria-label="Experience">
      <h2 style={styles.sectionTitle}>Experience</h2>
      <div style={styles.card}>
        {EXPERIENCE.map((e) => (
          <div key={e.role}>
            <h3 style={styles.expTitle}>{e.role}</h3>
            <p style={styles.expOrg}>
              {e.org} • {e.time}
            </p>
            <ul style={styles.expPoints}>
              {e.bullets.map((b: string, i: number) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education({ styles }: { styles: any }) {
  return (
    <section id="education" style={styles.section} aria-label="Education">
      <h2 style={styles.sectionTitle}>Education</h2>
      <div style={styles.card}>
        {EDUCATION.map((ed) => (
          <div key={ed.degree}>
            <h3 style={styles.eduDegree}>{ed.degree}</h3>
            <p style={styles.eduOrg}>
              {ed.org} {ed.time}
            </p>
            <p style={styles.eduHighlights}>
              <strong>Key Courses:</strong> {ed.highlights.join(", ")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact({ styles }: { styles: any }) {
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log("Form submitted (demo only)");
  }
  return (
    <section id="contact" style={styles.section} aria-label="Contact">
      <h2 style={styles.sectionTitle}>Contact</h2>
      <div style={{ ...styles.card, ...styles.contactCard }}>
        <div style={styles.contactInfo}>
          <p>
            Let's build something together! Whether you have a project in mind or just want to say hi, feel free to
            reach out.
          </p>
          <a href={`mailto:${PROFILE.email}`} style={styles.contactLink}>
            📧 {PROFILE.email}
          </a>
          <a href={PROFILE.social.github} target="_blank" rel="noreferrer" style={styles.contactLink}>
            🔗 GitHub
          </a>
          <a href={PROFILE.social.linkedin} target="_blank" rel="noreferrer" style={styles.contactLink}>
            🔗 LinkedIn
          </a>
        </div>
        <form style={styles.contactForm} onSubmit={handleSubmit}>
          <input type="text" placeholder="Your Name" style={styles.input} required />
          <input type="email" placeholder="Your Email" style={styles.input} required />
          <textarea placeholder="Your Message" rows={4} style={styles.textarea} required />
          <button type="submit" style={styles.buttonPrimary}>
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer({ styles }: { styles: any }) {
  return (
    <footer style={styles.footer}>
      <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
    </footer>
  );
}

/* -----------------------------------------------------------
   STYLES  (desktop fit, wider max width, gradient background)
----------------------------------------------------------- */
const styles = (theme: Theme, isMobile: boolean, isTablet: boolean = false, _isDesktop: boolean = false, orientation: 'portrait' | 'landscape' = 'portrait') => ({
  app: {
    fontFamily:
      '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    color: theme.text,
    background: theme.background, // use background for gradients
    minHeight: "100vh",
  },
  // Responsive container with better breakpoints
  mainContent: {
    maxWidth: isMobile ? "100%" : isTablet ? "min(1100px, 96vw)" : "min(1400px, 94vw)",
    margin: "0 auto",
    padding: isMobile ? "1.5rem 1rem" : isTablet ? "2rem 2rem" : "2rem 2rem",
  },
  navbar: {
    background: theme.navbarBg,
    WebkitBackdropFilter: "blur(10px)",
    backdropFilter: "blur(10px)",
    borderBottom: `1px solid ${theme.borderColor}`,
    padding: isMobile ? "0.75rem 1rem" : isTablet ? "1rem 1.5rem" : "1rem 3rem",
    position: "sticky" as const,
    top: 0,
    zIndex: 10,
  },
  navbarContent: {
    maxWidth: isMobile ? "100%" : isTablet ? "min(1100px, 96vw)" : "min(1400px, 94vw)",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  navLogo: { fontWeight: 900, fontSize: "1.25rem", textDecoration: "none", color: theme.text },
  navLinksContainer: { display: "flex", alignItems: "center", gap: "1.5rem" },
  navLink: {
    textDecoration: "none",
    color: theme.subtleText,
    fontWeight: 600,
    letterSpacing: "0.2px",
    padding: "0.5rem 0",
    borderBottom: "2px solid transparent",
    transition: "color .2s, border-bottom .2s",
  },
  navLinkActive: { color: theme.primary, borderBottom: `2px solid ${theme.primary}` },
  resumeButtonNav: {
    textDecoration: "none",
    color: "white",
    backgroundColor: theme.primary,
    padding: "0.55rem 1rem",
    borderRadius: "999px",
    fontWeight: 700,
  },
  themeSelector: { display: "flex", alignItems: "center", gap: "0.5rem", marginLeft: "0.5rem" },
  themeDot: { width: 18, height: 18, borderRadius: "50%", cursor: "pointer" },
  hamburgerButton: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column" as const,
    gap: 4,
    zIndex: 100,
  },
  hamburgerLine: { width: 22, height: 2, backgroundColor: theme.text, borderRadius: 2, transition: "all .3s" },
  hamburgerLine1Open: { transform: "rotate(45deg) translate(5px, 5px)" },
  hamburgerLine2Open: { opacity: 0 },
  hamburgerLine3Open: { transform: "rotate(-45deg) translate(5px, -5px)" },
  mobileMenu: {
    position: 'fixed' as const,
    inset: 0,
    backgroundColor: theme.cardBg,
    zIndex: 5,
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    justifyContent: "center",
    gap: "2rem",
    transition: "transform .3s",
  },

  section: { padding: isMobile ? "2rem 0" : isTablet ? "3.5rem 0" : "5rem 0" },

  heroSectionContainer: {
    display: "flex",
    alignItems: "center",
    minHeight: `calc(100vh - ${isMobile ? 60 : isTablet ? 68 : 72}px)`,
    padding: isMobile ? "2rem 0" : isTablet ? "2.5rem 0" : "0",
  },
  sectionTitle: {
    fontSize: isMobile ? "2rem" : isTablet ? "2.4rem" : "2.8rem",
    textAlign: "center" as const,
    marginBottom: isMobile ? "1.5rem" : "2rem",
    fontWeight: 900,
    letterSpacing: "-0.5px",
  },
  heroGrid: {
    display: "flex",
    flexDirection: (isMobile && orientation === 'portrait') ? "column-reverse" : "row" as const,
    gap: isMobile ? "2rem" : isTablet ? "3rem" : "4rem",
    alignItems: "center",
    justifyContent: "space-between",
    width: isMobile ? "100%" : isTablet ? "min(1100px, 96vw)" : "min(1400px, 94vw)",
    margin: "0 auto",
    padding: isMobile ? "0 1rem" : isTablet ? "0 2rem" : "0 2rem",
    flexWrap: (orientation === 'landscape' && isMobile) ? "wrap" : "nowrap" as const,
  },
  heroTextContainer: {
    flex: orientation === 'landscape' && isMobile ? 1 : 2,
    opacity: 0,
    transform: "translateY(20px)",
    transition: "opacity .6s ease-out, transform .6s ease-out",
    textAlign: (isMobile && orientation === 'portrait') ? "center" : "left" as const,
    width: orientation === 'landscape' && isMobile ? "50%" : "auto",
  },
  heroTextLoaded: { opacity: 1, transform: "translateY(0)" },
  heroBadge: {
    display: "inline-block",
    backgroundColor: theme.secondary,
    color: theme.secondaryText,
    padding: "0.5rem 1rem",
    borderRadius: "999px",
    fontSize: "0.9rem",
    fontWeight: 600,
  },
  heroTitle: {
    fontSize: isMobile ? "2.2rem" : isTablet ? "3.2rem" : "4.5rem",
    fontWeight: 900,
    margin: "1rem 0",
    color: theme.primary,
    lineHeight: 1.1,
  },
  heroSubtitle: { 
    fontSize: isMobile ? "1rem" : isTablet ? "1.1rem" : "1.2rem", 
    color: theme.subtleText, 
    minHeight: isMobile ? 32 : 40,
    lineHeight: 1.4
  },
  heroButtons: {
    marginTop: "2rem",
    display: "flex",
    gap: "1rem",
    justifyContent: isMobile ? "center" : "flex-start" as const,
    flexWrap: "wrap" as const,
  },
  buttonPrimary: {
    textDecoration: "none",
    color: "white",
    backgroundColor: theme.primary,
    padding: "0.8rem 1.5rem",
    borderRadius: "999px",
    fontWeight: 700,
    display: "inline-block",
  },
  buttonSecondary: {
    textDecoration: "none",
    color: theme.secondaryText,
    backgroundColor: theme.secondary,
    padding: "0.8rem 1.5rem",
    borderRadius: "999px",
    fontWeight: 700,
    display: "inline-block",
  },
  socialLinksContainer: {
    marginTop: "2rem",
    display: "flex",
    gap: "1.5rem",
    justifyContent: isMobile ? "center" : "flex-start" as const,
    flexWrap: "wrap" as const,
  },
  socialLink: { color: theme.subtleText, textDecoration: "none", fontWeight: 600, transition: "opacity .2s" },

  heroImageContainer: {
    flex: orientation === 'landscape' && isMobile ? 1 : 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    opacity: 0,
    transform: "scale(0.9)",
    transition: "opacity .6s ease-out .2s, transform .6s ease-out .2s",
    width: orientation === 'landscape' && isMobile ? "40%" : "auto",
  },
  heroImageLoaded: { opacity: 1, transform: "scale(1)" },
  heroImage: {
    width: isMobile ? 200 : isTablet ? 280 : 340,
    height: isMobile ? 200 : isTablet ? 280 : 340,
    borderRadius: "50%",
    objectFit: "cover" as const,
    border: `${isMobile ? 4 : 6}px solid ${theme.cardBg}`,
    boxShadow: theme.id === "light" ? "0 10px 30px rgba(0,0,0,.08)" : "0 10px 30px rgba(0,0,0,.35)",
  },

  card: {
    backgroundColor: theme.cardBg,
    borderRadius: isMobile ? 12 : 16,
    padding: isMobile ? "1.25rem" : isTablet ? "1.75rem" : "2rem",
    boxShadow: theme.id === "light" ? "0 4px 12px rgba(0,0,0,.05)" : "0 4px 12px rgba(0,0,0,.25)",
    transition: "transform .2s, box-shadow .2s",
    height: "100%",
    display: "flex",
    flexDirection: "column" as const,
  },
  cardHover: {
    transform: "translateY(-5px)",
    boxShadow: theme.id === "light" ? "0 8px 22px rgba(0,0,0,.10)" : "0 8px 22px rgba(0,0,0,.35)",
  },

  skillsGrid: {
    display: "grid",
    gridTemplateColumns: isMobile 
      ? "1fr" 
      : isTablet 
        ? "repeat(auto-fit, minmax(300px, 1fr))" 
        : "repeat(4, 1fr)",
    gap: isMobile ? "1rem" : isTablet ? "1.5rem" : "2rem",
  },
  skillTitle: { margin: 0, fontSize: "1.1rem" },
  skillTags: { fontSize: "0.85rem", color: theme.subtleText, margin: "0.5rem 0" },
  progressContainer: {
    backgroundColor: theme.secondary,
    borderRadius: 10,
    height: 8,
    width: "100%",
    overflow: "hidden",
  },
  progressBar: { backgroundColor: theme.primary, height: "100%" },
  progressText: { textAlign: "right" as const, fontSize: "0.8rem", color: theme.subtleText, marginTop: "0.5rem" },

  projectsGrid: {
    display: "grid",
    gridTemplateColumns: isMobile 
      ? "1fr" 
      : isTablet 
        ? "repeat(auto-fit, minmax(350px, 1fr))" 
        : "repeat(3, 1fr)",
    gap: isMobile ? "1rem" : isTablet ? "1.5rem" : "2rem",
  },
  projectTitle: { margin: 0 },
  projectBlurb: { fontSize: "0.95rem", color: theme.subtleText },
  projectPoints: { paddingLeft: 20, fontSize: "0.95rem", lineHeight: 1.55 },
  pillsContainer: { display: "flex", flexWrap: "wrap" as const, gap: "0.5rem", marginTop: "1rem" },
  pill: {
    backgroundColor: theme.secondary,
    color: theme.secondaryText,
    padding: "0.35rem 0.8rem",
    borderRadius: 999,
    fontSize: "0.8rem",
  },
  projectLink: { 
    display: "inline-block", 
    marginTop: "auto", 
    paddingTop: "1rem", 
    fontWeight: 800, 
    color: theme.primary, 
    textDecoration: "none" 
  },

  expTitle: { margin: 0, fontSize: "1.2rem" },
  expOrg: { margin: "0.2rem 0", color: theme.subtleText },
  expPoints: { paddingLeft: 20, fontSize: "0.95rem", lineHeight: 1.55 },

  eduDegree: { margin: 0, fontSize: "1.2rem" },
  eduOrg: { margin: "0.2rem 0", color: theme.subtleText },
  eduHighlights: { fontSize: "0.95rem" },

  contactCard: {
    display: "grid",
    gridTemplateColumns: isMobile 
      ? "1fr" 
      : "repeat(auto-fit, minmax(280px, 1fr))",
    gap: isMobile ? "1.5rem" : "2rem",
  },
  contactInfo: { display: "flex", flexDirection: "column" as const, gap: "1rem" },
  contactLink: { color: theme.text, textDecoration: "none", wordBreak: "break-word" as const },
  contactForm: { display: "flex", flexDirection: "column" as const, gap: "1rem" },
  input: {
    padding: "0.85rem 1rem",
    borderRadius: 10,
    border: `1px solid ${theme.borderColor}`,
    backgroundColor: theme.cardBg,
    color: theme.text,
    outline: "none",
  },
  textarea: {
    padding: "0.85rem 1rem",
    borderRadius: 10,
    border: `1px solid ${theme.borderColor}`,
    fontFamily: "inherit",
    backgroundColor: theme.cardBg,
    color: theme.text,
    outline: "none",
  },

  footer: {
    textAlign: "center" as const,
    padding: isMobile ? "1.5rem" : "2rem",
    marginTop: "2rem",
    borderTop: `1px solid ${theme.borderColor}`,
    color: theme.subtleText,
  },

  scrollToTop: {
    position: "fixed" as const,
    bottom: isMobile ? 16 : 20,
    right: isMobile ? 16 : 20,
    backgroundColor: theme.primary,
    color: "white",
    border: "none",
    borderRadius: "50%",
    width: isMobile ? 44 : 50,
    height: isMobile ? 44 : 50,
    fontSize: isMobile ? 20 : 24,
    cursor: "pointer",
    opacity: 0,
    transform: "translateY(100px)",
    transition: "opacity .3s, transform .3s",
    zIndex: 1000,
  },
  scrollToTopShow: { opacity: 1, transform: "translateY(0)" },
});
