import "./App.css";
import { useState, useEffect } from "react";
import "./script";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

function App() {
  const roles = [
  "WEB DEVELOPER",
  "PROBLEM SOLVER",
  "STUDENT AT SITS"
];

const [text, setText] = useState("");
const [index, setIndex] = useState(0);
const [isDeleting, setIsDeleting] = useState(false);

useEffect(() => {
  const currentWord = roles[index];

  const timeout = setTimeout(() => {

    setText(
      isDeleting
        ? currentWord.substring(0, text.length - 1)
        : currentWord.substring(0, text.length + 1)
    );

    if (!isDeleting && text === currentWord) {
      setTimeout(() => setIsDeleting(true), 1000);
    }

    if (isDeleting && text === "") {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % roles.length);
    }

  }, isDeleting ? 60 : 120);

  return () => clearTimeout(timeout);

}, [text, isDeleting, index]);
  return (
    <>
      <nav className="navbar">
        <h2 className="logo">
          PortFolio
        </h2>

        <ul className="nav-links">
  <li><a href="#about">About</a></li>
  <li><a href="#skills">Skills</a></li>
  <li><a href="#projects">Projects</a></li>
  <li><a href="#academics">Academics</a></li>
  <li><a href="#resume">Resume</a></li>
  <li><a href="#certifications">Certifications</a></li>
</ul>
      </nav>

      <section className="hero">
        <div className="hero-text">
          <h3>Hello, I'm</h3>

          <h1>
            ShivaRaju
          </h1>

        <h2 className="typing-text">
  <span>{text}</span>
</h2>

          <p>
            Passionate B.Tech student at Siddhartha Institute of
            Technology and Sciences with strong interest in Web
            Development, DSA, and Software Engineering.
          </p>

          <div className="buttons">
            <a href="#contact" className="btn">
              Connect With Me
            </a>

            <a
              href="https://github.com/KatlaShivaraju"
              target="_blank"
              className="btn-outline"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img src="/profile.jpeg" alt="Shiva" />
        </div>
      </section>

      <section id="about" className="about">

  <h2 className="section-title">
    About Me
  </h2>

  <p className="about-text">
    I'm <span>Shiva Raju</span>, a passionate Web Developer and DSA
    enthusiast currently pursuing B.Tech at Siddhartha Institute of
    Technology and Sciences (2026). Skilled in Java, C, React.js,
    HTML, CSS, JavaScript, and SQL, I enjoy building real-world
    projects and solving coding problems. Apart from coding, I enjoy
    creating projects like E-Commerce websites and improving my
    problem-solving skills every day.
  </p>

</section>

<section id="skills" className="skills">

  <h2 className="section-title">
    My Skills
  </h2>

  <div className="skills-grid">

    <div className="skill-card">Java</div>
    <div className="skill-card">C</div>
    <div className="skill-card">HTML</div>
    <div className="skill-card">CSS</div>
    <div className="skill-card">JavaScript</div>
    <div className="skill-card">SQL</div>
    <div className="skill-card">React.js</div>
    <div className="skill-card">DSA</div>

  </div>

</section>

<section id="projects" className="projects">

  <h2 className="section-title">
    My Projects
  </h2>

  <div className="projects-grid">

    <a
      href="https://rajmartt.netlify.app/"
      target="_blank"
      className="project-link"
    >
      <div className="project-card">
        <h3>String Utility Packages</h3>

        <p>
          Developed a Java-based String Utility Package to
          perform common string operations efficiently,
          including palindrome checking, string reversal,
          and manipulation methods. Improved code
          reusability through modular utility functions.
        </p>
      </div>
    </a>

    <a
      href="https://github.com/KatlaShivaraju/rajmart-ecommerce"
      target="_blank"
      className="project-link"
    >
      <div className="project-card">
        <h3>E-Commerce Website</h3>

        <p>
          Built a responsive E-Commerce website with
          a clean UI to provide a smooth shopping
          experience. Focused on modern design,
          product display, and mobile-friendly
          responsiveness.
        </p>
      </div>
    </a>

    <a
      href="https://github.com/KatlaShivaraju/java-tic-tac-toe"
      target="_blank"
      className="project-link"
    >
      <div className="project-card">
        <h3>TicTacToe</h3>

        <p>
          Designed and developed the backend logic
          for a TicTacToe game with efficient game
          state management and win-condition handling.
          Focused on creating a smooth and user-friendly
          gameplay experience.
        </p>
      </div>
    </a>

  </div>

</section>


<section id="academics" className="academics">

  <h2 className="section-title">
    Academics
  </h2>

  <div className="academic-container">

    <div className="academic-card">
      <h3>Semester 1</h3>
      <p>CGPA: <span>7.8</span></p>
    </div>

    <div className="academic-card">
      <h3>Semester 2</h3>
      <p>CGPA: <span>8.5</span></p>
    </div>

    <div className="academic-card">
      <h3>Semester 3</h3>
      <p>CGPA: <span>7.6</span></p>
    </div>

    <div className="academic-card">
      <h3>Semester 4</h3>
      <p>CGPA: <span>7.72</span></p>
    </div>

    <div className="academic-card">
      <h3>Semester 5</h3>
      <p>CGPA: <span>7.8</span></p>
    </div>

     <div className="academic-card">
      <h3>Semester 6</h3>
      <p>CGPA: <span>7.89</span></p>
    </div>

     <div className="academic-card">
      <h3>Semester 7</h3>
      <p>CGPA: <span>N/A</span></p>
    </div>

     <div className="academic-card">
      <h3>Semester 8</h3>
      <p>CGPA: <span>N/A</span></p>
    </div>

  </div>

</section>

 <section id="resume" className="resume">

  <h2 className="section-title">
    Resume
  </h2>

  <div className="resume-box">

    <p>
      View or download my resume to know more
      about my technical skills, projects,
      and education.
    </p>

    <div className="resume-buttons">

      <a
        href="/resume.pdf"
        target="_blank"
        className="resume-btn"
      >
        View Resume
      </a>

      <a
        href="/resume.pdf"
        download
        className="resume-btn outline-btn"
      >
        Download Resume
      </a>

    </div>

  </div>

</section>

<section id="coding" className="coding">

  <h2 className="section-title">
    Coding Profiles
  </h2>

  <div className="coding-grid">

   

    <a
      href="https://leetcode.com/u/shivaraj83200/"
      target="_blank"
      className="coding-card"
    >
      <SiLeetcode className="coding-icon" />

      <h3>LeetCode</h3>

      <p>
        Check out my DSA problem-solving journey.
      </p>
    </a>

    

  </div>

</section>

<section id="certifications" className="certifications">

  <h2 className="section-title">
    Certifications
  </h2>


    <div className="cert-card">
     Data Analytics Google (Coursera) 
    </div>

    <div className="cert-card">
     Programming in Java (GeeksforGeeks) 
    </div>

    <div className="cert-card">
    Introduction to Generative AI  (Oracle)
    </div>



</section>

<section id="contact" className="contact">

  <h2 className="section-title">
    Contact 
  </h2>

  <p className="contact-text">
    Feel free to connect with me for opportunities,
    collaborations, or tech discussions.
  </p>

  <div className="contact-container">

    <a
      href="mailto:shivaraj143888@gmail.com"
      className="contact-card"
    >
      📧 Email
    </a>

    

 

    <a
      href="https://www.linkedin.com/in/shivaraj27"
      target="_blank"
      className="contact-card"
    >
      🔗 LinkedIn
    </a>

    <a
      href="https://www.instagram.com/shivaraj_27/"
      target="_blank"
      className="contact-card"
    >
      📷 Instagram
    </a>

  </div>

  <h3 className="phone-number">
    📞 9849464033
  </h3>

</section>

<footer className="footer">


  <p>
    Web Developer | DSA Enthusiast | Student at SITS
  </p>

  <div className="footer-links">

  </div>

  <p className="copyright">
    © 2026 Shiva Raju. All Rights Reserved.
  </p>

</footer>
    </>
  );

  
}

export default App;
