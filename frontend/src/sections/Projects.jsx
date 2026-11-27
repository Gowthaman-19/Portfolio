const projects = [
  {
    number: "01",
    title: "CodeRoyale",
    category: "Full Stack Development",
    description:
      "An interactive coding battle arena where developers solve programming challenges, earn XP, compete on leaderboards and improve their coding skills.",
    tech: ["Java", "Spring Boot", "JavaScript", "MySQL"],
    icon: "⚔",
    status: "Featured Project",
    github: "https://github.com/Gowthaman-19",
  },
  {
    number: "02",
    title: "Vibecloud Music",
    category: "Frontend Development",
    description:
      "A Spotify-inspired music application featuring a modern interface, music discovery and an interactive listening experience.",
    tech: ["HTML", "CSS", "JavaScript"],
    icon: "♫",
    status: "Web Application",
    github: "https://github.com/Gowthaman-19",
  },
  {
    number: "03",
    title: "Scholar Connect",
    category: "Database Management",
    description:
      "A scholarship management portal designed to organize scholarship information, student applications, document management and administrative reviews.",
    tech: ["PHP", "MySQL", "HTML", "CSS"],
    icon: "✦",
    status: "Database Project",
    github: "https://github.com/Gowthaman-19",
  },
];

function Projects() {
  return (
    <section className="projects section-padding" id="projects">

      <div className="section-heading">
        <p className="section-label">SELECTED WORK</p>

        <h2>
          Featured <span>Projects.</span>
        </h2>

        <p className="section-subtitle">
          A collection of projects where I turn ideas
          into practical digital solutions.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>

            <div className="project-visual">
              <span className="project-number">
                {project.number}
              </span>

              <span className="project-icon">
                {project.icon}
              </span>

              <span className="project-status">
                {project.status}
              </span>
            </div>

            <div className="project-content">

              <p className="project-category">
                {project.category}
              </p>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="project-footer">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View GitHub <span>↗</span>
                </a>

                <span className="project-arrow">↗</span>
              </div>

            </div>
          </article>
        ))}
      </div>

      <div className="projects-bottom">
        <p>Interested in what I build?</p>
        <a href="#contact" className="primary-btn">
          Let's Collaborate ↗
        </a>
      </div>

    </section>
  );
}

export default Projects;