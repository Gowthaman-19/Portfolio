
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <p className="hero-label">
          HELLO, I'M GOWTHAMAN
        </p>

        <h1>
          Building Digital
          <br />
          Experiences That
          <br />
          <span>Make an Impact.</span>
        </h1>

        <p className="hero-description">
          I'm a Computer Science Engineering student
          passionate about software development,
          problem-solving and creating meaningful
          digital experiences.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="primary-btn">
            Explore My Work ↗
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="hero-socials">
          <a
            href="https://github.com/Gowthaman-19"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a href="#contact">
            LinkedIn / Contact
          </a>
        </div>

      </div>

      <div className="hero-visual">
        <div className="profile-image-frame">
          <img
            src="/images/profile.png"
            alt="Gowthaman - Software Developer"
            className="profile-image"
          />
        </div>

        <div className="floating-card">
          <span>✦</span> Developer in Progress
        </div>
      </div>
    </section>
  );
}

export default Hero;
