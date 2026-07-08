import logo from "../assets/bdu-logo.png";

function Education() {
  return (
    <section className="education-section">

      <h2>EDUCATION</h2>

      <div className="education-card">

        <div className="edu-header">

          <img
            src={logo}
            alt="Bahir Dar University"
            className="edu-logo"
          />

          <div className="edu-info">
            <h3>Bahir Dar University</h3>

            <p>
              Bachelor of Science in
              Information Systems
            </p>

            <p>
              Expected Graduation: 2025
            </p>

            <p>
              Bahir Dar, Ethiopia
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Education;