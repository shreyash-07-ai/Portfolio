"use client";

import { useMemo, useState } from "react";
import { projects, skills, profile, certifications, researchPapers } from "../lib/data";

const filters = ["All", "AI/ML", "GenAI", "Analytics", "Power BI"];

export default function Home() {
  const [filter, setFilter] = useState("All");

  const visible = useMemo(
    () => filter === "All" ? projects : projects.filter(p => p.category === filter),
    [filter]
  );

  return (
    <main
      className="portfolio-canvas"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
        event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
      }}
    >
      <div className="ambient-grid" aria-hidden="true"></div>
      <div className="cursor-glow" aria-hidden="true"></div>
      <div className="ambient-orb ambient-orb-one" aria-hidden="true"></div>
      <div className="ambient-orb ambient-orb-two" aria-hidden="true"></div>
      <nav className="nav shell">
        <a className="brand" href="#top">Shreyash Musmade<span>.</span></a>
        <div className="navlinks">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#credentials">Credentials</a>
          <a href="#research">Research</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
      </nav>

      <section id="top" className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow">AI / ML ENGINEER  ·  GENERATIVE AI  ·  PYTHON</p>
          <h1>Hello, I&apos;m <span>Shreyash Musmade.</span></h1>
          <p className="hero-text">
            I build practical AI solutions across machine learning, Generative AI, RAG systems and data analytics — from the first experiment to a usable product.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore Projects ↓</a>
            <a className="button ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
          <div className="hero-tags" aria-label="Core technologies"><span>Python</span><span>Machine Learning</span><span>Generative AI</span><span>RAG</span><span>SQL</span></div>
          <div className="stats">
            <div><strong>{projects.length.toString().padStart(2, "0")}</strong><span>featured projects</span></div>
            <div><strong>{researchPapers.length.toString().padStart(2, "0")}</strong><span>research papers</span></div>
            <div><strong>{certifications.length.toString().padStart(2, "0")}</strong><span>certifications</span></div>
          </div>
        </div>

        <div className="profile-area">
          <div className="profile-contact-actions">
            <a className="button primary" href={`mailto:${profile.email}?subject=Portfolio%20Inquiry`}>✉ Email Me</a>
            <a className="button ghost" href="#contact">Contact Me ↗</a>
          </div>
          <div className="profile-frame">
            <div className="profile-accent"></div>
            <img src={profile.image} alt="Portrait of Shreyash Musmade" className="profile-image" />
            <div className="profile-label">
              <span>FOCUS</span>
              <strong>Building useful AI systems</strong>
            </div>
          </div>
          {profile.resume && (
            <a
              className="button primary resume-hero-button"
              href={profile.resume}
              download="Shreyash Musmade Resume.pdf"
            >
              Download Resume ↓
            </a>
          )}
        </div>
      </section>

      <section id="about" className="section shell">
        <div className="section-label">ABOUT</div>
        <div className="about-grid">
          <h2>Engineer with a product mindset.</h2>
          <div>
            <p>
              I work across the full path from data preparation and model development
              to application interfaces and deployment. My portfolio combines AI/ML
              engineering with Power BI and Excel analytics.
            </p>
            <p>
              I enjoy turning messy data and complex workflows into practical,
              explainable and usable solutions.
            </p>
          </div>
        </div>
      </section>

      <section id="skills" className="section shell">
        <div className="section-label">SKILLS</div>
        <h2>Technologies I work with.</h2>
        <div className="skill-grid">
          {skills.map((group) => (
            <div className="skill-card" key={group.name}>
              <span className="skill-index">{group.index}</span>
              <h3>{group.name}</h3>
              <div className="tags">{group.items.map(x => <span key={x}>{x}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section shell">
        <div className="section-head">
          <div>
            <div className="section-label">PROJECTS</div>
            <h2>Selected projects.</h2>
          </div>
        </div>

        <div className="filters" role="tablist" aria-label="Project filters">
          {filters.map(f => (
            <button
              key={f}
              className={filter === f ? "filter active" : "filter"}
              onClick={() => setFilter(f)}
              role="tab"
              aria-selected={filter === f}
            >{f}</button>
          ))}
        </div>

        <div className="project-grid">
          {visible.map((project) => <ProjectCard project={project} key={project.repo} />)}
        </div>
      </section>

      <section className="section shell process">
        <div className="section-label">APPROACH</div>
        <div className="process-grid">
          <div><span></span><h3>Understand</h3><p>Define the problem, data and user workflow.</p></div>
          <div><span></span><h3>Build</h3><p>Develop models, retrieval systems or dashboards.</p></div>
          <div><span></span><h3>Deploy</h3><p>Turn the work into an accessible, usable product.</p></div>
        </div>
      </section>

      <section id="credentials" className="section shell">
        <div className="section-head">
          <div>
            <div className="section-label">CREDENTIALS</div>
            <h2>Certifications.</h2>
          </div>
        </div>
        <div className="credentials-grid">
          <div className="certifications-column">
            {certifications.map((certificate) => (
              <a className="certificate-card" href={certificate.file} target="_blank" rel="noreferrer" key={certificate.title}>
                <span className="certificate-type">{certificate.type}</span>
                <div>
                  <h3>{certificate.title}</h3>
                  <p>{certificate.issuer}</p>
                </div>
                <span className="arrow">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="research" className="section shell">
        <div className="section-head">
          <div><div className="section-label">RESEARCH</div><h2>Research publications.</h2></div>
          <p className="section-note">Explore my published research papers</p>
        </div>
        <div className="research-grid">
          {researchPapers.map((paper) => (
            <a className="research-card" key={paper.url} href={paper.url} target="_blank" rel="noopener noreferrer">
              <span className="section-label">{paper.publisher}</span>
              <h3>{paper.title}</h3>
              <p>{paper.description}</p>
              <span className="research-link">Read paper (PDF) ↗</span>
            </a>
          ))}
        </div>
      </section>
      <section id="contact" className="contact shell">
        <p className="eyebrow">LET&apos;S CONNECT</p>
        <h2>Have a problem worth solving?</h2>
        <p>Open to AI/ML, Generative AI and data-focused opportunities.</p>
        <div className="hero-actions">
          <a className="button primary" href={`mailto:${profile.email}`}>Email me ↗</a>
          <a className="button ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
        <div className="contact-details">
          <a href={`mailto:${profile.email}`}>✉ {profile.email}</a>
          <a href={`https://wa.me/91${profile.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp: +91 {profile.whatsapp}</a>
        </div>
      </section>

      <footer className="footer shell">
     <span> </span>
     <span>Thank you for Visiting...</span>
     <span> </span>
      </footer>
    </main>
  );
}

function ProjectCard({ project }) {
  const destination = project.liveUrl || project.dashboardUrl || project.github;
  const action = project.liveUrl ? "Live Project" : project.dashboardUrl ? "View Dashboard" : "View GitHub";

  return (
    <a
      className="project-card"
      href={destination}
      target="_blank"
      rel="noreferrer"
      aria-label={`${action}: ${project.title}`}
    >
      <div className="project-top">
        <span className="project-type">{project.category}</span>
        <span className="arrow">↗</span>
      </div>
      <div className="project-icon">{project.icon}</div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="tags">{project.stack.map(x => <span key={x}>{x}</span>)}</div>
      <div className="project-bottom"><span>{action}</span><span>↗</span></div>
    </a>
  );
}