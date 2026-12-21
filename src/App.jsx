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
              I’m Ebris Elvis, a technology-driven creator focused on building clear, accessible
              interfaces and turning complex data into useful insights.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#work">View my work <span aria-hidden="true">↗</span></a>
              <a className="button secondary" href="#contact">Get in touch</a>
            </div>
          </div>

          <div className="hero-portrait" aria-label="Portrait of Ebris Elvis">
            <div className="portrait-accent"></div>
            <img src="/pic.jpg" alt="Ebris Elvis" />
            <div className="portrait-label">
              <span>Based in</span>
              <strong>Uyo, Nigeria</strong>
            </div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="about-intro">
            <div>
              <p className="eyebrow">About me</p>
              <h2>Creative thinking.<br />Practical technology.</h2>
            </div>
            <p className="about-lead">
              I combine design awareness, front-end development, and analytical thinking
              to create digital work that is useful, polished, and easy to understand.
            </p>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              <p>
                Through EEE’Z-TECH, I build modern, responsive websites and help people make
                sense of data through clear visuals and thoughtful presentation.
              </p>
              <p>
                My approach is simple: understand the problem, focus on what users need,
                and deliver a solution that feels intentional across every screen size.
              </p>
            </div>
            <div className="about-stats" aria-label="Professional focus areas">
              <article><strong>3</strong><span>Core disciplines</span></article>
              <article><strong>100%</strong><span>Responsive focus</span></article>
              <article><strong>UI/UX</strong><span>Design-minded</span></article>
            </div>
          </div>
        </section>

        <section className="expertise section" id="expertise">
          <div className="section-heading">
            <p className="eyebrow">What I do</p>
            <h2>Skills that solve real problems.</h2>
          </div>
          <div className="service-grid">
            <article className="service-card">
              <div className="service-number">01</div>
              <h3>Front-end development</h3>
              <p>Modern, responsive, and accessible websites with engaging user experiences.</p>
              <div className="skill-list"><span>React</span><span>JavaScript</span><span>HTML/CSS</span></div>
            </article>
            <article className="service-card featured">
              <div className="service-number">02</div>
              <h3>Data analysis</h3>
              <p>Clear insights from data through cleaning, interpretation, reporting, and visualization.</p>
              <div className="skill-list"><span>Excel</span><span>Reporting</span><span>Visualization</span></div>
            </article>
            <article className="service-card">
              <div className="service-number">03</div>
              <h3>Creative design</h3>
              <p>Visually compelling digital work that communicates ideas and strengthens brand identity.</p>
              <div className="skill-list"><span>UI design</span><span>Branding</span><span>Presentations</span></div>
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
                <span>Responsive design</span>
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
              href="mailto:ebrigboelvis85@gmail.com?subject=Project%20enquiry"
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
