import profile from "../assets/profile.jpg";
import logo from "./assets/bdu-logo.jpg";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-text">

        <h1>Muluken Setegn Tesema</h1>

        <h2>Full Stack Developer</h2>

        <p>
          React • Flask • Django • PostgreSQL
        </p>

        <button>
          Download CV
        </button>

      </div>

      <div className="hero-image">
        <img src={profile} alt="Muluken" />
      </div>

    </section>
  );
}

export default Hero;