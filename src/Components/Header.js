import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import "./Header.css"
import { 
  BsMenuButtonWideFill, 
  BsFillPersonFill, 
  BsFillChatDotsFill,
  BsArrowRight,
  BsX
} from "react-icons/bs"
import { HiHome } from "react-icons/hi"
import logo from "../assets/logo.png"

function Header(props) {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <>
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-container">
          {/* Logo - Image Only */}
          <div className="logo-container">
            <Link to="/" className="logo-link">
              <div className="logo-wrapper">
                <img src={logo} alt="CvReon Logo" className="logo-image" />
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <ul className="nav-list">
              <li className={`nav-item ${location.pathname === "/" ? 'active' : ''}`}>
                <Link to="/" className="nav-link">
                  <HiHome className="nav-icon" />
                  <span>Home</span>
                </Link>
              </li>
              
              {location.pathname === "/" || location.pathname === "/about" ? (
                <li className="nav-item">
                  <Link to="/resumebuild" className="nav-link start-link">
                    <BsArrowRight className="nav-icon" />
                    <span>Start Building</span>
                  </Link>
                </li>
              ) : null}
              
              {location.pathname === "/" && (
                <li className="nav-item">
                  <button 
                    className="nav-link contact-link"
                    onClick={() => props.handleclick()}
                  >
                    <BsFillChatDotsFill className="nav-icon" />
                    <span>Contact</span>
                  </button>
                </li>
              )}
              
              <li className={`nav-item ${location.pathname === "/about" ? 'active' : ''}`}>
                <Link to="/about" className="nav-link">
                  <BsFillPersonFill className="nav-icon" />
                  <span>About</span>
                </Link>
              </li>
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-button"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <BsX className="menu-icon" />
            ) : (
              <BsMenuButtonWideFill className="menu-icon" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-nav-content">
            {/* Mobile Logo - Image Only */}
            <div className="mobile-logo">
              <img src={logo} alt="CvReon Logo" className="mobile-logo-image" />
            </div>
            
            <ul className="mobile-nav-list">
              <li className={`mobile-nav-item ${location.pathname === "/" ? 'active' : ''}`}>
                <Link to="/" className="mobile-nav-link" onClick={toggleMobileMenu}>
                  <HiHome className="mobile-nav-icon" />
                  <span>Home</span>
                </Link>
              </li>
              
              {location.pathname === "/" || location.pathname === "/about" ? (
                <li className="mobile-nav-item">
                  <Link to="/resumebuild" className="mobile-nav-link" onClick={toggleMobileMenu}>
                    <BsArrowRight className="mobile-nav-icon" />
                    <span>Start Building</span>
                    <span className="nav-badge">FREE</span>
                  </Link>
                </li>
              ) : null}
              
              {location.pathname === "/" && (
                <li className="mobile-nav-item">
                  <button 
                    className="mobile-nav-link"
                    onClick={() => {
                      props.handleclick()
                      toggleMobileMenu()
                    }}
                  >
                    <BsFillChatDotsFill className="mobile-nav-icon" />
                    <span>Contact</span>
                  </button>
                </li>
              )}
              
              <li className={`mobile-nav-item ${location.pathname === "/about" ? 'active' : ''}`}>
                <Link to="/about" className="mobile-nav-link" onClick={toggleMobileMenu}>
                  <BsFillPersonFill className="mobile-nav-icon" />
                  <span>About</span>
                </Link>
              </li>
            </ul>
            
            <div className="mobile-cta">
              <Link to="/resumebuild" className="mobile-cta-button" onClick={toggleMobileMenu}>
                <BsArrowRight className="cta-icon" />
                Create Your Resume Now
              </Link>
            </div>
          </div>
        </div>
      </header>
      
      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div className="mobile-overlay" onClick={toggleMobileMenu}></div>
      )}
    </>
  )
}

export default Header