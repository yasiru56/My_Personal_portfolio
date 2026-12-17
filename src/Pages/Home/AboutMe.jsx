export default function AboutMe() {
  return (
    <section id="AboutMe" className="about--section">
      <div className="about--section--img-container fade-in-up">
        <div className="about--glow"></div>
        <img src="./img/about-me1.jpg" alt="About Me" className="about--img" />
        <div className="about--glass-overlay"></div>
      </div>

      <div className="about--section--content fade-in-up delay-2">
        <p className="sub--title">Who I Am</p>
        <h2 className="section--heading">About Me</h2>
        <p className="about--description">
          I am a <strong>full-stack software engineer</strong> who enjoys building scalable, high-performance
          web applications end to end: clean, intuitive interfaces on the front and secure, reliable services
          behind them. I like turning complex problems into simple products that people enjoy using.
        </p>
        <p className="about--description">
          Beyond full-stack development, I work with <strong>cloud and DevOps</strong> tools to automate builds,
          deployments and monitoring, and I have a strong interest in <strong>AI and machine learning</strong>.
          I care about clean, maintainable code, I pick up new technologies quickly, and I enjoy working as
          part of a team.
        </p>

        <ul className="about--highlights">
          <li>
            <span className="about--highlight-label">Education</span>
            <span>BSc (Hons) in Information Technology, SLIIT · Completed, graduating February 2027</span>
          </li>
        </ul>

        <div className="about--stats">
          <div className="stat-item">
            <span className="stat-number">2+</span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">30+</span>
            <span className="stat-label">Technologies</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">100%</span>
            <span className="stat-label">Commitment</span>
          </div>
        </div>
      </div>
    </section>
  );
}
