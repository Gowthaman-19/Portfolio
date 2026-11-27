
const certifications = [
  {
    number: "01",
    title: "NPTEL Certification",
    organization:
      "National Programme on Technology Enhanced Learning",
    description:
      "Successfully completed an NPTEL course as part of my continuous learning journey.",
    category: "Online Certification",
    status: "Completed",
  },
];

function Certifications() {
  return (
    <section
      className="certifications section-padding"
      id="certifications"
    >
      <div className="section-heading">
        <p className="section-label">
          LEARNING & ACHIEVEMENTS
        </p>

        <h2>
          Certifications <span>& Courses.</span>
        </h2>

        <p className="section-subtitle">
          Learning beyond the classroom through
          professional courses and certifications.
        </p>
      </div>

      <div className="certification-grid">
        {certifications.map((certificate) => (
          <div
            className="certificate-card"
            key={certificate.number}
          >
            <div className="certificate-top">
              <span className="certificate-number">
                {certificate.number}
              </span>

              <span className="certificate-icon">✦</span>
            </div>

            <span className="certificate-category">
              {certificate.category}
            </span>

            <h3>{certificate.title}</h3>

            <p className="certificate-org">
              {certificate.organization}
            </p>

            <p className="certificate-description">
              {certificate.description}
            </p>

            <div className="certificate-footer">
              <span className="certificate-status">
                <span></span>
                {certificate.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
