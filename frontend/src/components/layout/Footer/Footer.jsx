import React, { Fragment } from 'react';
import logo from '../../../assets/logo.png';
import { Link } from 'react-router-dom';
import { RiFacebookCircleLine } from 'react-icons/ri';
import { FaInstagram } from 'react-icons/fa';
import { TbBrandLinkedin } from 'react-icons/tb';
import { CiYoutube } from "react-icons/ci";
import { MdOutlinePhoneInTalk } from "react-icons/md";
import { HiOutlineMail } from "react-icons/hi";
import { HiOutlineBadgeCheck } from "react-icons/hi";
import { motion } from 'framer-motion';

const services = [
    { _id: 1, name: "Skills Development", nameLink: "skills-development-courses" },
    { _id: 2, name: "Instructional Methods", nameLink: "instructional-methods" },
    { _id: 3, name: "Academic Support", nameLink: "academic-support" },
    { _id: 4, name: "Teachers Assessment", nameLink: "https://assessment.thelearninghubedu.com/" },
    { _id: 5, name: "STEM LMS", nameLink: "https://lms.thelearninghubedu.com/" },
];

const media = {
    facebook: "https://www.facebook.com/share/19yGzABBd5/",
    linkedin: "https://www.linkedin.com/company/thelearninghubpk/",
    instagram: "https://www.instagram.com/tlh_school?igsh=YzNwM3Nybjc3NGg0",
    youtube: "https://youtube.com/@thelearninghub_tlh.?si=HTuOvOPLsPBva8Yu"
};

/* Small reusable section heading with accent underline */
const SectionHeading = ({ children }) => (
    <div style={{ marginBottom: '1.9rem' }}>
        <h3 style={{
            fontSize: '1.7rem',
            fontWeight: 700,
            color: 'white',
            margin: 0,
            letterSpacing: '0.3px'
        }}>
            {children}
        </h3>
        <div style={{
            width: '56px',
            height: '4px',
            marginTop: '0.8rem',
            borderRadius: '2px',
            background: 'linear-gradient(90deg, #6366f1, #db2777)'
        }} />
    </div>
);

