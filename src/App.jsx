import { useState } from 'react'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Ebris Elvis, home">
          <span>EBRIS</span><b>ELVIS</b>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span><span></span>
        </button>

        <nav id="main-navigation" className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#expertise" onClick={closeMenu}>Expertise</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk</a>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="availability"><span></span> Available for new opportunities</p>
            <p className="eyebrow">Front-end developer & data analyst</p>
            <h1>I turn ideas into <span>digital experiences.</span></h1>
            <p className="hero-copy">
              I’m Ebrigbo Elvis, a web developer and data analyst building accessible websites
              and turning complex data into useful insights.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#work">View my work <span aria-hidden="true">↗</span></a>
              <a className="button secondary" href="#contact">Get in touch</a>
            </div>
          </div>

          <div className="hero-portrait" aria-label="Portrait of Ebris Elvis">
            <div className="portrait-accent"></div>
            <img src="/main.jpg" alt="Ebris Elvis" />
            <div className="portrait-label">
              <span>From Benue State</span>
              <strong>Based in Uyo, Akwa Ibom State</strong>
            </div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="about-intro">
            <div className="about-profile-photo">
              <img src="/main.jpg" alt="Ebrigbo Elvis Elame" />
            </div>
            <div className="about-profile-copy">
              <p className="eyebrow">About me</p>
              <h2>Ebrigbo Elvis<br />Elame</h2>
              <p className="about-lead">
                I’m a Front-End Developer and Excel Data Analyst with a B.Sc. in Accounting
                from the Federal University of Lafia, Nasarawa State, Nigeria. I’m passionate
                about technology, innovation, and problem-solving.
              </p>
            </div>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              <p>
                I combine technical skills and analytical thinking to build digital experiences
                and transform data into meaningful business insights. In web development, I focus
                on modern, responsive, user-friendly websites using HTML, CSS, JavaScript, and React.
                I prioritize usability, accessibility, performance, and seamless interaction.
              </p>
              <p>
                As an Excel Data Analyst, I specialize in data cleaning and organization, advanced
                formulas, PivotTables, data visualization, and interactive dashboards. I turn raw,
                complex datasets into clear information that reveals patterns, highlights
                opportunities, and supports informed decision-making.
              </p>
              <p>
                I bring together the creativity of building digital products and the analytical
                mindset needed to understand data. Technology is most valuable when it solves
                problems and delivers measurable value, not just when it looks good.
              </p>
              <p>
                I’m committed to continuous learning, professional growth, and finding innovative
                ways to use technology and data to solve real-world challenges.
              </p>
            </div>
            <div className="about-stats" aria-label="Professional focus areas">
              <article><strong>B.Sc.</strong><span>Accounting · Federal University of Lafia</span></article>
              <article><strong>Web</strong><span>HTML · CSS · JavaScript · React</span></article>
              <article><strong>Excel</strong><span>Formulas · PivotTables · Dashboards</span></article>
            </div>
          </div>
        </section>

        <section className="expertise section" id="expertise">
          <div className="section-heading">
            <p className="eyebrow">What I do</p>
            <h2>Two disciplines. Practical results.</h2>
          </div>
          <div className="service-grid">
            <article className="service-card">
              <div className="service-number">01</div>
              <h3>Front-end development</h3>
              <p>Modern, responsive, and accessible websites with engaging user experiences.</p>
              <div className="skill-list"><span>React</span><span>JavaScript</span><span>HTML</span><span>CSS</span></div>
            </article>
            <article className="service-card featured">
              <div className="service-number">02</div>
              <h3>Data analysis</h3>
              <p>Clear insights from data through cleaning, interpretation, reporting, and visualization.</p>
              <div className="skill-list"><span>Excel</span><span>Data cleaning</span><span>Reporting</span><span>Visualization</span></div>
            </article>
          </div>
        </section>

        <section className="projects section" id="work">
          <div className="section-heading">
            <p className="eyebrow">Selected work</p>
            <h2>Projects with purpose.</h2>
          </div>
          <article className="project-card">
            <div className="project-preview">
              <div className="browser-bar">
                <div className="browser-dots" aria-hidden="true">
                  <span></span><span></span><span></span>
                </div>
                <span>roslyn-rose.vercel.app</span>
              </div>
              <iframe
                src="https://roslyn-rose.vercel.app/index.html"
                title="Roslyn Rose pet communication website preview"
                loading="lazy"
              ></iframe>
            </div>
            <div className="project-info">
              <p className="project-type">Website · Booking platform</p>
              <h3>Roslyn Rose</h3>
              <p>
                A polished, responsive booking website for a professional animal communicator,
                featuring service packages, testimonials, courses, podcast content, and clear call-to-action flows.
              </p>
              <div className="project-tags" aria-label="Technologies">
                <span>Front-end development</span>
                <span>Business website</span>
                <span>Online booking</span>
              </div>
              <a
                className="button primary"
                href="https://roslyn-rose.vercel.app/index.html"
                target="_blank"
                rel="noreferrer"
              >
                View live project <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-copy">
            <p className="eyebrow">Start a conversation</p>
            <h2>Have an idea worth building?</h2>
          </div>
          <div className="contact-actions" aria-label="Contact options">
            <a
              className="button contact-button"
              href="mailto:hello@eeez-tech.com?subject=Project%20enquiry"
              aria-label="Send Ebris Elvis an email"
            >
              Email me <span aria-hidden="true">↗</span>
            </a>
            <a
              className="button whatsapp-button"
              href="https://wa.me/2348115007701"
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with Ebris Elvis on WhatsApp"
            >
              WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#home"><span>EBRIS</span><b>ELVIS</b></a>
        <p>&copy; 2026 Ebris Elvis. All rights reserved.</p>
        <a className="back-to-top" href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
