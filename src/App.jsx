import './App.css'
import hero from './assets/hero.png'
import cris from './assets/cris.jpg.jpg'

export default function App() {
  return (
    <>
      <header className="topNav">
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#about">About Me</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#reflection">Reflection</a>
        </nav>
      </header>

      <main className="container">
        <section id="home" className="section">
          <h1>Hi, I'm Crizaldo A. Penalosa</h1>
          <div className="homeGrid">
            <img
              src={cris}
              alt="Profile"
              className="profilePhoto"
            />
            <div>
              <p>
                I am a Bachelor of Science in Information Technology third year 
                student at the Occidental Mindoro State College.
              </p>

              <h3>Interests &amp; goals</h3>
              <ul>
                <li>
                  <strong>Biggest accomplishment:</strong> Learning how to build a simple 
                  React app and understanding how it works.
                </li>
                <li>
                  <strong>Area of interest:</strong> Web development.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <h2>About Me</h2>
          <p>
            I am a Bachelor of Science in Information Technology third year 
            student at the Occidental Mindoro State College. 
          </p>

          <p>
            From Barangay San Luis Sitio. Balite Mamburao, Occidental Mindoro.
          </p>
  
        </section>

        <section id="skills" className="section">
          <h2>Skills</h2>
          <div className="skillsGrid">
            <div>
              <h3>Programming Languages</h3>
              <ul>
                <li>HTML</li>
                <li>CSS</li>
              </ul>
            </div>
            <div>
              <h3>Tools, Frameworks &amp; Platforms</h3>
              <ul>
                <li>React</li>
                <li>Vite</li>
                <li>Git</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <div className="projectCard">
            <h3>MY PROJECTS</h3>
            <p>
              <strong>Project:</strong> Student Web Porfolio
            </p>
            <p>
              <strong>Technologies:</strong> React, Vite, JavaScript, CSS
            </p>
            <p>
              A simple single-page portfolio that shows who I am, what I can do,
              and what I'm learning.
            </p>
          </div>

          <div className="projectCard">
            <h3>My Project Plan</h3>
            <p>
              <strong>Plan 1:</strong> To Create an application that can help to navigative
               a task tracker for myself. eme
            </p>
            <p>
              <strong>Technologies:</strong> HTML, CSS, JavaScript
            </p>
            <p>
              A small task tracker that lets you add, complete, and remove items
              from a list.
            </p>
          </div>
        </section>

        <section id="reflection" className="section">
          <h2>Reflection</h2>
          <h3>What I learned</h3>
          <ul>
            <li>
              How React components render UI, how to use props, and how to build
              a simple layout.
            </li>
            <li>
              How HTML, CSS, and JavaScript work together to make interactive
              web pages.
            </li>
            <li>
              The basics of full-stack development: how a front-end app can
              connect to a backend API to load and save data.
            </li>
          </ul>

          <h3>What I want to learn next</h3>
          <ul>
            <li>How to build a backend API and connect it to a React app.</li>
            <li>How to use React Router to add multiple pages.</li>

          </ul>
        </section>
      </main>

      <footer className="footer">
        <p>
          CRIZALDO A. PENALOSA 2026 • © {new Date().getFullYear()}
        </p>
      </footer>
    </>
  )
}
