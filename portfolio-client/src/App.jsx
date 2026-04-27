import { useEffect, useMemo, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const skillData = [
  { name: "React.js", value: 90 },
  { name: "Node.js", value: 88 },
  { name: "Express.js", value: 85 },
  { name: "MongoDB", value: 82 },
  { name: "JavaScript", value: 92 },
  { name: "Responsive UI/UX", value: 89 },
];

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");
    return savedTheme === "dark" ? "dark" : "light";
  });
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState("");
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactStatus, setContactStatus] = useState({
    loading: false,
    error: "",
    success: "",
  });

  const currentYear = useMemo(() => new Date().getFullYear(), []);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const cards = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [projects]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setProjectsLoading(true);
        setProjectsError("");
        const response = await fetch(`${API_BASE_URL}/projects`);
        if (!response.ok) {
          throw new Error("Failed to fetch projects.");
        }

        const data = await response.json();
        setProjects(data);
      } catch (error) {
        setProjectsError(error.message || "Could not load projects.");
      } finally {
        setProjectsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const validateContactForm = () => {
    if (contactForm.name.trim().length < 2) {
      return "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email.trim())) {
      return "Please enter a valid email.";
    }
    if (contactForm.message.trim().length < 10) {
      return "Message should be at least 10 characters.";
    }
    return "";
  };

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    const validationError = validateContactForm();
    if (validationError) {
      setContactStatus({ loading: false, error: validationError, success: "" });
      return;
    }

    try {
      setContactStatus({ loading: true, error: "", success: "" });
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Message failed to send.");
      }

      setContactStatus({
        loading: false,
        error: "",
        success: "Thanks! Your message has been sent.",
      });
      setContactForm({ name: "", email: "", message: "" });
    } catch (error) {
      setContactStatus({
        loading: false,
        error: error.message || "Something went wrong.",
        success: "",
      });
    }
  };

  return (
    <div className="portfolio-app">
      <header className="top-nav">
        <a href="#home" className="brand">
          MyPortfolio
        </a>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          aria-label="Toggle theme"
        >
          {theme === "light" ? "Dark" : "Light"}
        </button>
      </header>

      <main>
        <section id="home" className="hero-section reveal">
          <div>
            <p className="eyebrow">Full-Stack Developer</p>
            <h1>Hi, I am Rithik</h1>
            <p className="intro">
              I build modern web applications that are fast, scalable, and delightful to use.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="btn primary">
                View Projects
              </a>
              <a href="/resume.pdf" className="btn secondary" download>
                Download Resume
              </a>
            </div>
          </div>
          <div className="profile-avatar" aria-label="Profile image placeholder">
            <span>R</span>
          </div>
        </section>

        <section id="about" className="section reveal">
          <h2>About Me</h2>
          <p>
            I am a passionate developer focused on creating end-to-end digital products. I enjoy
            solving complex problems, writing maintainable code, and collaborating with teams to
            ship impactful user experiences.
          </p>
        </section>

        <section id="skills" className="section reveal">
          <h2>Skills</h2>
          <div className="skills-grid">
            {skillData.map((skill) => (
              <div key={skill.name} className="skill-card">
                <div className="skill-header">
                  <span>{skill.name}</span>
                  <span>{skill.value}%</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${skill.value}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section reveal">
          <h2>Projects</h2>
          {projectsLoading && <p className="status">Loading projects...</p>}
          {projectsError && <p className="status error">{projectsError}</p>}
          {!projectsLoading && !projectsError && projects.length === 0 && (
            <p className="status">No projects yet. Add one from the backend API.</p>
          )}
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card reveal" key={project._id}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="stack-tags">
                  {project.techStack.map((item) => (
                    <span key={`${project._id}-${item}`}>{item}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.githubLink} target="https://github.com/rithikjava/sample.git" rel="noreferrer">
                    GitHub
                  </a>
                  <a href={project.liveDemoLink} target="_blank" rel="noreferrer">
                    Live Demo
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section reveal">
          <h2>Contact</h2>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              value={contactForm.name}
              onChange={(event) =>
                setContactForm((prev) => ({ ...prev, name: event.target.value }))
              }
              required
            />
            <input
              type="email"
              placeholder="your email"
              value={contactForm.email}
              onChange={(event) =>
                setContactForm((prev) => ({ ...prev, email: event.target.value }))
              }
              required
            />
            <textarea
              rows="5"
              placeholder="Your Message"
              value={contactForm.message}
              onChange={(event) =>
                setContactForm((prev) => ({ ...prev, message: event.target.value }))
              }
              required
            />
            <button type="submit" className="btn primary" disabled={contactStatus.loading}>
              {contactStatus.loading ? "Sending..." : "Send Message"}
            </button>
            {contactStatus.error && <p className="status error">{contactStatus.error}</p>}
            {contactStatus.success && <p className="status success">{contactStatus.success}</p>}
          </form>
        </section>
      </main>

      <footer className="footer">© {currentYear} Rithik. All rights reserved.</footer>
    </div>
  );
}

export default App;
