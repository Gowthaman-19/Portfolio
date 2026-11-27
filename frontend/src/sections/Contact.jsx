
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong.");
      }

      setStatus({
        type: "success",
        message: result.message,
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Unable to send message.",
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact section-padding" id="contact">

      <div className="section-heading">
        <p className="section-label">GET IN TOUCH</p>

        <h2>
          Let's Build Something <span>Together.</span>
        </h2>

        <p className="section-subtitle">
          Have an idea, opportunity or just want to connect?
          I'd love to hear from you.
        </p>
      </div>

      <div className="contact-container">

        {/* CONTACT INFORMATION */}
        <div className="contact-info">

          <h3>Let's Talk.</h3>

          <p>
            I'm always interested in discussing new projects,
            creative ideas and opportunities to learn and grow.
          </p>

          {/* EMAIL */}
          <div className="contact-detail">
            <span className="contact-detail-icon">✉</span>
            <div>
              <small>EMAIL</small>
              <a href="mailto:gowthaman00006@gmail.com">
                gowthaman00006@gmail.com ↗
              </a>
            </div>
          </div>

          {/* GITHUB */}
          <div className="contact-detail">
            <span className="contact-detail-icon">⌘</span>
            <div>
              <small>GITHUB</small>
              <a
                href="https://github.com/Gowthaman-19"
                target="_blank"
                rel="noopener noreferrer"
              >
                Gowthaman-19 ↗
              </a>
            </div>
          </div>

          {/* LINKEDIN */}
          <div className="contact-detail">
            <span className="contact-detail-icon">in</span>
            <div>
              <small>LINKEDIN</small>
              <a
                href="https://www.linkedin.com/in/gowthaman-s-288243393/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect with me ↗
              </a>
            </div>
          </div>

          <div className="contact-availability">
            <span></span>
            Open to Opportunities
          </div>

        </div>

        {/* CONTACT FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>

          <div className="form-row">

            <div className="form-group">
              <label htmlFor="name">Your Name</label>

              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                maxLength={100}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                maxLength={150}
                required
              />
            </div>

          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>

            <input
              id="subject"
              type="text"
              name="subject"
              placeholder="What is this about?"
              value={formData.subject}
              onChange={handleChange}
              maxLength={200}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Message</label>

            <textarea
              id="message"
              name="message"
              rows="6"
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
              maxLength={5000}
              required
            />
          </div>

          {/* SUCCESS / ERROR MESSAGE */}
          {status.message && (
            <div
              className={`form-status ${status.type}`}
              role="status"
            >
              {status.message}
            </div>
          )}

          <button
            type="submit"
            className="primary-btn contact-submit"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message ↗"}
          </button>

        </form>

      </div>
    </section>
  );
}

export default Contact;
