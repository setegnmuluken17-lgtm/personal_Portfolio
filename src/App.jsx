import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaGitAlt
} from "react-icons/fa";

import {
  SiFlask,
  SiDjango,
  SiPostgresql
} from "react-icons/si";

import "./App.css";
import profile from "./assets/profile.jpg";
import logo from "./assets/bdu-logo.png";


function App() {
  return (
    <div className="container">

      {/* LEFT PANEL */}
      <div className="left-panel">

        <img src={profile} alt="profile" className="profile-img" />

        <h1>Muluken Setegn</h1>
        <h3>Full Stack Developer</h3>
        <a
  href="/Muluken_Setegn_CV.pdf"
  download
  className="cv-btn"
>
  Download CV
</a>

        <div className="section-title">
          CONTACT
        </div>

        <div className="contact">

          <p>
            <FaPhone className="icon" />
            <a href="tel:+251975632379">
              +251975632379
            </a>
          </p>

          <p>
            <FaEnvelope className="icon" />
            <a href="mailto:setegnmuluken17@gmail.com">
              setegnmuluken17@gmail.com
            </a>
          </p>

          <p>
            <FaMapMarkerAlt className="icon" />
            <a
              href="https://maps.google.com/?q=Bahir+Dar+Ethiopia"
              target="_blank"
              rel="noreferrer"
            >
              Bahir Dar, Ethiopia
            </a>
          </p>

          <p>
            <FaLinkedin className="icon" />
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </p>

          <p>
            <FaGithub className="icon" />
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </p>

        </div>

        <div className="section-title">
          SKILLS
        </div>

        <ul className="skills">

          <li>
            <FaHtml5 className="skill-icon html" />
            HTML5
          </li>

          <li>
            <FaCss3Alt className="skill-icon css" />
            CSS3
          </li>

          <li>
            <FaJs className="skill-icon js" />
            JavaScript
          </li>

          <li>
            <FaReact className="skill-icon react" />
            React.js
          </li>

          <li>
            <FaPython className="skill-icon python" />
            Python
          </li>

          <li>
            <SiFlask className="skill-icon" />
            Flask
          </li>

          <li>
            <SiDjango className="skill-icon" />
            Django
          </li>

          <li>
            <SiPostgresql className="skill-icon" />
            PostgreSQL
          </li>

          <li>
            <FaGitAlt className="skill-icon git" />
            Git & GitHub
          </li>

        </ul>

        <div className="section-title">
          EDUCATION
        </div>

        <div className="education">

          <div className="edu-header">

            <img
              src={logo}
              alt="BDU"
              className="edu-logo"
            />

            <div className="edu-info">
              <h4>Bahir Dar University</h4>
              <p>BSc Information Systems</p>
              <p>Expected Graduation: 2027</p>
            </div>

          </div>

        </div>

      </div>

      {/* RIGHT PANEL */}
      <div className="right-panel">

        <section>
          <h2>PROFILE</h2>

          <p className="pr">
           Hello, I'm Muluken Setegn, an Information Systems student with a strong passion for Full-Stack Development. I enjoy designing and building modern, user-friendly web applications that combine attractive interfaces with powerful backend functionality.
           My interests include frontend technologies such as HTML, CSS, JavaScript, and React, as well as backend development using Python, Flask, Django, and database systems like PostgreSQL. I am continuously learning new technologies and improving my problem-solving skills through practical projects and hands-on experience. 
          </p>
        </section>

        <section>

          <h2>PROJECTS</h2>

          <div className="project">
            <h3>Staff Management System</h3>
            <p>html, css, javascript, python, PostgreSQL</p>
            <p>
              Manage staff attendance, departments,
              reports and users.
            </p>
          </div>

          <div className="project">
            <h3>Real Time Communication App</h3>
            <p>React, Socket.IO, Flask</p>
            <p>
              One-to-one chat, group chat,
              typing indicators and online status.
            </p>
          </div>

          <div className="project">
            <h3>Social Media Platform</h3>
            <p>React, Flask, PostgreSQL</p>
            <p>
              Post sharing, likes, comments,
              messaging and notifications.
            </p>
          </div>

          <div className="project">
            <h3>Multimedia Player</h3>
            <p>HTML5, CSS3, react</p>
            <p>
              Audio and video player  with playlists Extract video to Audieo
              and controls.
            </p>
          </div>

        </section>

        <section>
          <h2>CERTIFICATIONS</h2>

          <ul>
            <li>Full Stack Web Development</li>
            <li>React Development</li>
            <li>JavaScript Algorithms</li>
          </ul>
        </section>

        <section>
          <h2>ACHIEVEMENTS</h2>

          <ul>
            <li>Built multiple full-stack projects</li>
            <li>Strong problem-solving skills</li>
            <li>Active GitHub contributor</li>
          </ul>
        </section>

      </div>

    </div>
  );
}
export default App;