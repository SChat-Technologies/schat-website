
import { useState } from 'react'
import './App.css'

const services = [
  {
    number: '01',
    title: 'Website Development',
    description: 'Modern, responsive and professional websites designed to help businesses build their online presence.',
    icon: '🌐',
  },
  {
    number: '02',
    title: 'Custom Web Applications',
    description: 'Practical web-based solutions designed around your business requirements and workflows.',
    icon: '⚙️',
  },
  {
    number: '03',
    title: 'Backend Development',
    description: 'Backend services and REST APIs using Java, Spring Boot and modern development practices.',
    icon: '💻',
  },
  {
    number: '04',
    title: 'Business Automation',
    description: 'Technology solutions that simplify repetitive tasks and improve business processes.',
    icon: '⚡',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="website">
      <header className="navbar">

<a href="#home" className="logo" onClick={closeMenu}>
  <img
    src="/images/schat-symbol.png"
    alt="SChat symbol"
    className="logo-image"
  />
  <span>SChat Technologies</span>
</a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
{['Home', 'About', 'Services', 'Projects', 'Contact'].map((item) => (            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}
          <a href="#contact" className="nav-cta" onClick={closeMenu}>
            Let's Talk <span>↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot" />
              SOFTWARE SOLUTIONS FOR BUSINESSES
            </div>

            <h1>
              Turning Ideas Into
              <span className="gradient-text"> Digital Solutions.</span>
            </h1>

            <p className="hero-description">
              We build modern websites and practical software solutions
              that help businesses work smarter, grow faster and move forward.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="primary-btn">
                Start a Project <span>↗</span>
              </a>
              <a href="#services" className="secondary-btn">
                Explore Services <span>↓</span>
              </a>
            </div>

            <div className="hero-note">
              <span className="note-line" />
              Thoughtful technology. Practical results.
            </div>
          </div>

          <div className="hero-visual">
            <div className="orb orb-one" />
            <div className="orb orb-two" />
            <div className="code-card">
              <div className="code-header">
                <div className="window-dots">
                  <i /><i /><i />
                </div>
                <span>digital-solutions.jsx</span>
              </div>
              <div className="code-content">
                <p><span className="code-purple">const</span> <span className="code-blue">future</span> = {'{'}</p>
                <p className="indent"><span className="code-green">ideas</span>: <span className="code-yellow">'Great ideas'</span>,</p>
                <p className="indent"><span className="code-green">technology</span>: <span className="code-yellow">'Smart solutions'</span>,</p>
                <p className="indent"><span className="code-green">purpose</span>: <span className="code-yellow">'Business growth'</span>,</p>
                <p>{'}'}</p>
                <br />
                <p><span className="code-purple">export default</span> future;</p>
                <span className="cursor" />
              </div>
              <div className="code-footer">
                <span>● Building what's next</span>
                <span>JavaScript</span>
              </div>
            </div>
            <div className="floating-tag tag-top">✦ Innovation</div>
            <div className="floating-tag tag-bottom">⌘ Technology</div>
          </div>
        </section>

        <section className="trust-strip">
          <span>OUR APPROACH</span>
          <div>Purpose-driven development</div>
          <div>Business-focused solutions</div>
          <div>Quality-oriented delivery</div>
        </section>

        <section className="about section" id="about">
          <div className="section-label">01 — ABOUT SCHAT</div>

<div className="about-content">
  <h2>
    Technology should solve
    <span className="gradient-text"> real problems.</span>
  </h2>

  <div className="about-detail">
    <img
      src="/images/schat-full-logo.png"
      alt="SChat Technologies — Since 2026"
      className="about-brand-logo"
    />

    <p>
      SChat Technologies is focused on turning business requirements
      into useful digital solutions. From professional websites to
      custom software, our approach starts with understanding the
      problem and building a solution around it.
    </p>
  </div>
</div>
        </section>

        <section className="services section" id="services">
          <div className="section-label">02 — WHAT WE DO</div>
          <div className="section-heading">
            <h2>Solutions built around <span className="gradient-text">your needs.</span></h2>
            <p>Practical technology services to support your business journey.</p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-top">
                  <span className="service-icon">{service.icon}</span>
                  <span className="service-number">{service.number}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact" className="service-link">Discuss a project ↗</a>
              </article>
            ))}
          </div>
        </section>

<section className="projects section" id="projects">
  <div className="section-label">03 — SELECTED WORK</div>

  <div className="section-heading">
    <h2>
      Ideas transformed into
      <span className="gradient-text"> digital experiences.</span>
    </h2>
    <p>
      A selection of concepts demonstrating the types of solutions
      SChat Technologies can create.
    </p>
  </div>

  <div className="project-grid">
    <article className="project-card">
      <div className="project-preview preview-one">
        <div className="preview-window">
          <div className="preview-top">
            <span>BRAND STUDIO</span>
            <span>HOME ABOUT CONTACT</span>
          </div>
          <div className="preview-body">
            <small>CREATIVE DIGITAL AGENCY</small>
            <h3>Ideas deserve<br />a great website.</h3>
            <span className="preview-button">Explore services ↗</span>
          </div>
        </div>
      </div>
      <div className="project-info">
        <span className="project-type">DEMO CONCEPT · 01</span>
        <h3>Business Website</h3>
        <p>A modern, responsive website concept for a professional service business.</p>
        <div className="project-tags">
          <span>React</span><span>CSS</span><span>Responsive</span>
        </div>
      </div>
    </article>

    <article className="project-card">
      <div className="project-preview preview-two">
        <div className="store-window">
          <div className="store-header">MINIMAL STORE</div>
          <div className="store-product">
            <div className="product-shape">✦</div>
            <div>
              <small>NEW COLLECTION</small>
              <h3>Designed for<br />everyday living.</h3>
              <span className="store-button">SHOP NOW</span>
            </div>
          </div>
        </div>
      </div>
      <div className="project-info">
        <span className="project-type">DEMO CONCEPT · 02</span>
        <h3>E-commerce Website</h3>
        <p>A sample online store concept with product-focused layouts and shopping experiences.</p>
        <div className="project-tags">
          <span>React</span><span>CSS</span><span>UI Design</span>
        </div>
      </div>
    </article>

    <article className="project-card">
      <div className="project-preview preview-three">
        <div className="dashboard-window">
          <small>BUSINESS OVERVIEW</small>
          <h3>Dashboard</h3>
          <div className="dashboard-stats">
            <div><small>REVENUE</small><b>₹48,500</b></div>
            <div><small>ORDERS</small><b>126</b></div>
          </div>
          <div className="chart-bars">
            <i/><i/><i/><i/><i/><i/><i/>
          </div>
        </div>
      </div>
      <div className="project-info">
        <span className="project-type">DEMO CONCEPT · 03</span>
        <h3>Business Dashboard</h3>
        <p>A visual concept for presenting business information and performance metrics.</p>
        <div className="project-tags">
          <span>React</span><span>Dashboard UI</span><span>CSS</span>
        </div>
      </div>
    </article>
  </div>

  <p className="portfolio-disclaimer">
    These are demonstration concepts, not completed client projects.
  </p>
</section>

        <section className="contact section" id="contact">
          <div className="contact-box">
            <div className="section-label">03 — LET'S CONNECT</div>
            <h2>Have an idea? <span className="gradient-text">Let's build it.</span></h2>
            <p>
              Tell us about your business requirements and let's explore
              the right technology solution for your needs.
            </p>

<form
  className="contact-form"
  action="https://formspree.io/f/xwlbykkp"
  method="POST"
>
  <input
    type="text"
    name="name"
    placeholder="Your name"
    required
  />

  <input
    type="email"
    name="email"
    placeholder="Your email address"
    required
  />

  <input
    type="text"
    name="subject"
    placeholder="What do you need?"
    required
  />

  <textarea
    name="message"
    placeholder="Tell us about your project..."
    rows="5"
    required
  />

  <button type="submit" className="primary-btn">
    Send Enquiry ↗
  </button>
</form>
            <p className="contact-note">
              schattechnologies@gmail.com
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">

<a href="#home" className="logo">
  <img
    src="/images/schat-symbol.png"
    alt="SChat symbol"
    className="logo-image"
  />
  <span>SChat Technologies</span>
</a>
        <p>© {new Date().getFullYear()} SChat Technologies. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
