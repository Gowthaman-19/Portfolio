
function About() {
  return (
    <section className="about section-padding" id="about">
      <div className="section-heading">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>
          About <span>Me.</span>
        </h2>
      </div>

      <div className="about-container">
        <div className="about-left">
          <div className="about-card">
            <div className="about-avatar">G.</div>

            <h3>Gowthaman S</h3>
            <p>Computer Science Engineering Student</p>

            <div className="availability">
              <span></span>
              Open to Opportunities
            </div>
          </div>
        </div>

        <div className="about-right">
          <h3>
            Passionate about technology,
            <span> driven by curiosity.</span>
          </h3>

          <p>
            I'm Gowthaman, a Computer Science Engineering
            student interested in building software
            solutions and exploring emerging technologies.
          </p>

          <p>
            I enjoy working with Java, JavaScript and
            web technologies, while strengthening my
            problem-solving and data structures skills.
          </p>

          <p>
            Through hands-on projects, I continuously
            challenge myself to learn new concepts,
            develop practical skills and turn ideas
            into meaningful applications.
          </p>

          <div className="about-details">
            <div>
              <span>EDUCATION</span>
              <strong>BE Computer Science</strong>
            </div>

            <div>
              <span>COLLEGE</span>
              <strong>
                Sri Shakthi Institute of Engineering and Technology
              </strong>
            </div>

            <div>
              <span>INTEREST</span>
              <strong>Software & Web Development</strong>
            </div>

            <div>
              <span>LOCATION</span>
              <strong>Tamil Nadu, India</strong>
            </div>
          </div>

          <a href="#contact" className="primary-btn">
            Let's Connect ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