const Footer = () => {
    return (
        <Fragment>
            <footer style={{
                background: 'linear-gradient(180deg, #0f172a 0%, #1a1844 60%, #1e1b4b 100%)',
                color: 'white',
                paddingTop: '5.5rem',
                borderTop: '1px solid rgba(255,255,255,0.05)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Subtle Glow effect at top */}
                <div style={{
                    position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                    width: '60%', height: '1px',
                    background: 'linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.6), transparent)'
                }} />

                <div style={{
                    maxWidth: '1320px',
                    margin: '0 auto',
                    padding: '0 2rem 4.5rem 2rem',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    justifyContent: 'center',
                    alignItems: 'start',
                    gap: '3rem 4rem',
                }}>

                    {/* 1. Brand Section */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.9rem' }}>
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            padding: '0.85rem 1.1rem',
                            borderRadius: '18px',
                            background: 'rgba(99, 102, 241, 0.08)',
                            border: '1px solid rgba(99, 102, 241, 0.2)',
                            width: 'fit-content'
                        }}>
                            <img
                                src={logo}
                                alt="logo"
                                style={{ height: '125px', width: 'auto', objectFit: 'contain', display: 'block' }}
                            />
                        </div>
                        <p style={{
                            color: '#94a3b8',
                            lineHeight: 1.7,
                            fontSize: '1.25rem',
                            fontWeight: 400,
                            margin: 0
                        }}>
                            Shaping minds through innovative online schooling, personalized tutoring, and immersive, tech-enabled learning experiences — accessible everywhere!
                        </p>
                    </div>

                    {/* 2. Academics Links */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <SectionHeading>Academics</SectionHeading>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {services.map((ser) =>
                                ser._id === 4 || ser._id === 5 ? (
                                    <motion.a
                                        key={ser._id}
                                        href={ser.nameLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ x: 4, color: 'white' }}
                                        style={{
                                            color: '#94a3b8',
                                            textDecoration: 'none',
                                            fontSize: '1.25rem',
                                            fontWeight: 500,
                                            lineHeight: 1.4
                                        }}
                                    >
                                        {ser.name}
                                    </motion.a>
                                ) : (
                                    <motion.div key={ser._id} whileHover={{ x: 4 }} style={{ display: 'inline-block' }}>
                                        <Link
                                            to={`/${ser.nameLink}/`}
                                            style={{
                                                color: '#94a3b8',
                                                textDecoration: 'none',
                                                fontSize: '1.25rem',
                                                fontWeight: 500,
                                                lineHeight: 1.4,
                                                transition: 'color 0.2s'
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
                                            onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}
                                        >
                                            {ser.name}
                                        </Link>
                                    </motion.div>
                                )
                            )}
                        </div>
                    </div>

                    {/* 3. Useful Links */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <SectionHeading>Useful Links</SectionHeading>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {['About Us', 'Admissions', 'Locations', 'Contact Us', 'Join Us'].map((link, i) => {
                                const paths = ['/about-us', '/apply-now', '/uae', '/contact-us', '/partner-with-us'];
                                return (
                                    <motion.div key={i} whileHover={{ x: 4 }} style={{ display: 'inline-block' }}>
                                        <Link
                                            to={paths[i]}
                                            style={{
                                                color: '#94a3b8',
                                                textDecoration: 'none',
                                                fontSize: '1.25rem',
                                                fontWeight: 500,
                                                lineHeight: 1.4,
                                                transition: 'color 0.2s'
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
                                            onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}
                                        >
                                            {link}
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>

                    {/* 4. Get In Touch (Contact + Verification) */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <SectionHeading>Get In Touch</SectionHeading>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '1.75rem' }}>
                            {/* Phone */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{
                                    flexShrink: 0,
                                    width: '48px', height: '48px', borderRadius: '50%',
                                    background: 'rgba(99, 102, 241, 0.15)',
                                    border: '1px solid rgba(99, 102, 241, 0.35)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: '#a5b4fc', fontSize: '1.3rem'
                                }}>
                                    <MdOutlinePhoneInTalk />
                                </div>
                                <div>
                                    <p style={{ margin: 0, fontSize: '0.9rem', color: '#64748b', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                                        Phone
                                    </p>
                                    <p style={{ margin: 0, fontSize: '1.3rem', color: 'white', fontWeight: 600 }}>
                                        +971 55 292 0583
                                    </p>
                                </div>
                            </div>

                            {/* Email - FIXED CUT OFF ISSUE */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{
                                    flexShrink: 0,
                                    width: '48px', height: '48px', borderRadius: '50%',
                                    background: 'rgba(99, 102, 241, 0.15)',
                                    border: '1px solid rgba(99, 102, 241, 0.35)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: '#a5b4fc', fontSize: '1.3rem'
                                }}>
                                    <HiOutlineMail />
                                </div>
                                <div style={{ minWidth: 0 }}> {/* minWidth prevents flexbox overflow */}
                                    <p style={{ margin: 0, fontSize: '0.9rem', color: '#64748b', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                                        Email
                                    </p>
                                    <p style={{ 
                                        margin: 0, 
                                        fontSize: '1.05rem', // Adjusted slightly so it fits beautifully
                                        color: 'white', 
                                        fontWeight: 600, 
                                        wordBreak: 'break-all' // Ensures it wraps gracefully if the screen gets too small
                                    }}>
                                        support@thelearninghubedu.com
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Verification card */}
                        <div style={{
                            borderRadius: '16px',
                            padding: '1.15rem 1.25rem',
                            background: 'rgba(99, 102, 241, 0.08)',
                            border: '1px solid rgba(99, 102, 241, 0.25)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.8rem'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                                <HiOutlineBadgeCheck style={{ color: '#a5b4fc', fontSize: '1.5rem', flexShrink: 0 }} />
                                <div>
                                    <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                                        School Verification Number
                                    </p>
                                    <p style={{ margin: 0, fontSize: '1.35rem', color: 'white', fontWeight: 700 }}>
                                        3124
                                    </p>
                                </div>
                            </div>
                            <motion.a
                                href="https://portal.fbise.edu.pk/fbise-conduct/ref-inst"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.4rem',
                                    padding: '0.8rem 1.1rem',
                                    borderRadius: '11px',
                                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                                    color: 'white',
                                    textDecoration: 'none',
                                    fontSize: '1.05rem',
                                    fontWeight: 600,
                                    boxShadow: '0 6px 20px -6px rgba(99, 102, 241, 0.7)'
                                }}
                            >
                                Verify our school ↗
                            </motion.a>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                    background: 'rgba(0,0,0,0.25)',
                    padding: '1.9rem 2rem'
                }}>
                    <div style={{
                        maxWidth: '1320px',
                        margin: '0 auto',
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '1.5rem'
                    }}>
                        <p style={{ color: '#64748b', fontSize: '1.05rem', fontWeight: 500, margin: 0 }}>
                            &copy; {new Date().getFullYear()} The Learning Hub. All rights reserved.
                        </p>

                        <div style={{ display: 'flex', gap: '0.9rem' }}>
                            {[
                                { icon: <RiFacebookCircleLine />, link: media.facebook },
                                { icon: <TbBrandLinkedin />, link: media.linkedin },
                                { icon: <FaInstagram />, link: media.instagram },
                                { icon: <CiYoutube />, link: media.youtube },
                            ].map((social, i) => (
                                <motion.a
                                    key={i}
                                    href={social.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ y: -4, scale: 1.08 }}
                                    style={{
                                        width: '50px',
                                        height: '50px',
                                        borderRadius: '50%',
                                        background: 'rgba(255,255,255,0.06)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#94a3b8',
                                        fontSize: '1.5rem',
                                        textDecoration: 'none',
                                        transition: 'background 0.2s, color 0.2s, border-color 0.2s'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = 'rgba(99, 102, 241, 0.25)';
                                        e.currentTarget.style.color = 'white';
                                        e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.5)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                                        e.currentTarget.style.color = '#94a3b8';
                                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                                    }}
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </div>
            </footer>
        </Fragment>
    );
};

export default Footer;