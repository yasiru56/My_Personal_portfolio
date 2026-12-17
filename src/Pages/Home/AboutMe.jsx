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
          I am a <strong>Full Stack Engineer at Advantage Group Australia</strong>, where I build DelivereX,
          a food delivery platform for many user roles, with Next.js, TypeScript and Spring Boot microservices.
          I joined as an intern in November 2025 and moved to a full-time role after six months.
        </p>
        <p className="about--description">
          I also designed and deployed the platform's <strong>logging and monitoring stack</strong> (ELK, Elastic
          APM, OpenTelemetry), and I host a copy of this portfolio on <strong>AWS with Terraform and GitHub
          Actions</strong>. In my final-year research I built an explainable NLP model, and I co-authored a paper about it.
        </p>

        <ul className="about--highlights">
          <li>
            <span className="about--highlight-label">Education</span>
            <span>BSc (Hons) in Information Technology, SLIIT · Completed, graduating February 2027</span>
          </li>
          <li>
            <span className="about--highlight-label">Publication</span>
            <span>
              Toward Reliable Multi-Modal Burnout Detection: An Explainable Fusion of Emotional-State and
              Behavioural-Anomaly Signals for Advisor-Facing Early Intervention · Co-author, accepted at IEEE ICMLANT 2026
            </span>
          </li>
        </ul>

        <div className="about--stats">
          <div className="stat-item">
            <span className="stat-number">1+</span>
            <span className="stat-label">Year in Industry</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">8</span>
            <span className="stat-label">User-Role Dashboards</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">1</span>
            <span className="stat-label">IEEE Paper</span>
          </div>
        </div>
      </div>
    </section>
  );
}
