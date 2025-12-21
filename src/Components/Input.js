import React, { useEffect, useState } from "react";
import { 
  BsFillPlusCircleFill, 
  BsFillPersonFill,
  BsFillBriefcaseFill,
  BsFillLightbulbFill,
  BsFillBookFill,
  BsLinkedin,
  BsGithub,
  BsGlobe,
  BsUpload,
  BsFillInfoCircleFill
} from "react-icons/bs";
import { 
  RiCloseFill,
  RiUserLine,
  RiMailLine,
  RiSmartphoneLine,
  RiMapPinLine,
  RiGraduationCapLine,
  RiCalendarLine
} from "react-icons/ri";
import { 
  FaToolbox,
  FaProjectDiagram,
  FaCertificate,
  FaExternalLinkAlt
} from "react-icons/fa";
import { 
  IoIosSchool,
  IoMdTrendingUp,
  IoMdCreate
} from "react-icons/io";
import "./Input.css";
import { useForm, useFieldArray } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { clruserdata, getuserdata } from "../Redux/Reducers/userReducer";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ClipLoader from 'react-spinners/ClipLoader';

function Input() {
    const [loading, setLoading] = useState(true);
    const [activeSection, setActiveSection] = useState("personal");
    const [progress, setProgress] = useState(0);
    const userredux = useSelector(state => state.user.userdata)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [present, Setpresent] = useState([])
    const [grade, Setgrade] = useState([])
    
    const emptydata = {
        experience: [{
            company: "", description: "", worktitle: "", tags: "", yearfrom: "", yearto: "", present: false
        }],
        course: [{
            name: "", provider: ""
        }],
        education: [{
            degree: "", grade: "", university: "", yearfrom: "", yearto: "", gradetype: "percentage"
        }],
        personal: {
            technicalskill: [{
                skill: "", rate: ""
            }],
            interest: [{
                hobbie: ""
            }],
            name: "", lastname: "", date: "", email: "", mob: "",
            city: "", country: "", image: "",
            title: "", quote: ""
        },
        project: [{
            name: "", tech: "", des: "", link: ""
        }],
        link: {
            linkedin: "",
            github: "",
            portfolio: ""
        },
    }

    const filldata = userredux.personal ? userredux : emptydata

    const { register, handleSubmit, control, formState: { errors }, reset, watch } = useForm({
        defaultValues: filldata
    });

    const watchAllFields = watch();
    
    const {
        fields: interestFields,
        append: interestAppend,
        remove: interestRemove
    } = useFieldArray({ control, name: "personal.interest" });

    const {
        fields: technicalFields,
        append: technicalAppend,
        remove: technicalRemove
    } = useFieldArray({ control, name: "personal.technicalskill" });

    const {
        fields: experienceFields,
        append: experienceAppend,
        remove: experienceRemove
    } = useFieldArray({ control, name: "experience" });

    const {
        fields: courseFields,
        append: courseAppend,
        remove: courseRemove
    } = useFieldArray({ control, name: "course" });

    const {
        fields: educationFields,
        append: educationAppend,
        remove: educationRemove
    } = useFieldArray({ control, name: "education" });

    const {
        fields: projectFields,
        append: projectAppend,
        remove: projectRemove
    } = useFieldArray({ control, name: "project" });

    const sections = [
        { id: "personal", label: "Personal Info", icon: <BsFillPersonFill /> },
        { id: "skills", label: "Skills & Interests", icon: <BsFillLightbulbFill /> },
        { id: "experience", label: "Experience", icon: <BsFillBriefcaseFill /> },
        { id: "projects", label: "Projects", icon: <FaProjectDiagram /> },
        { id: "education", label: "Education", icon: <IoIosSchool /> },
        { id: "courses", label: "Courses", icon: <FaCertificate /> },
        { id: "social", label: "Social Links", icon: <BsLinkedin /> },
    ];

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });

        if(userredux.experience) {
            userredux.experience.forEach((val, index) => {
                if(val.present === true) {
                    Setpresent(prev => [...prev, index]);
                }
            });

            userredux.education.forEach((val, index) => {
                if(val.gradetype === "grade") {
                    Setgrade(prev => [...prev, index]);
                }
            });
        }

        const timer = setTimeout(() => {
            setLoading(false);
        }, 800);

        // Calculate progress
        const filledFields = Object.keys(watchAllFields).filter(key => {
            if (typeof watchAllFields[key] === 'object') {
                return Object.values(watchAllFields[key]).some(val => val && val.toString().trim() !== '');
            }
            return watchAllFields[key] && watchAllFields[key].toString().trim() !== '';
        }).length;
        
        const totalFields = Object.keys(emptydata).length;
        const calculatedProgress = Math.min(100, Math.round((filledFields / totalFields) * 100));
        setProgress(calculatedProgress);

        return () => clearTimeout(timer);
    }, [userredux, watchAllFields]);

    const onSubmit = (data) => {
        dispatch(getuserdata(data));
        navigate("/selecttheme");
    };

    const checkboxFunc = (e, index) => {
        const { checked } = e.target;
        const isPresent = present.includes(index);

        if(!isPresent && checked) {
            Setpresent(prev => [...prev, index]);
        } else if(isPresent && !checked) {
            Setpresent(prev => prev.filter(i => i !== index));
        }
    };

    const graderadioFunc = (e, index) => {
        const isGrade = grade.includes(index);
        
        if(!isGrade && e.target.value === "grade") {
            Setgrade(prev => [...prev, index]);
        } else if(isGrade && e.target.value === "percentage") {
            Setgrade(prev => prev.filter(i => i !== index));
        }
    };

    const clrFunc = () => {
        dispatch(clruserdata());
        reset(emptydata);
        Setpresent([]);
        Setgrade([]);
    };

    const renderSection = () => {
        switch(activeSection) {
            case "personal":
                return (
                    <motion.div 
                        className="form-section"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="section-title">
                            <RiUserLine className="section-icon" />
                            <h3>Personal Information</h3>
                        </div>
                        
                        <div className="form-grid">
                            <div className="input-group">
                                <label htmlFor="name">
                                    <RiUserLine className="input-icon" />
                                    First Name *
                                </label>
                                <input 
                                    id="name"
                                    {...register("personal.name", { required: true })} 
                                    placeholder="Enter your first name"
                                    className={errors.personal?.name ? "error" : ""}
                                />
                                {errors.personal?.name && <span className="error-message">First name is required</span>}
                            </div>

                            <div className="input-group">
                                <label htmlFor="lastname">
                                    <RiUserLine className="input-icon" />
                                    Last Name *
                                </label>
                                <input 
                                    id="lastname"
                                    {...register("personal.lastname", { required: true })} 
                                    placeholder="Enter your last name"
                                    className={errors.personal?.lastname ? "error" : ""}
                                />
                                {errors.personal?.lastname && <span className="error-message">Last name is required</span>}
                            </div>

                            <div className="input-group">
                                <label htmlFor="email">
                                    <RiMailLine className="input-icon" />
                                    Email *
                                </label>
                                <input 
                                    id="email"
                                    type="email"
                                    {...register("personal.email", { 
                                        required: true,
                                        pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i
                                    })} 
                                    placeholder="your.email@example.com"
                                    className={errors.personal?.email ? "error" : ""}
                                />
                                {errors.personal?.email && <span className="error-message">Valid email is required</span>}
                            </div>

                            <div className="input-group">
                                <label htmlFor="mob">
                                    <RiSmartphoneLine className="input-icon" />
                                    Mobile *
                                </label>
                                <input 
                                    id="mob"
                                    type="tel"
                                    {...register("personal.mob", { 
                                        required: true,
                                        pattern: /^[0-9]{10}$/
                                    })} 
                                    placeholder="10-digit mobile number"
                                    className="input-mob"
                                />
                                {errors.personal?.mob && <span className="error-message">Valid 10-digit mobile number required</span>}
                            </div>

                            <div className="input-group">
                                <label htmlFor="city">
                                    <RiMapPinLine className="input-icon" />
                                    City *
                                </label>
                                <input 
                                    id="city"
                                    {...register("personal.city", { required: true })} 
                                    placeholder="e.g. New York"
                                    className={errors.personal?.city ? "error" : ""}
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="country">
                                    <RiMapPinLine className="input-icon" />
                                    Country *
                                </label>
                                <input 
                                    id="country"
                                    {...register("personal.country", { required: true })} 
                                    placeholder="e.g. United States"
                                    className={errors.personal?.country ? "error" : ""}
                                />
                            </div>

                            <div className="input-group full-width">
                                <label htmlFor="title">
                                    <IoMdTrendingUp className="input-icon" />
                                    Professional Title *
                                </label>
                                <input 
                                    id="title"
                                    {...register("personal.title", { required: true })} 
                                    placeholder="e.g. Senior Frontend Developer"
                                    className={errors.personal?.title ? "error" : ""}
                                />
                                <small className="input-hint">This will be the main headline of your resume</small>
                            </div>

                            <div className="input-group full-width">
                                <label htmlFor="quote">
                                    <IoMdCreate className="input-icon" />
                                    Professional Summary *
                                </label>
                                <textarea 
                                    id="quote"
                                    rows="3"
                                    {...register("personal.quote", { required: true })} 
                                    placeholder="Describe your professional background, skills, and career goals in 2-3 sentences..."
                                    className={errors.personal?.quote ? "error" : ""}
                                />
                                <small className="input-hint">This is your elevator pitch. Make it compelling!</small>
                            </div>

                            <div className="input-group full-width">
                                <label htmlFor="image">
                                    <BsUpload className="input-icon" />
                                    Profile Image URL *
                                </label>
                                <div className="url-input-container">
                                    <input 
                                        id="image"
                                        type="url"
                                        {...register("personal.image", { 
                                            required: true,
                                            pattern: /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i
                                        })} 
                                        placeholder="https://example.com/your-profile.jpg"
                                        className={errors.personal?.image ? "error" : ""}
                                    />
                                    <div className="url-info" title="Right-click on your LinkedIn/GitHub profile image and copy image address">
                                        <BsFillInfoCircleFill />
                                    </div>
                                </div>
                                {errors.personal?.image && <span className="error-message">Valid image URL is required</span>}
                                <small className="input-hint">Upload to imgur.com or use LinkedIn/GitHub profile image URL</small>
                            </div>
                        </div>
                    </motion.div>
                );

            case "skills":
                return (
                    <motion.div 
                        className="form-section"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="section-title">
                            <BsFillLightbulbFill className="section-icon" />
                            <h3>Skills & Interests</h3>
                        </div>

                        <div className="skills-section">
                            <div className="section-subtitle">
                                <FaToolbox className="subtitle-icon" />
                                <h4>Technical Skills</h4>
                                <button 
                                    type="button" 
                                    className="add-item-btn"
                                    onClick={() => technicalAppend({ skill: "", rate: "" })}
                                >
                                    <BsFillPlusCircleFill /> Add Skill
                                </button>
                            </div>
                            
                            <div className="skills-grid">
                                {technicalFields.map((item, index) => (
                                    <div key={item.id} className="skill-item">
                                        <div className="skill-inputs">
                                            <input
                                                {...register(`personal.technicalskill[${index}].skill`, { required: true })}
                                                placeholder="e.g. React, Python, AWS"
                                                className={errors.personal?.technicalskill?.[index]?.skill ? "error" : ""}
                                            />
                                            <div className="skill-rating">
                                                <input
                                                    type="range"
                                                    min="0"
                                                    max="10"
                                                    step="1"
                                                    {...register(`personal.technicalskill[${index}].rate`, { required: true })}
                                                />
                                                <span className="rating-value">
                                                    {watchAllFields.personal?.technicalskill?.[index]?.rate || 5}/10
                                                </span>
                                            </div>
                                        </div>
                                        {index !== 0 && (
                                            <button 
                                                type="button" 
                                                className="remove-btn"
                                                onClick={() => technicalRemove(index)}
                                            >
                                                <RiCloseFill />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <div className="section-subtitle">
                                <BsFillLightbulbFill className="subtitle-icon" />
                                <h4>Interests & Hobbies</h4>
                                <button 
                                    type="button" 
                                    className="add-item-btn"
                                    onClick={() => interestAppend({ hobbie: "" })}
                                >
                                    <BsFillPlusCircleFill /> Add Interest
                                </button>
                            </div>
                            
                            <div className="interests-grid">
                                {interestFields.map((item, index) => (
                                    <div key={item.id} className="interest-item">
                                        <input
                                            {...register(`personal.interest[${index}].hobbie`, { required: true })}
                                            placeholder="e.g. Photography, Chess, Hiking"
                                            className={errors.personal?.interest?.[index]?.hobbie ? "error" : ""}
                                        />
                                        {index !== 0 && (
                                            <button 
                                                type="button" 
                                                className="remove-btn"
                                                onClick={() => interestRemove(index)}
                                            >
                                                <RiCloseFill />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                );

            case "experience":
                return (
                    <motion.div 
                        className="form-section"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="section-title">
                            <BsFillBriefcaseFill className="section-icon" />
                            <h3>Work Experience</h3>
                            <button 
                                type="button" 
                                className="add-section-btn"
                                onClick={() => experienceAppend({
                                    company: "", description: "", worktitle: "", tags: "", yearfrom: "", yearto: "", present: false
                                })}
                            >
                                <BsFillPlusCircleFill /> Add Experience
                            </button>
                        </div>

                        <AnimatePresence>
                            {experienceFields.map((item, index) => (
                                <motion.div 
                                    key={item.id} 
                                    className="experience-card"
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="card-header">
                                        <span className="card-number">#{index + 1}</span>
                                        {index !== 0 && (
                                            <button 
                                                type="button" 
                                                className="remove-card-btn"
                                                onClick={() => experienceRemove(index)}
                                            >
                                                <RiCloseFill /> Remove
                                            </button>
                                        )}
                                    </div>
                                    
                                    <div className="form-grid">
                                        <div className="input-group">
                                            <label>Job Title *</label>
                                            <input
                                                {...register(`experience[${index}].worktitle`, { required: true })}
                                                placeholder="e.g. Senior Developer"
                                                className={errors.experience?.[index]?.worktitle ? "error" : ""}
                                            />
                                        </div>

                                        <div className="input-group">
                                            <label>Company *</label>
                                            <input
                                                {...register(`experience[${index}].company`, { required: true })}
                                                placeholder="e.g. Google Inc."
                                                className={errors.experience?.[index]?.company ? "error" : ""}
                                            />
                                        </div>

                                        <div className="input-group full-width">
                                            <label>Description *</label>
                                            <textarea
                                                rows="3"
                                                {...register(`experience[${index}].description`, { required: true })}
                                                placeholder="Describe your responsibilities and achievements..."
                                            />
                                        </div>

                                        <div className="input-group full-width">
                                            <label>Technologies & Tools</label>
                                            <input
                                                {...register(`experience[${index}].tags`)}
                                                placeholder="React, Node.js, AWS (comma separated)"
                                            />
                                        </div>

                                        <div className="input-group">
                                            <label>Start Date *</label>
                                            <div className="date-input">
                                                <RiCalendarLine className="date-icon" />
                                                <input
                                                    type="text"
                                                    {...register(`experience[${index}].yearfrom`, { required: true })}
                                                    placeholder="MM/YYYY"
                                                />
                                            </div>
                                        </div>

                                        <div className="input-group">
                                            <label>End Date</label>
                                            <div className="date-input">
                                                <RiCalendarLine className="date-icon" />
                                                <input
                                                    type="text"
                                                    {...register(`experience[${index}].yearto`)}
                                                    placeholder="MM/YYYY"
                                                    disabled={present.includes(index)}
                                                />
                                            </div>
                                        </div>

                                        <div className="checkbox-group">
                                            <input
                                                type="checkbox"
                                                id={`present-${index}`}
                                                {...register(`experience[${index}].present`)}
                                                onChange={(e) => checkboxFunc(e, index)}
                                            />
                                            <label htmlFor={`present-${index}`}>
                                                I currently work here
                                            </label>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                );

            case "projects":
                return (
                    <motion.div 
                        className="form-section"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="section-title">
                            <FaProjectDiagram className="section-icon" />
                            <h3>Personal Projects</h3>
                            <button 
                                type="button" 
                                className="add-section-btn"
                                onClick={() => projectAppend({
                                    name: "", tech: "", des: "", link: ""
                                })}
                            >
                                <BsFillPlusCircleFill /> Add Project
                            </button>
                        </div>

                        <AnimatePresence>
                            {projectFields.map((item, index) => (
                                <motion.div 
                                    key={item.id} 
                                    className="project-card"
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="card-header">
                                        <span className="card-number">Project #{index + 1}</span>
                                        {index !== 0 && (
                                            <button 
                                                type="button" 
                                                className="remove-card-btn"
                                                onClick={() => projectRemove(index)}
                                            >
                                                <RiCloseFill /> Remove
                                            </button>
                                        )}
                                    </div>
                                    
                                    <div className="form-grid">
                                        <div className="input-group full-width">
                                            <label>Project Name *</label>
                                            <input
                                                {...register(`project[${index}].name`, { required: true })}
                                                placeholder="e.g. E-commerce Platform"
                                                className={errors.project?.[index]?.name ? "error" : ""}
                                            />
                                        </div>

                                        <div className="input-group full-width">
                                            <label>Technologies Used *</label>
                                            <input
                                                {...register(`project[${index}].tech`, { required: true })}
                                                placeholder="React, Node.js, MongoDB (comma separated)"
                                                className={errors.project?.[index]?.tech ? "error" : ""}
                                            />
                                        </div>

                                        <div className="input-group full-width">
                                            <label>Description</label>
                                            <textarea
                                                rows="3"
                                                {...register(`project[${index}].des`)}
                                                placeholder="Describe the project, your role, and key features..."
                                            />
                                        </div>

                                        <div className="input-group full-width">
                                            <label>
                                                <FaExternalLinkAlt className="input-icon" />
                                                Project Link
                                            </label>
                                            <input
                                                type="url"
                                                {...register(`project[${index}].link`)}
                                                placeholder="https://github.com/username/project"
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                );

            case "education":
                return (
                    <motion.div 
                        className="form-section"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="section-title">
                            <IoIosSchool className="section-icon" />
                            <h3>Education</h3>
                            <button 
                                type="button" 
                                className="add-section-btn"
                                onClick={() => educationAppend({
                                    degree: "", grade: "", university: "", yearfrom: "", yearto: "", gradetype: "percentage"
                                })}
                            >
                                <BsFillPlusCircleFill /> Add Education
                            </button>
                        </div>

                        <AnimatePresence>
                            {educationFields.map((item, index) => (
                                <motion.div 
                                    key={item.id} 
                                    className="education-card"
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="card-header">
                                        <span className="card-number">#{index + 1}</span>
                                        {index !== 0 && (
                                            <button 
                                                type="button" 
                                                className="remove-card-btn"
                                                onClick={() => educationRemove(index)}
                                            >
                                                <RiCloseFill /> Remove
                                            </button>
                                        )}
                                    </div>
                                    
                                    <div className="form-grid">
                                        <div className="input-group full-width">
                                            <label>Degree/Diploma *</label>
                                            <input
                                                {...register(`education[${index}].degree`, { required: true })}
                                                placeholder="e.g. Bachelor of Computer Science"
                                                className={errors.education?.[index]?.degree ? "error" : ""}
                                            />
                                        </div>

                                        <div className="input-group full-width">
                                            <label>University/Institute *</label>
                                            <input
                                                {...register(`education[${index}].university`, { required: true })}
                                                placeholder="e.g. Stanford University"
                                                className={errors.education?.[index]?.university ? "error" : ""}
                                            />
                                        </div>

                                        <div className="input-group">
                                            <label>Grade Type</label>
                                            <div className="radio-group">
                                                <label className={`radio-label ${!grade.includes(index) ? 'selected' : ''}`}>
                                                    <input
                                                        type="radio"
                                                        value="percentage"
                                                        {...register(`education[${index}].gradetype`)}
                                                        onClick={(e) => graderadioFunc(e, index)}
                                                    />
                                                    Percentage
                                                </label>
                                                <label className={`radio-label ${grade.includes(index) ? 'selected' : ''}`}>
                                                    <input
                                                        type="radio"
                                                        value="grade"
                                                        {...register(`education[${index}].gradetype`)}
                                                        onClick={(e) => graderadioFunc(e, index)}
                                                    />
                                                    CGPA/Grade
                                                </label>
                                            </div>
                                        </div>

                                        <div className="input-group">
                                            <label>Score *</label>
                                            <div className="score-input">
                                                <input
                                                    type="number"
                                                    step={grade.includes(index) ? "0.01" : "0.1"}
                                                    min="0"
                                                    max={grade.includes(index) ? "10" : "100"}
                                                    {...register(`education[${index}].grade`, { required: true })}
                                                    placeholder={grade.includes(index) ? "8.5" : "85.5"}
                                                />
                                                <span className="score-unit">
                                                    {grade.includes(index) ? "/10" : "%"}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="input-group">
                                            <label>Start Year *</label>
                                            <div className="date-input">
                                                <RiCalendarLine className="date-icon" />
                                                <input
                                                    type="text"
                                                    {...register(`education[${index}].yearfrom`, { required: true })}
                                                    placeholder="YYYY"
                                                />
                                            </div>
                                        </div>

                                        <div className="input-group">
                                            <label>End Year *</label>
                                            <div className="date-input">
                                                <RiCalendarLine className="date-icon" />
                                                <input
                                                    type="text"
                                                    {...register(`education[${index}].yearto`, { required: true })}
                                                    placeholder="YYYY"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                );

            case "courses":
                return (
                    <motion.div 
                        className="form-section"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="section-title">
                            <FaCertificate className="section-icon" />
                            <h3>Courses & Certifications</h3>
                            <button 
                                type="button" 
                                className="add-section-btn"
                                onClick={() => courseAppend({ name: "", provider: "" })}
                            >
                                <BsFillPlusCircleFill /> Add Course
                            </button>
                        </div>

                        <AnimatePresence>
                            {courseFields.map((item, index) => (
                                <motion.div 
                                    key={item.id} 
                                    className="course-card"
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="card-header">
                                        <span className="card-number">#{index + 1}</span>
                                        {index !== 0 && (
                                            <button 
                                                type="button" 
                                                className="remove-card-btn"
                                                onClick={() => courseRemove(index)}
                                            >
                                                <RiCloseFill /> Remove
                                            </button>
                                        )}
                                    </div>
                                    
                                    <div className="form-grid">
                                        <div className="input-group">
                                            <label>Course Name *</label>
                                            <input
                                                {...register(`course[${index}].name`, { required: true })}
                                                placeholder="e.g. Advanced React Patterns"
                                                className={errors.course?.[index]?.name ? "error" : ""}
                                            />
                                        </div>

                                        <div className="input-group">
                                            <label>Provider *</label>
                                            <input
                                                {...register(`course[${index}].provider`, { required: true })}
                                                placeholder="e.g. Coursera, Udemy"
                                                className={errors.course?.[index]?.provider ? "error" : ""}
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                );

            case "social":
                return (
                    <motion.div 
                        className="form-section"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="section-title">
                            <BsLinkedin className="section-icon" />
                            <h3>Social Links</h3>
                        </div>
                        
                        <div className="form-grid">
                            <div className="input-group">
                                <label htmlFor="linkedin">
                                    <BsLinkedin className="input-icon" />
                                    LinkedIn URL *
                                </label>
                                <input 
                                    id="linkedin"
                                    type="url"
                                    {...register("link.linkedin", { 
                                        required: true,
                                        pattern: /^https?:\/\/(www\.)?linkedin\.com\/.+/i
                                    })} 
                                    placeholder="https://linkedin.com/in/username"
                                    className={errors.link?.linkedin ? "error" : ""}
                                />
                                {errors.link?.linkedin && <span className="error-message">Valid LinkedIn URL required</span>}
                            </div>

                            <div className="input-group">
                                <label htmlFor="github">
                                    <BsGithub className="input-icon" />
                                    GitHub URL *
                                </label>
                                <input 
                                    id="github"
                                    type="url"
                                    {...register("link.github", { 
                                        required: true,
                                        pattern: /^https?:\/\/(www\.)?github\.com\/.+/i
                                    })} 
                                    placeholder="https://github.com/username"
                                    className={errors.link?.github ? "error" : ""}
                                />
                                {errors.link?.github && <span className="error-message">Valid GitHub URL required</span>}
                            </div>

                            <div className="input-group">
                                <label htmlFor="portfolio">
                                    <BsGlobe className="input-icon" />
                                    Portfolio/Website
                                </label>
                                <input 
                                    id="portfolio"
                                    type="url"
                                    {...register("link.portfolio")} 
                                    placeholder="https://yourportfolio.com"
                                />
                            </div>
                        </div>
                    </motion.div>
                );

            default:
                return null;
        }
    };

    return (
        <>
            {loading ? (
                <div className="loader-container">
                    <ClipLoader color="#4361ee" size={60} />
                    <p>Loading form...</p>
                </div>
            ) : (
                <div className="input-container">
                    <div className="input-header">
                        <h1>Build Your <span className="highlight">Perfect Resume</span></h1>
                        <p className="subtitle">Fill in your details step by step. We'll guide you through the process.</p>
                        
                        <div className="progress-container">
                            <div className="progress-bar">
                                <div 
                                    className="progress-fill"
                                    style={{ width: `${progress}%` }}
                                ></div>
                            </div>
                            <span className="progress-text">{progress}% Complete</span>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="input-form-container">
                        <div className="form-wrapper">
                            <div className="sidebar">
                                <div className="sidebar-header">
                                    <BsFillBookFill className="sidebar-icon" />
                                    <h3>Sections</h3>
                                </div>
                                
                                <div className="sidebar-sections">
                                    {sections.map(section => (
                                        <button
                                            key={section.id}
                                            type="button"
                                            className={`sidebar-item ${activeSection === section.id ? 'active' : ''}`}
                                            onClick={() => setActiveSection(section.id)}
                                        >
                                            <span className="sidebar-icon">{section.icon}</span>
                                            <span className="sidebar-label">{section.label}</span>
                                            <span className="sidebar-arrow">›</span>
                                        </button>
                                    ))}
                                </div>

                                <div className="sidebar-actions">
                                    <button 
                                        type="button" 
                                        className="sidebar-action-btn clear-btn"
                                        onClick={clrFunc}
                                    >
                                        <RiCloseFill /> Clear All
                                    </button>
                                    <button 
                                        type="submit" 
                                        className="sidebar-action-btn submit-btn"
                                    >
                                        Continue to Templates ›
                                    </button>
                                </div>
                            </div>

                            <div className="form-content">
                                <div className="form-header">
                                    <div className="form-title">
                                        {sections.find(s => s.id === activeSection)?.icon}
                                        <h2>{sections.find(s => s.id === activeSection)?.label}</h2>
                                    </div>
                                    <div className="form-steps">
                                        {sections.map((section, index) => (
                                            <div 
                                                key={section.id}
                                                className={`form-step ${activeSection === section.id ? 'active' : ''} ${index < sections.findIndex(s => s.id === activeSection) ? 'completed' : ''}`}
                                                onClick={() => setActiveSection(section.id)}
                                            >
                                                {index + 1}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="form-sections">
                                    {renderSection()}
                                </div>

                                <div className="form-footer">
                                    <div className="form-navigation">
                                        {sections.findIndex(s => s.id === activeSection) > 0 && (
                                            <button 
                                                type="button"
                                                className="nav-btn prev-btn"
                                                onClick={() => setActiveSection(sections[sections.findIndex(s => s.id === activeSection) - 1].id)}
                                            >
                                                ← Previous
                                            </button>
                                        )}
                                        
                                        <div className="form-status">
                                            <span className="current-section">
                                                {sections.findIndex(s => s.id === activeSection) + 1} of {sections.length}
                                            </span>
                                        </div>
                                        
                                        {sections.findIndex(s => s.id === activeSection) < sections.length - 1 ? (
                                            <button 
                                                type="button"
                                                className="nav-btn next-btn"
                                                onClick={() => setActiveSection(sections[sections.findIndex(s => s.id === activeSection) + 1].id)}
                                            >
                                                Next →
                                            </button>
                                        ) : (
                                            <button 
                                                type="submit"
                                                className="nav-btn submit-btn"
                                            >
                                                Review & Continue →
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </form>

                    <div className="form-tips">
                        <div className="tip-header">
                            <BsFillInfoCircleFill className="tip-icon" />
                            <h4>Pro Tips</h4>
                        </div>
                        <ul className="tip-list">
                            <li>✅ Use action verbs like "Developed", "Managed", "Implemented"</li>
                            <li>✅ Quantify achievements with numbers when possible</li>
                            <li>✅ Keep descriptions concise but impactful</li>
                            <li>✅ Use keywords from job descriptions you're targeting</li>
                            <li>✅ Proofread for spelling and grammar errors</li>
                        </ul>
                    </div>
                </div>
            )}
        </>
    );
}

export default Input;