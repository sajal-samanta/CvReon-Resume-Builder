import React, { useEffect, useState } from 'react'
import "./Ats.css"
import BounceLoader from "react-spinners/BounceLoader"
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'

function Ats() {
    const navigate = useNavigate()
    const userdata = useSelector(state => state.user.userdata)
    const themeclr = useSelector(state => state.theme?.theme?.color) || "#4361ee"
    const [loading, setLoading] = useState(true);
    const [loadhint, setloadhint] = useState("")

    const loadFunc = () => {
        const hints = ["Creating ATS-optimized resume...", "Formatting for Applicant Tracking Systems..."]
        setLoading(true)
        hints.map((item, index) => {
            return (
                setTimeout(() => {
                    setloadhint(item)
                }, 3000 * index)
            )
        })
        setTimeout(() => {
            setLoading(false)
        }, 6000)
    }

    useEffect(() => {
        if (!userdata.personal) { navigate("/") }
        window.scrollTo({
            top: 0, left: 0, behavior: "smooth"
        })
        loadFunc()
        // eslint-disable-next-line 
    }, [])

    const print = () => {
        window.print()
    }

    return (
        <>
            {loading ?
                <>
                    <BounceLoader className='loader' color="#4361ee" size={150} />
                    <div className='loader-hint mt-2 font-bold'>{loadhint}</div>
                </> :
                <>
                   <div className='noprint' style={{
                        position: 'fixed',
                        top: '20px',
                        right: '20px',
                        zIndex: '1000',
                        background: 'rgba(0, 0, 0, 0.9)',
                        padding: '15px',
                        borderRadius: '10px',
                        backdropFilter: 'blur(10px)',
                        border: `2px solid ${themeclr}`,
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
                    }}>
                        <Link to={"/resumebuild"}>
                            <button style={{
                                padding: '10px 20px',
                                background: '#4361ee',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                margin: '5px',
                                cursor: 'pointer',
                                fontWeight: 'bold'
                            }}>Edit Data</button>
                        </Link>
                        <Link to={"/selecttheme"}>
                            <button style={{
                                padding: '10px 20px',
                                background: '#7209b7',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                margin: '5px',
                                cursor: 'pointer',
                                fontWeight: 'bold'
                            }}>Change theme</button>
                        </Link>
                        <button style={{
                            padding: '10px 20px',
                            background: '#f72585',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            margin: '5px',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }} onClick={print}>Download</button>
                    </div>
                    
                    <div className='ats-container'>
                        {/* Header Section */}
                        <div className='ats-header'>
                            <div className='ats-name' style={{ color: themeclr }}>
                                {userdata.personal.name.toUpperCase()} {userdata.personal.lastname.toUpperCase()}
                            </div>
                            <div className='ats-title'>{userdata.personal.title}</div>
                            <div className='ats-contact'>
                                <span>{userdata.personal.city}, {userdata.personal.country}</span>
                                <span> | {userdata.personal.email}</span>
                                <span> | {userdata.personal.mob}</span>
                                <span> | {userdata.link.linkedin}</span>
                            </div>
                        </div>

                        {/* Professional Summary - Exactly like your example */}
                        <div className='ats-section'>
                            <div className='section-title' style={{ borderBottomColor: themeclr }}>PROFESSIONAL SUMMARY</div>
                            <div className='section-content'>
                                <p>{userdata.personal.quote}</p>
                            </div>
                        </div>

                        {/* Work Experience - Exactly like your example */}
                        {userdata.experience[0]?.company && (
                            <div className='ats-section'>
                                <div className='section-title' style={{ borderBottomColor: themeclr }}>WORK EXPERIENCE</div>
                                <div className='experience-list'>
                                    {userdata.experience.map((item, index) => (
                                        <div key={index} className='experience-item'>
                                            <div className='exp-header'>
                                                <div className='exp-position'>{item.worktitle}</div>
                                                <div className='exp-company'>{item.company}</div>
                                            </div>
                                            <div className='exp-duration' style={{ color: themeclr }}>
                                                {item.yearfrom} – {item.present ? 'Present' : item.yearto}
                                            </div>
                                            <ul className='exp-description'>
                                                <li>{item.description}</li>
                                                {item.tags && <li>Technologies: {item.tags}</li>}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Education - Exactly like your example */}
                        {userdata.education[0]?.degree && (
                            <div className='ats-section'>
                                <div className='section-title' style={{ borderBottomColor: themeclr }}>EDUCATION</div>
                                <div className='education-list'>
                                    {userdata.education.map((item, index) => (
                                        <div key={index} className='education-item'>
                                            <div className='edu-header'>
                                                <div className='edu-degree'>{item.degree}</div>
                                                <div className='edu-university'>{item.university}</div>
                                            </div>
                                            <div className='edu-details'>
                                                <span>Graduated: {item.yearto}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Skills - Exactly like your example */}
                        <div className='ats-section'>
                            <div className='section-title' style={{ borderBottomColor: themeclr }}>SKILLS</div>
                            <div className='skills-list'>
                                <ul>
                                    {userdata.personal.technicalskill.map((skill, index) => (
                                        <li key={index}>{skill.skill}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Certifications - Exactly like your example */}
                        {userdata.course[0]?.name && (
                            <div className='ats-section'>
                                <div className='section-title' style={{ borderBottomColor: themeclr }}>CERTIFICATIONS</div>
                                <div className='certifications-list'>
                                    <ul>
                                        {userdata.course.map((cert, index) => (
                                            <li key={index}>{cert.name}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        )}

                        {/* Projects - Added as bonus section */}
                        {userdata.project[0]?.name && (
                            <div className='ats-section'>
                                <div className='section-title' style={{ borderBottomColor: themeclr }}>PROJECTS</div>
                                <div className='projects-list'>
                                    {userdata.project.map((project, index) => (
                                        <div key={index} className='project-item'>
                                            <div className='project-name'>{project.name}</div>
                                            <div className='project-tech' style={{ color: themeclr }}>{project.tech}</div>
                                            {project.des && <div className='project-description'>{project.des}</div>}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Interests - Added as bonus section */}
                        {userdata.personal.interest.length > 0 && (
                            <div className='ats-section'>
                                <div className='section-title' style={{ borderBottomColor: themeclr }}>INTERESTS</div>
                                <div className='interests-list'>
                                    <ul>
                                        {userdata.personal.interest.map((interest, index) => (
                                            <li key={index}>{interest.hobbie}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        )}
                    </div>
                </>}
        </>
    )
}

export default Ats