
const skillGroups = [
  {
    title: "Programming Languages",
    number: "01",
    skills: ["Java", "JavaScript"]
  },
  {
    title: "Frontend Development",
    number: "02",
    skills: ["HTML5", "CSS3", "Tailwind CSS", "React.js"]
  },
  {
    title: "Backend Development",
    number: "03",
    skills: ["Node.js", "Express.js"]
  },
  {
    title: "Database & Tools",
    number: "04",
    skills: ["MySQL", "Git", "GitHub"]
  }
];

function Skills() {
  return (
    <section className="skills section-padding" id="skills">
      <div className="section-heading">
        <p className="section-label">WHAT I WORK WITH</p>
        <h2>Technical <span>Skills.</span></h2>
        <p className="section-subtitle">
          Technologies and tools I use to turn ideas
          into functional digital experiences.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.number}>
            <div className="skill-card-top">
              <span>{group.number}</span>
              <span className="skill-symbol">✳</span>
            </div>

            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
