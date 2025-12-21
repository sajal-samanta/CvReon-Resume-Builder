import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Selecttheme.css";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { getthemedata } from "../Redux/Reducers/themeReducer";
import { motion, AnimatePresence } from "framer-motion";
import ClipLoader from "react-spinners/ClipLoader";
import { 
  BsPaletteFill, 
  BsCheckCircleFill, 
  BsArrowLeft,
  BsArrowRight,
  BsLayoutWtf
} from "react-icons/bs";

// IMPORT YOUR ACTUAL IMAGES FROM ASSETS FOLDER
import classicImg from "../assets/classic.png";
import creativeImg from "../assets/creative.png";
import minimalistImg from "../assets/minimalist.png";
import professionalImg from "../assets/professional.png";
import modernImg from "../assets/modern.png";
import atsImg from "../assets/ats.png";

function Selecttheme() {
  const [loading, setLoading] = useState(true);
  const themeredux = useSelector((state) => state.theme);
  const userredux = useSelector((state) => state.user.userdata);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const prefill = themeredux.theme || { themename: "", color: "" };
  const [selectedTheme, setSelectedTheme] = useState(prefill);
  const [hoveredTheme, setHoveredTheme] = useState(null);

  // Template data with YOUR ACTUAL IMAGES
  const themedata = [
    {
      themename: "Classic",
      description: "Traditional layout perfect for all industries",
      features: ["Clean Layout", "Professional", "Easy to Read"],
      colors: ["#4361ee", "#7209b7", "#f72585", "#4cc9f0", "#3a0ca3"],
      img: classicImg  // Use imported image
    },
    {
      themename: "Modern",
      description: "Contemporary design for tech and creative roles",
      features: ["Modern Layout", "Creative", "Visual Appeal"],
      colors: ["#4361ee", "#7209b7", "#f72585", "#06d6a0", "#ffd166"],
      img: modernImg  // Use imported image
    },
    {
      themename: "Creative",
      description: "Unique design for designers and artists",
      features: ["Creative Layout", "Portfolio Style", "Visual Focus"],
      colors: ["#f72585", "#7209b7", "#4361ee", "#ff9e00", "#8338ec"],
      img: creativeImg  // Use imported image
    },
    {
      themename: "Minimalist",
      description: "Clean and simple for maximum impact",
      features: ["Minimal Design", "Focus on Content", "Elegant"],
      colors: ["#2b2d42", "#4361ee", "#7209b7", "#495057", "#212529"],
      img: minimalistImg  // Use imported image
    },
    {
      themename: "Professional",
      description: "Corporate style for formal industries",
      features: ["Corporate Style", "Formal", "Traditional"],
      colors: ["#2b2d42", "#4361ee", "#495057", "#343a40", "#212529"],
      img: professionalImg  // Use imported image
    },
    {
      themename: "ATS Friendly",
      description: "Optimized for Applicant Tracking Systems",
      features: ["ATS Optimized", "Keyword Friendly", "High Score"],
      colors: ["#4361ee", "#7209b7", "#f72585", "#06d6a0", "#ff9e00"],
      img: atsImg  // Use imported image
    }
  ];

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: prefill
  });

  const onSubmit = () => {
    dispatch(getthemedata(selectedTheme));
    navigate(`/theme-${selectedTheme.themename.toLowerCase().replace(/\s+/g, '-')}/download`);
  };

  const handleBack = () => {
    navigate("/resumebuild");
  };

  useEffect(() => {
    setLoading(true);
    if (!userredux.personal) {
      navigate("/");
    }
    
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, [userredux, navigate]);

  const handleThemeSelect = (theme) => {
    setSelectedTheme({
      themename: theme.themename,
      color: theme.colors[0]
    });
  };

  const handleColorSelect = (color) => {
    setSelectedTheme(prev => ({
      ...prev,
      color: color
    }));
  };

  const currentTheme = themedata.find(t => t.themename === selectedTheme.themename);

  // Handle image loading errors with fallback
  const handleImageError = (e, themeName) => {
    console.log(`Failed to load image for ${themeName}`);
    // Create a colored fallback with text
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 250;
    const ctx = canvas.getContext('2d');
    
    // Create gradient background
    const gradient = ctx.createLinearGradient(0, 0, 400, 250);
    gradient.addColorStop(0, '#4361ee');
    gradient.addColorStop(1, '#7209b7');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 400, 250);
    
    // Add text
    ctx.fillStyle = 'white';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(themeName, 200, 125);
    
    // Set the canvas as image source
    e.target.src = canvas.toDataURL();
  };

  return (
    <>
      {loading ? (
        <div className="loader-container">
          <ClipLoader color="#4361ee" size={60} />
          <p>Loading themes...</p>
        </div>
      ) : (
        <motion.div 
          className="theme-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="theme-header">
            <div className="theme-header-content">
              <BsPaletteFill className="header-icon" />
              <h1>Choose Your <span className="highlight">Resume Style</span></h1>
              <p className="subtitle">
                Select from 6 professionally designed templates optimized for ATS systems
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="theme-form">
            <div className="theme-selection-section">
              <div className="section-header">
                <BsLayoutWtf className="section-icon" />
                <h2>Select Template</h2>
                <span className="section-counter">
                  6 templates available
                </span>
              </div>

              <div className="themes-grid">
                <AnimatePresence>
                  {themedata.map((theme, index) => (
                    <motion.div
                      key={index}
                      className={`theme-card ${
                        selectedTheme.themename === theme.themename ? "selected" : ""
                      }`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      whileHover={{ y: -5 }}
                      onClick={() => handleThemeSelect(theme)}
                      onMouseEnter={() => setHoveredTheme(theme.themename)}
                      onMouseLeave={() => setHoveredTheme(null)}
                    >
                      <div className="theme-image-container">
                        <img 
                          src={theme.img} 
                          alt={theme.themename}
                          className="theme-image"
                          onError={(e) => handleImageError(e, theme.themename)}
                        />
                        <div className="theme-overlay">
                          <div className="overlay-content">
                            <span className="preview-text">
                              {hoveredTheme === theme.themename ? "Click to Select" : ""}
                            </span>
                          </div>
                        </div>
                        {selectedTheme.themename === theme.themename && (
                          <div className="selection-badge">
                            <BsCheckCircleFill />
                          </div>
                        )}
                      </div>
                      <div className="theme-info">
                        <h3 className="theme-name">{theme.themename}</h3>
                        <p className="theme-desc">{theme.description}</p>
                        <div className="theme-features">
                          {theme.features.map((feature, i) => (
                            <span key={i} className="feature-tag">{feature}</span>
                          ))}
                        </div>
                      </div>
                      <input
                        type="radio"
                        {...register("theme", { required: true })}
                        value={theme.themename}
                        checked={selectedTheme.themename === theme.themename}
                        onChange={() => {}}
                        className="theme-radio"
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {errors.theme && (
                <motion.div 
                  className="error-message"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  Please select a template
                </motion.div>
              )}
            </div>

            <AnimatePresence>
              {selectedTheme.themename && currentTheme && (
                <motion.div 
                  className="color-selection-section"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="section-header">
                    <BsPaletteFill className="section-icon" />
                    <h2>Customize Color Scheme</h2>
                    <span className="section-counter">
                      Choose your preferred accent color
                    </span>
                  </div>

                  <div className="colors-grid">
                    {currentTheme.colors.map((color, index) => (
                      <motion.div
                        key={index}
                        className={`color-option ${
                          selectedTheme.color === color ? "selected" : ""
                        }`}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.2, delay: index * 0.05 }}
                        whileHover={{ scale: 1.1 }}
                        onClick={() => handleColorSelect(color)}
                      >
                        <div 
                          className="color-preview"
                          style={{ backgroundColor: color }}
                        >
                          {selectedTheme.color === color && (
                            <BsCheckCircleFill className="color-check" />
                          )}
                        </div>
                        <span className="color-name">
                          {color.toUpperCase()}
                        </span>
                        <input
                          type="radio"
                          {...register("color", { required: true })}
                          value={color}
                          checked={selectedTheme.color === color}
                          onChange={() => {}}
                          className="color-radio"
                        />
                      </motion.div>
                    ))}
                  </div>

                  {errors.color && (
                    <div className="error-message">
                      Please select a color
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="action-buttons">
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={handleBack}
              >
                <BsArrowLeft className="btn-icon" />
                Back to Form
              </button>
              
              <div className="selection-preview">
                {selectedTheme.themename && (
                  <div className="preview-info">
                    <span className="selected-theme">
                      Selected: <strong>{selectedTheme.themename}</strong>
                    </span>
                    {selectedTheme.color && (
                      <span className="selected-color">
                        Color: 
                        <span 
                          className="color-dot"
                          style={{ backgroundColor: selectedTheme.color }}
                        />
                        {selectedTheme.color.toUpperCase()}
                      </span>
                    )}
                  </div>
                )}
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={!selectedTheme.themename || !selectedTheme.color}
              >
                Continue to Preview
                <BsArrowRight className="btn-icon" />
              </button>
            </div>
          </form>

          <div className="theme-tips">
            <div className="tip-header">
              <BsCheckCircleFill className="tip-icon" />
              <h4>Template Tips</h4>
            </div>
            <div className="tips-grid">
              <div className="tip">
                <h5>ATS Friendly</h5>
                <p>Optimized for Applicant Tracking Systems - highest chance of passing automated screening</p>
              </div>
              <div className="tip">
                <h5>Professional</h5>
                <p>Best for corporate jobs, finance, law, and traditional industries</p>
              </div>
              <div className="tip">
                <h5>Modern</h5>
                <p>Great for tech roles, startups, and creative positions</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}

export default Selecttheme;