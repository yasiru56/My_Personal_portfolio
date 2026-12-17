import { useState } from "react";

const EMAIL = "yasiruinduwara56@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/yasiru-induwara-942337337/";
const GITHUB = "https://github.com/yasiru56";

const TOPICS = {
  job: "Job Opportunity",
  freelance: "Freelance Project",
  collaboration: "Collaboration",
  other: "Hello",
};

const EMPTY_FORM = { firstName: "", lastName: "", email: "", phoneNumber: "", topic: "", message: "" };

export default function ContactMe() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle"); // idle, opened

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // There is no mail server, so the visitor's own email app sends the message
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = `${formData.firstName} ${formData.lastName}`.trim();
    const subject = `${TOPICS[formData.topic] ?? "Hello"} from ${name}`;
    const body = [
      formData.message,
      "",
      "---",
      name,
      formData.email,
      formData.phoneNumber,
    ]
      .filter((line, index) => line || index < 3)
      .join("\n");

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("opened");
  };

  return (
    <section id="Contact" className="contact--section">
      <div className="contact--header">
        <p className="sub--title">Get In Touch</p>
        <h2 className="section--heading">Contact Me</h2>
        <p className="text-lg contact--desc">
          Open to full-time roles and interesting projects. Email me, connect on LinkedIn, or use the form below.
        </p>
        <div className="contact--direct">
          <a href={`mailto:${EMAIL}`} className="btn btn-github">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 6L2 7" />
            </svg>
            {EMAIL}
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn btn-github">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
            </svg>
            LinkedIn
          </a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn btn-github">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            GitHub
          </a>
        </div>
      </div>

      {status === "opened" ? (
        <div className="contact--success fade-in-up">
          <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
          <h3>Almost done!</h3>
          <p>
            Your email app should now be open with the message ready. Press <strong>Send</strong> there to reach me.
            If nothing opened, email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
          <button
            type="button"
            className="btn btn-github"
            onClick={() => {
              setFormData(EMPTY_FORM);
              setStatus("idle");
            }}
          >
            Write another message
          </button>
        </div>
      ) : (
        <form className="contact--form--container fade-in-up" onSubmit={handleSubmit}>
          <div className="contact--grid">
            <div className="input-group">
              <input
                type="text"
                className="contact--input"
                name="firstName"
                id="first-name"
                placeholder=" "
                value={formData.firstName}
                onChange={handleChange}
                required
              />
              <label htmlFor="first-name" className="contact--label-floating">First Name</label>
            </div>

            <div className="input-group">
              <input
                type="text"
                className="contact--input"
                name="lastName"
                id="last-name"
                placeholder=" "
                value={formData.lastName}
                onChange={handleChange}
                required
              />
              <label htmlFor="last-name" className="contact--label-floating">Last Name</label>
            </div>

            <div className="input-group">
              <input
                type="email"
                className="contact--input"
                name="email"
                id="email"
                placeholder=" "
                value={formData.email}
                onChange={handleChange}
                required
              />
              <label htmlFor="email" className="contact--label-floating">Email</label>
            </div>

            <div className="input-group">
              <input
                type="tel"
                className="contact--input"
                name="phoneNumber"
                id="phone-number"
                placeholder=" "
                value={formData.phoneNumber}
                onChange={handleChange}
              />
              <label htmlFor="phone-number" className="contact--label-floating">Phone (optional)</label>
            </div>
          </div>

          <div className="input-group">
            <select
              id="choose-topic"
              name="topic"
              className="contact--input"
              value={formData.topic}
              onChange={handleChange}
              required
            >
              <option value="" disabled hidden>Choose a topic</option>
              <option value="job">Job Opportunity</option>
              <option value="freelance">Freelance Project</option>
              <option value="collaboration">Collaboration</option>
              <option value="other">Other</option>
            </select>
            <label htmlFor="choose-topic" className="contact--label-floating select-label">Subject</label>
          </div>

          <div className="input-group">
            <textarea
              className="contact--input"
              name="message"
              id="message"
              rows="6"
              placeholder=" "
              value={formData.message}
              onChange={handleChange}
              required
            />
            <label htmlFor="message" className="contact--label-floating">Message</label>
          </div>

          <div>
            <button type="submit" className="btn btn-primary contact--form--btn">
              Send Message
            </button>
          </div>
        </form>
      )}
    </section>
  );
}