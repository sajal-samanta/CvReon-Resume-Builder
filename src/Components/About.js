import React from 'react'
import "./About.css"
import { 
  IoRocket, 
  IoHeart, 
  IoLogoGithub, 
  IoGlobe,
  IoSparkles,
  IoPeople,
  IoRibbon,
  IoStar,
  IoAccessibility,
  IoBulb
} from "react-icons/io5";

function About() {
  return (
    <div className="about-container">
      {/* Hero Section */}
      <div className="about-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-badge">
            <IoSparkles className="sparkle-icon" />
            <span>Create your resume in seconds.</span>
          </div>
          <h1 className="hero-title">
            Our <span className="gradient-text">Mission</span>
          </h1>
          <p className="hero-subtitle">
            Democratizing resume building with AI-powered tools for everyone
          </p>
        </div>
      </div>

      {/* Mission Statement */}
      <section className="mission-section">
        <div className="mission-content">
          <IoAccessibility className="mission-icon" />
          <h2>Building Career Equality</h2>
          <p className="mission-text">
            At <span className="highlight">Cvreon</span>, we believe everyone deserves access to professional 
            career tools regardless of their background or budget. Our mission is to democratize 
            resume building by providing free, AI-powered tools that help job seekers worldwide 
            present their best selves to employers.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="story-content">
          <div className="story-header">
            <IoBulb className="story-icon" />
            <h2>Our Story</h2>
          </div>
          <div className="story-text">
            <p>
              Cvreon was born from a simple observation: most resume builders were either 
              too expensive or too complex. We set out to create a platform that combines 
              cutting-edge technology with beautiful design, making professional resume 
              creation accessible to everyone.
            </p>
            <p className="mt-3">
              This React resume builder was crafted by <strong>Sajal Samanta</strong>  
              <span className="accent"> </span>,
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <h2 className="values-title">Our Core Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon accessibility">
              <IoAccessibility />
            </div>
            <h3>Accessibility</h3>
            <p>Free professional tools for all job seekers</p>
          </div>
          <div className="value-card">
            <div className="value-icon innovation">
              <IoSparkles />
            </div>
            <h3>Innovation</h3>
            <p>Leveraging AI for smarter resume creation</p>
          </div>
          <div className="value-card">
            <div className="value-icon community">
              <IoPeople />
            </div>
            <h3>Community</h3>
            <p>Built by developers for the community</p>
          </div>
          <div className="value-card">
            <div className="value-icon quality">
              <IoStar />
            </div>
            <h3>Quality</h3>
            <p>Professional-grade templates and tools</p>
          </div>
        </div>
      </section>

      {/* CTA Links */}
      <section className="links-section">
        <div className="links-container">
          <h2 className="links-title">Get Involved</h2>
          <p className="links-subtitle">Join our community and contribute to the project</p>
          
          <div className="links-grid">
            <a 
              href="https://github.com/sajal-samanta" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="link-card github"
            >
              <div className="link-icon">
                <IoLogoGithub />
              </div>
              <div className="link-content">
                <h3>Star on GitHub</h3>
                <p>Support our open-source project with a star</p>
              </div>
              <div className="link-arrow">→</div>
            </a>
            
            <a 
              href="https://github.com/sajal-samanta" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="link-card hackathon"
            >
              <div className="link-icon">
                <IoRocket />
              </div>
              <div className="link-content">
                <h3>Developer </h3>
                <p>Visit the Developer official portfolio website</p>
              </div>
              <div className="link-arrow">→</div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="about-footer">
        <div className="footer-content">
          <div className="footer-logo">
            <IoHeart className="heart-icon" />
            <span>Made with passion for the community</span>
          </div>
          <p className="footer-text">
            sajalsamanta964@gmail.com

            <p>+91 7063373825</p>
          </p>
        </div>
      </footer>
    </div>
  )
}

export default About