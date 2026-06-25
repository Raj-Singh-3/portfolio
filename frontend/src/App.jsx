import './App.css'
import ContactForm from './components/ContactForm'
import experience from './data/experience.json'
import profile from './data/profile.json'
import projects from './data/projects.json'
import skills from './data/skills.json'

function App() {
  return (
    <main>
      <nav className="site-nav" aria-label="Primary navigation">
        <a href="#home">{profile.name}</a>
        <div>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero-section" id="home">
        <div className="hero-copy">
          <p className="eyebrow">{profile.role}</p>
          <h1>{profile.name}</h1>
          <p className="hero-tagline">{profile.tagline}</p>
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions">
            <a className="primary-link" href="#contact">
              Contact Me
            </a>
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
              Resume
            </a>
          </div>
        </div>
        <img src={profile.heroImageUrl} alt={`${profile.name} workspace`} />
      </section>

      <section className="content-section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">Skills</p>
          <h2>Tools I work with</h2>
        </div>
        <div className="skills-grid">
          {skills.map((skill) => (
            <article className="skill-card" key={skill.name}>
              <span className="skill-icon" aria-hidden="true">
                {skill.icon}
              </span>
              <div>
                <h3>{skill.name}</h3>
                <p>{skill.category}</p>
                <small>{skill.level}</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section muted-section" id="experience">
        <div className="section-heading">
          <p className="eyebrow">Experience</p>
          <h2>Where I have contributed</h2>
        </div>
        <div className="timeline">
          {experience.map((item) => (
            <article className="experience-item" key={`${item.company}-${item.designation}`}>
              <img src={item.imageUrl} alt={item.company} />
              <div>
                <p className="date-line">
                  {item.duration} · {item.location}
                </p>
                <h3>{item.designation}</h3>
                <p className="company">{item.company}</p>
                <p>{item.description}</p>
                <ul>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                {item.certificateUrl && item.certificateUrl !== '#' ? (
                  <a href={item.certificateUrl} target="_blank" rel="noreferrer">
                    View Certificate
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="projects">
        <div className="section-heading">
          <p className="eyebrow">Projects</p>
          <h2>Selected work</h2>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <img src={project.imageUrl} alt={project.title} />
              <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.techStack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  {project.githubUrl && project.githubUrl !== '#' ? (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                  ) : null}
                  {project.liveDemoUrl && project.liveDemoUrl !== '#' ? (
                    <a href={project.liveDemoUrl} target="_blank" rel="noreferrer">
                      Live Demo
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section contact-section" id="contact">
        <div className="section-heading">
          <p className="eyebrow">Contact</p>
          <h2>Start a conversation</h2>
          <p>After you submit, you will receive a verification email before the message reaches me.</p>
        </div>
        <ContactForm />
      </section>

      <footer>
        <p>{profile.location}</p>
        <div>
          <a href={profile.githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </footer>
    </main>
  )
}

export default App
