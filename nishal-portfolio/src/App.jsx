import "./style.css";
import profile from "./assets/profile1.jpg";
import resume from "./assets/nishalresume.pdf";
import { useEffect } from "react";

function App() {

  useEffect(() => {
    const reveal = () => {
      document.querySelectorAll(".reveal").forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
          el.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", reveal);
    reveal();

    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        navLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
      });
    });

    return () => window.removeEventListener("scroll", reveal);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav>
        <h2>NISHAL</h2>
        <div>
          <a href="#about" className="nav-link">About</a>
          <a href="#skills" className="nav-link">Skills</a>
          <a href="#education" className="nav-link">Education</a>
          <a href="#strengths" className="nav-link">Strengths</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <div className="hero">
        <div className="hero-content">
          <img src={profile} className="profile-pic" alt="G. Nishal Reddy" />
          <div className="hero-text">
            <h1><span>Nishal Reddy</span></h1>
            <p>Diploma in Computer Science · Cybersecurity Enthusiast</p>
            <a href={resume} download className="download-btn">
              Download Resume
            </a>
          </div>
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="reveal">
        <h2 className="section-title">Professional Objective</h2>
        <div className="card">
          <p>
            I am a Diploma student in Computer Science with a strong interest in
            Cybersecurity. I am passionate about protecting systems, networks,
            and applications from cyber threats while improving my programming skills.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="reveal">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          <div className="card">
            <h4>HTML & CSS</h4>
            <div className="bar"><span style={{ width: "90%" }}></span></div>
          </div>
          <div className="card">
            <h4>Java & Python</h4>
            <div className="bar"><span style={{ width: "85%" }}></span></div>
          </div>
          <div className="card">
            <h4>Computer Networks</h4>
            <div className="bar"><span style={{ width: "80%" }}></span></div>
          </div>
          <div className="card">
            <h4>DBMS</h4>
            <div className="bar"><span style={{ width: "75%" }}></span></div>
          </div>
          <div className="card">
            <h4>Operating Systems</h4>
            <div className="bar"><span style={{ width: "70%" }}></span></div>
          </div>
          <div className="card">
            <h4>Computer Hardware</h4>
            <div className="bar"><span style={{ width: "75%" }}></span></div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="reveal">
        <h2 className="section-title">Education</h2>
        <div className="card timeline">
          <div className="timeline-item">
            <h3>Acharya Polytechnic, Bengaluru</h3>
            <p>Diploma (Pursuing)</p>
          </div>
          <div className="timeline-item">
            <h3>Pooja International School, Proddatur</h3>
            <p>Schooling Completed</p>
          </div>
        </div>
      </section>

      {/* STRENGTHS */}
      <section id="strengths" className="reveal">
        <h2 className="section-title">Strengths</h2>
        <div className="card strengths">
          <p><span>Analytical Thinking:</span> Logical problem analysis.</p>
          <p><span>Problem Solving:</span> Efficient solution building.</p>
          <p><span>Adaptability:</span> Fast learner.</p>
          <p><span>Attention to Detail:</span> High accuracy.</p>
          <p><span>Teamwork:</span> Strong collaboration skills.</p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="reveal">
        <h2 className="section-title">Contact</h2>
        <div className="card contact">
          <p><span>Mobile:</span> 9963183116</p>
          <p><span>Email:</span> nishalreddy007@gmail.com</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        © 2026 | G. Nishal Reddy | All Rights Reserved.
      </footer>
    </>
  );
}

export default App;
