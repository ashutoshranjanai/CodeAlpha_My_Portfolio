import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const internships = [
    {
      role: "Frontend Developer Intern",
      company: "CodeAlpha",
      duration: "1 Month",
      date: "1 Dec 2026 – 31 Dec 2026",
      status: "Ongoing",
      icon: "✧",
      description:
        "Currently gaining practical experience in frontend development and working on building responsive, user-friendly web interfaces.",
      tags: [
        "Frontend Development",
        "HTML",
        "CSS",
        "JavaScript",
        "Responsive Design",
      ],
    },
    {
  role: "AI Web Development Intern",
  company: "InAmigos Foundation",
  duration: "2 Weeks",
  date: "21 Nov 2026 – 5 Dec 2026",
  status: "Completed",
  icon: "✦",
  description:
    "Completed an AI Web Development internship, exploring AI-powered web development and working with modern web technologies to integrate AI features into web applications.",
  tags: [
    "AI Web Development",
    "Frontend Development",
    "Python",
    "FastAPI",
  ],
},
    {
      role: "AI Prompt Engineering Intern",
      company: "InAmigos Foundation",
      duration: "2 Weeks",
      date: "29 Oct 2026 – 12 Nov 2026",
      status: "Completed",
      icon: "✧",
      description:
        "Worked on structured prompt creation, prompt optimization, persona-based prompting, sequential prompt chaining and AI response evaluation to improve accuracy and reliability.",
      tags: [
        "Prompt Engineering",
        "Prompt Optimization",
        "Persona-Based Prompting",
        "Prompt Chaining",
        "AI Evaluation",
      ],
    },
  ];

  const projects = [
    {
      title: "Weather Now",
      category: "Weather Forecast Web Application",
      description:
        "A responsive weather forecast application built using HTML, CSS and JavaScript. It provides a simple interface to explore weather information.",
      tech: ["HTML", "CSS", "JavaScript"],
      demo: "https://weathernow-delta.vercel.app/",
      type: "weather",
      count: "PROJECT / 01",
    },
    {
      title: "CareerIQ",
      category: "AI-Powered Career Intelligence Platform",
      description:
        "An AI-powered career platform designed to help users analyze resumes, identify skill gaps, explore job recommendations, receive personalized career guidance and prepare for interviews.",
      tech: [
        "React",
        "Python",
        "FastAPI",
        "Gemini API",
        "LLM",
        "RAG",
        "Vector Embeddings",
      ],
      demo: "https://careeriq-kohl.vercel.app/",
      type: "career",
      count: "PROJECT / 02",
    },
  ];

  const startExperience = () => {
    setStarted(true);
    document.body.style.overflow = "auto";

    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, 500);
  };

  return (
    <div className="portfolio">

      {/* LOADING SCREEN */}

      {loading && (
        <div className="loader-screen">
          <div className="loader-logo">AR.</div>
          <div className="loader-line"></div>
          <p>PREPARING EXPERIENCE</p>
        </div>
      )}

      {/* CINEMATIC INTRO */}

      <section className={`intro-screen ${started ? "intro-hidden" : ""}`}>

        <div className="intro-grid"></div>
        <div className="intro-glow intro-glow-one"></div>
        <div className="intro-glow intro-glow-two"></div>

        <div className="intro-top">
          <span>AR / PORTFOLIO</span>
          <span>2026 — PRESENT</span>
        </div>

        <div className="intro-content">

          <div className="intro-photo-wrap">
            <div className="photo-ring"></div>
            <div className="photo-ring ring-two"></div>

            <img
              src="3.jpeg"
              alt="Ashutosh Ranjan Singh"
              className="intro-photo"
            />

            <span className="photo-number">01</span>
          </div>

          <div className="intro-heading">

            <p className="intro-overline">
              WELCOME TO MY WORLD
            </p>

            <h1>
              PORTFOLIO<span>.</span>
            </h1>

            <h2>Ashutosh Ranjan Singh</h2>

            <p className="intro-description">
              Software Developer | Web Developer | CSE Artificial Intelligence
            </p>

            <button
              className="start-button"
              onClick={startExperience}
            >
              <span>START EXPERIENCE</span>
              <span className="start-arrow">↗</span>
            </button>

          </div>
        </div>

        <div className="intro-bottom">
          <span>DESIGNING. DEVELOPING. EXPLORING AI.</span>
          <span>SCROLL TO DISCOVER ↓</span>
        </div>

      </section>

      {/* MAIN PORTFOLIO */}

      <div className={`main-site ${started ? "site-visible" : ""}`}>

        {/* NAVBAR */}

        <header className="navbar">

          <a href="#home" className="logo">
            AR<span>.</span>
          </a>

          <nav>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>

          <a href="#contact" className="nav-contact">
            Let's Talk ↗
          </a>

        </header>

        {/* HERO SECTION */}

        <section className="hero section" id="home">

          <div className="hero-background-text">
            ASHUTOSH
          </div>

          <div className="hero-content">

            <p className="eyebrow">
              HELLO, I'M
            </p>

            <h1>
              Ashutosh
              <br />
              <span>Ranjan Singh.</span>
            </h1>

            <h3>
              Aspiring Software Developer | AI Enthusiast | Web Developer
            </h3>

            <p className="hero-description">
              A Computer Science student passionate about software development,
              Artificial Intelligence and problem-solving. I enjoy learning
              and exploring new technologies, building practical applications
              and creating innovative digital solutions.
            </p>

            <div className="hero-buttons">

              <a href="#projects" className="primary-button">
                Explore My Work ↗
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me
              </a>

            </div>

          </div>

          <div className="hero-image">

            <div className="hero-image-glow"></div>

            <img
              src="/2.jpeg"
              alt="Ashutosh Ranjan Singh"
            />

            <div className="image-caption">
              <span>CREATIVE MIND</span>
              <span>01 / 04</span>
            </div>

          </div>

          <div className="hero-scroll">
            SCROLL TO EXPLORE ↓
          </div>

        </section>

        {/* ABOUT SECTION */}

        <section className="section about-section" id="about">

          <div className="section-heading">

            <span>01 / ABOUT ME</span>

            <h2>
              Behind the <span>Code.</span>
            </h2>

          </div>

          <div className="about-content">

            <div className="about-number">
              01
            </div>

            <div>

              <h3>
                Building ideas into digital experiences.
              </h3>

              <p>
                I'm Ashutosh Ranjan Singh, a B.Tech Computer Science student
                specializing in Artificial Intelligence. I'm passionate about
                software development, web development, and exploring how AI
                can make applications smarter and more efficient.
              </p>

              <p>
                I enjoy learning new technologies, developing practical
                projects, and improving my problem-solving skills to build
                meaningful and user-friendly digital experiences.
              </p>

            </div>

          </div>

        </section>

        {/* SKILLS SECTION */}

        <section className="section skills-section" id="skills">

          <div className="section-heading">

            <span>02 / WHAT I WORK WITH</span>

            <h2>
              My Creative <span>Toolkit.</span>
            </h2>

            <p className="section-subtitle">
              Technologies and concepts I'm learning and exploring
              to build better digital experiences.
            </p>

          </div>

          <div className="skills-grid">

            <div className="skill-card">

              <div className="skill-icon">⌨️</div>
              <span className="card-index">01</span>
              <h3>Programming</h3>

              <p>
                Building logic and solving problems with code.
              </p>

              <div className="skill-tags">
                <span>Java</span>
                <span>Python</span>
                <span>JavaScript</span>
              </div>

            </div>

            <div className="skill-card">

              <div className="skill-icon">🎨</div>
              <span className="card-index">02</span>
              <h3>Frontend Development</h3>

              <p>
                Creating responsive and interactive web interfaces.
              </p>

              <div className="skill-tags">
                <span>HTML</span>
                <span>CSS</span>
                <span>React</span>
              </div>

            </div>

            <div className="skill-card">

              <div className="skill-icon">⚙️</div>
              <span className="card-index">03</span>
              <h3>Backend Development</h3>

              <p>
                Exploring server-side development and APIs.
              </p>

              <div className="skill-tags">
                <span>Python Backend</span>
                <span>FastAPI</span>
              </div>

            </div>

            <div className="skill-card">

              <div className="skill-icon">✧</div>
              <span className="card-index">04</span>
              <h3>Generative AI & LLM</h3>

              <p>
                Exploring AI concepts and modern language-model applications.
              </p>

              <div className="skill-tags">
                <span>LLM</span>
                <span>RAG</span>
                <span>Vector Embeddings</span>
              </div>

            </div>

          </div>

        </section>

        {/* EXPERIENCE SECTION */}

        <section className="section experience-section" id="experience">

          <div className="section-heading">

            <span>03 / EXPERIENCE</span>

            <h2>
              My <span>Journey.</span>
            </h2>

          </div>

          <div className="experience-list">

            {internships.map((internship, index) => (

              <article
                className="experience-card"
                key={`${internship.company}-${internship.role}`}
              >

                <div className="experience-icon">
                  {internship.icon}
                </div>

                <div className="experience-details">

                  <div className="experience-top">

                    <span>
                      {internship.company}
                    </span>

                    <span
                      className={`status ${
                        internship.status === "Ongoing"
                          ? "ongoing"
                          : ""
                      }`}
                    >
                      {internship.status}
                    </span>

                  </div>

                  <h3>
                    {internship.role}
                  </h3>

                  <p className="experience-date">
                    {internship.date} · {internship.duration}
                  </p>

                  <p className="experience-description">
                    {internship.description}
                  </p>

                  <div className="skill-tags">

                    {internship.tags.map((tag) => (
                      <span key={tag}>
                        {tag}
                      </span>
                    ))}

                  </div>

                </div>

              </article>

            ))}

          </div>

        </section>

        {/* PROJECTS SECTION - UPDATED */}

        <section className="section projects-section" id="projects">

          <div className="section-heading">

            <span>04 / SELECTED WORK</span>

            <h2>
              Featured <span>Projects.</span>
            </h2>

            <p className="section-subtitle">
              A collection of applications and ideas built through
              creativity, development and continuous learning.
            </p>

          </div>

          <div className="projects-grid">

            {projects.map((project) => (

              <article
                className="project-card"
                key={project.title}
              >

                <div className={`project-visual ${project.type}-visual`}>

                  <div className="project-visual-inner">

                    {project.type === "weather" ? (
                      <>
                        <span className="weather-symbol">☀</span>

                        <span className="weather-title">
                          WEATHER NOW
                        </span>

                        <span className="weather-subtitle">
                          YOUR WEATHER, AT A GLANCE
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="weather-symbol">✧</span>

                        <span className="weather-title">
                          CAREERIQ
                        </span>

                        <span className="weather-subtitle">
                          YOUR AI-POWERED CAREER COMPANION
                        </span>

                        <span className="career-visual-text">
                          ANALYZE · LEARN · GROW
                        </span>
                      </>
                    )}

                  </div>

                  <span className="project-count">
                    {project.count}
                  </span>

                </div>

                <div className="project-info">

                  <p className="project-category">
                    {project.category}
                  </p>

                  <h3>
                    {project.title}
                  </h3>

                  <p>
                    {project.description}
                  </p>

                  <div className="skill-tags">

                    {project.tech.map((tech) => (
                      <span key={tech}>
                        {tech}
                      </span>
                    ))}

                  </div>

                  <div className="project-links">

                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="demo-link"
                    >
                      Live Demo ↗
                    </a>

                  </div>

                </div>

              </article>

            ))}

          </div>

        </section>

        {/* RESUME SECTION */}

        <section className="section resume-section" id="resume">

          <div>

            <span>05 / MY RESUME</span>

            <h2>
              Want to know
              <br />
              more about me?
            </h2>

          </div>

          <a
            href="/resume.pdf"
            download
            className="resume-button"
          >
            Download Resume ↓
          </a>

        </section>

        {/* CONTACT SECTION */}

        <section className="section contact-section" id="contact">

          <div className="section-heading">

            <span>06 / GET IN TOUCH</span>

            <h2>
              Let's create
              <br />
              <span>something great.</span>
            </h2>

          </div>

          <p className="contact-description">
            Have an opportunity, an idea or just want to connect?
            Feel free to reach out.
          </p>

          <a
            className="email-link"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=ashutosh.singhcseai%40mietengineering.org"
            target="_blank"
            rel="noreferrer"
          >
            ashutosh.singhcseai@mietengineering.org ↗
          </a>

          <div className="social-links">

            <a
              href="https://github.com/ashutoshranjanai"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/ashutosh-ranjan-singh-357813322/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

          </div>

        </section>

        {/* FOOTER */}

        <footer className="footer">

          <a href="#home" className="logo">
            AR<span>.</span>
          </a>

          <p>
            Designed & Developed by Ashutosh Ranjan Singh
          </p>

          <span>
            © 2026 ALL RIGHTS RESERVED
          </span>

        </footer>

      </div>

    </div>
  );
}

export default App;