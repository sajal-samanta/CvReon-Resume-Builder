import React, { useRef, useEffect, useState } from "react";
import "./Home.css";
import { 
  IoLogoTwitter, 
  IoLogoGithub, 
  IoArrowDown,
  IoCheckmarkCircle,
  IoRocket,
  IoSparkles,
  IoDocumentText,
  IoDownload,
  IoEye
} from "react-icons/io5";
import { Link } from "react-router-dom";
import Header from "./Header";

// Import ALL 6 template images
import classicImg from "../assets/classic.png";
import creativeImg from "../assets/creative.png";
import minimalistImg from "../assets/minimalist.png";
import professionalImg from "../assets/professional.png";
import modernImg from "../assets/modern.png";
import atsImg from "../assets/ats.png";

function Home() {
  const scollToRef = useRef();
  const [scrollPosition, setScrollPosition] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };

    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollFunc = () => {
    scollToRef.current.scrollIntoView({ behavior: "smooth" });
  };

  // All 6 templates data
  const templates = [
    {
      id: 1,
      name: "Professional",
      description: "Clean, corporate design for traditional industries",
      badge: "Most Popular",
      img: professionalImg,
      type: "professional"
    },
    {
      id: 2,
      name: "Minimalist",
      description: "Modern, clean design for tech and creative fields",
      badge: "AI Recommended",
      img: minimalistImg,
      featured: true,
      type: "minimalist"
    },
    {
      id: 3,
      name: "Creative",
      description: "Unique design for design and marketing professionals",
      badge: "Creative",
      img: creativeImg,
      type: "creative"
    },
    {
      id: 4,
      name: "Classic",
      description: "Traditional layout perfect for all industries",
      badge: "Classic",
      img: classicImg,
      type: "classic"
    },
    {
      id: 5,
      name: "Modern",
      description: "Contemporary design for tech and creative roles",
      badge: "Modern",
      img: modernImg,
      type: "modern"
    },
    {
      id: 6,
      name: "ATS Friendly",
      description: "Optimized for Applicant Tracking Systems",
      badge: "ATS Optimized",
      img: atsImg,
      type: "ats-friendly"
    }
  ];

  const features = [
    { icon: <IoCheckmarkCircle />, text: "ATS-Friendly", desc: "Pass through automated screening systems" },
    { icon: <IoRocket />, text: "Quick & Easy", desc: "Create in minutes, not hours" },
    { icon: <IoSparkles />, text: "AI Powered", desc: "Smart suggestions and templates" },
    { icon: <IoDocumentText />, text: "Multiple Formats", desc: "PDF, Word, and online versions" },
    { icon: <IoEye />, text: "Real-time Preview", desc: "See changes instantly" },
    { icon: <IoDownload />, text: "One-Click Download", desc: "Export with a single click" }
  ];

  const testimonials = [
    { name: "Sarah Johnson", role: "Product Manager", text: "Landed 3 interviews in 2 weeks!" },
    { name: "Michael Chen", role: "Software Engineer", text: "Best resume builder I've used. The AI suggestions are spot on." },
    { name: "Jessica Williams", role: "Marketing Director", text: "My resume went from average to exceptional." }
  ];

  return (
    <>
      <Header handleclick={scrollFunc} />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="gradient-bg" style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, var(--gradient-1), var(--gradient-2), var(--gradient-3))`
        }}></div>
        <div className="particles-container" id="particles-js"></div>
        
        <div className="hero-content">
          <div className="logo-brand">
            <IoSparkles className="sparkle-icon" />
            <h1 className="main-heading">
              Cv<span className="highlight">Reon</span>
            </h1>
            <p className="tagline">AI-Powered Resume Excellence</p>
          </div>
          
          <h2 className="hero-headline">
            Craft Your <span className="gradient-text">Perfect Resume</span>
            <br />
            in Minutes, Not Hours
          </h2>
          
          <p className="hero-subhead">
            Professional, ATS-friendly resumes that land interviews.
            No design skills required – just your career story.
          </p>

          <div className="cta-buttons">
            <Link to="/resumebuild" className="cta-primary">
              <IoRocket className="cta-icon" />
              Start Building Free
              <div className="shine-effect"></div>
            </Link>
            <button className="cta-secondary" onClick={scrollFunc}>
              <IoArrowDown className="cta-icon" />
              See How It Works
            </button>
          </div>

          <div className="floating-stats">
            <div className="stat-item">
              <span className="stat-number">6+</span>
              <span className="stat-label">Templates</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">95%</span>
              <span className="stat-label">Interview Rate</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">4.9</span>
              <span className="stat-label">User Rating</span>
            </div>
          </div>
        </div>

        <div className="scroll-indicator" onClick={scrollFunc}>
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <p>Scroll to explore</p>
        </div>
      </section>

      {/* Templates Showcase - ALL 6 TEMPLATES */}
      <section className="templates-section" ref={scollToRef}>
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-decoration">//</span>
            Total 6 Professional Templates
            <span className="title-decoration">//</span>
          </h2>
          <p className="section-subtitle">
            Choose from our carefully designed, ATS-optimized templates
          </p>
        </div>

        <div className="templates-grid">
          {templates.map((template, index) => (
            <div 
              key={template.id} 
              className={`template-card ${template.featured ? 'featured' : ''}`}
            >
              <div className="template-badge">
                {template.badge}
              </div>
              <div className="template-image-container">
                <img 
                  src={template.img} 
                  alt={`${template.name} Template`} 
                  className="template-img"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/400x250/4361ee/ffffff?text=${template.name}`;
                  }}
                />
                <div className="template-overlay">
                  <div className="overlay-content">
                    <span className="preview-text">Click to Select</span>
                  </div>
                </div>
              </div>
              <h3 className="template-name">{template.name}</h3>
              <p className="template-desc">{template.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">
            Why Choose <span className="highlight">CvReon</span>
          </h2>
          <p className="section-subtitle">
            Everything you need to create a winning resume
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              className="feature-card" 
              key={index}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.text}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="steps-section">
        <div className="section-header">
          <h2 className="section-title">
            Create Your Resume in 4 Simple Steps
          </h2>
          <p className="section-subtitle">
            From start to finish in under 10 minutes
          </p>
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <div className="step-number">01</div>
            <div className="step-content">
              <h3>Input Your Details</h3>
              <p>Fill in your work experience, education, skills, and achievements</p>
            </div>
          </div>
          
          <div className="timeline-item">
            <div className="step-number">02</div>
            <div className="step-content">
              <h3>Choose Your Template</h3>
              <p>Select from our 6 professionally designed, ATS-friendly templates</p>
            </div>
          </div>
          
          <div className="timeline-item">
            <div className="step-number">03</div>
            <div className="step-content">
              <h3>Customize & Preview</h3>
              <p>Adjust colors, fonts, and layout with real-time preview</p>
            </div>
          </div>
          
          <div className="timeline-item">
            <div className="step-number">04</div>
            <div className="step-content">
              <h3>Download & Share</h3>
              <p>Export as PDF or share directly with employers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="section-header">
          <h2 className="section-title">
            Trusted by Professionals
          </h2>
          <p className="section-subtitle">
            See what our users have to say
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div className="testimonial-card" key={index}>
              <div className="testimonial-content">
                <p className="testimonial-text">"{testimonial.text}"</p>
              </div>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <div className="cta-container">
          <div className="cta-content">
            <h2 className="cta-title">
              Ready to Transform Your Career?
            </h2>
            <p className="cta-subtitle">
              Join thousands of professionals who landed their dream jobs with CvReon
            </p>
            <div className="cta-features">
              <div className="cta-feature">
                <IoCheckmarkCircle className="check-icon" />
                <span>No credit card required</span>
              </div>
              <div className="cta-feature">
                <IoCheckmarkCircle className="check-icon" />
                <span>Free template downloads</span>
              </div>
              <div className="cta-feature">
                <IoCheckmarkCircle className="check-icon" />
                <span>Unlimited revisions</span>
              </div>
            </div>
            <Link to="/resumebuild" className="cta-button-main">
              <IoRocket className="button-icon" />
              Create My Resume Now
              <div className="button-shimmer"></div>
            </Link>
            <p className="cta-note">Get started in seconds. No sign-up required.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="contact-footer" ref={scollToRef}>
        <div className="footer-content">
          <div className="footer-brand">
            <h3 className="footer-logo">Cv<span className="highlight">Reon</span></h3>
            <p className="footer-tagline">Building careers, one resume at a time</p>
          </div>
          
          <div className="footer-links">
            <div className="link-column">
              <h4>Product</h4>
              <a href="#templates">6 Templates</a>
              <a href="#features">Features</a>
              <a href="#pricing">Free Forever</a>
            </div>
            <div className="link-column">
              <h4>Company</h4>
              <a href="#about">About Us</a>
              <a href="#blog">Blog</a>
              <a href="#careers">Careers</a>
            </div>
            <div className="link-column">
              <h4>Support</h4>
              <a href="#help">Help Center</a>
              <a href="#contact">Contact</a>
              <a href="#faq">FAQ</a>
            </div>
          </div>

          <div className="footer-social">
            <h4>Connect With Us</h4>
            <div className="social-icons">
              <a
                href="https://github.com/sajal-samanta"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <IoLogoTwitter className="social-icon" />
              </a>
              <a
                href="https://github.com/sajal-samanta"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <IoLogoGithub className="social-icon" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} CvReon. All rights reserved.</p>
          <div className="legal-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#cookies">Cookie Policy</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Home;