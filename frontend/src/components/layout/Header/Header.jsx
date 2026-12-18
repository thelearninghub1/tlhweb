import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, PhoneCall, Menu, X, GraduationCap } from 'lucide-react';
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';

import logo from '../../../assets/logo.png';
import canada from '../../../assets/canada.png';
import federal from '../../../assets/federal.png';
import camb from '../../../assets/camb.png';
import { motion, AnimatePresence } from 'framer-motion';

const services = [
  { name: "Skills Development Courses", nameLink: "skills-development-courses" },
  { name: "Subjects Summary", nameLink: "subjects-summary" },
  { name: "Instructional Methods", nameLink: "instructional-methods" },
  { name: "Academic Support", nameLink: "academic-support" },
  { name: "Academic Calendar", nameLink: "academic-calendar" },
  { name: "Extra Curricular Activities", nameLink: "extra-curricular-activities" }
];

const admissions = [
  { name: "How to Register", nameLink: "registeration-guide" },
  { name: "Apply Now", nameLink: "apply-now" },
];

const contactUs = [
  { name: "Contact Us", nameLink: "contact-us" },
  { name: "Partner With Us", nameLink: "partner-with-us" },
];

const aboutUs = [
  { name: "Our History", nameLink: "our-history" },
  { name: "Our Team & Teachers", nameLink: "our-teachers" },
  { name: "Affiliation Accreditation", nameLink: "affiliation-accreditation" },
  { name: "Technology Partners", nameLink: "technology-partners" },
  { name: "Career", nameLink: "career" },
];

const locations = [
  { name: "UAE", nameLink: "uae" },
  { name: "KSA", nameLink: "ksa" },
  { name: "Oman", nameLink: "oman" },
  { name: "Turkey", nameLink: "turkey" },
  { name: "Qatar", nameLink: "qatar" },
  { name: "Bahrain", nameLink: "bahrain" },
  { name: "Pakistan", nameLink: "pakistan" },
  { name: "Malaysia", nameLink: "malaysia" },
];

const media = {
  facebook: "https://www.facebook.com/share/19yGzABBd5/",
  linkedin: "https://www.linkedin.com/company/thelearninghubpk/",
  instagram: "https://www.instagram.com/tlh_school?igsh=YzNwM3Nybjc3NGg0",
  youtube: "https://youtube.com/@thelearninghub_tlh.?si=HTuOvOPLsPBva8Yu"
};

const DesktopDropdown = ({ title, mainLink, items }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      style={{ position: 'relative', display: 'inline-block' }}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <Link
        to={mainLink}
        style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'white', textDecoration: 'none', fontWeight: 600, fontSize: '1.15rem', padding: '1rem 0' }}
      >
        {title} <ChevronDown size={18} style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
      </Link>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, visibility: 'hidden' }}
            animate={{ opacity: 1, y: 0, visibility: 'visible' }}
            exit={{ opacity: 0, y: 10, visibility: 'hidden' }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'absolute',
              top: '100%',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'rgba(30, 27, 75, 0.98)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '1rem',
              padding: '1rem',
              minWidth: '280px',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem',
              boxShadow: '0 20px 40px -10px rgba(0,0,0,0.6)',
              zIndex: 9999,
            }}
          >
            {items.map((item) => (
              <Link
                key={item.name}
                to={`/${item.nameLink}`}
                style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '1.1rem', padding: '0.7rem 1rem', borderRadius: '0.5rem', transition: 'all 0.2s' }}
                className="hover:bg-indigo-500/20 hover:text-white hover:pl-5"
              >
                {item.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MobileAccordion = ({ title, mainLink, items, isOpen, toggle, closeMenu }) => {
  return (
    <div style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link
          to={mainLink}
          onClick={closeMenu}
          style={{ color: 'white', textDecoration: 'none', fontWeight: 600, fontSize: '1.3rem', padding: '0.5rem 0', flex: 1 }}
        >
          {title}
        </Link>
        <button
          onClick={toggle}
          style={{ background: 'transparent', border: 'none', color: '#a5b4fc', cursor: 'pointer', padding: '0.5rem', display: 'flex', alignItems: 'center' }}
        >
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
            <ChevronDown size={22} />
          </motion.div>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingLeft: '1rem', paddingTop: '0.5rem' }}>
              {items.map((item) => (
                <Link
                  key={item.name}
                  to={`/${item.nameLink}`}
                  onClick={closeMenu}
                  style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '1.1rem', padding: '0.5rem 0' }}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Header = () => {
  const [clicked, setClicked] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const [openMenus, setOpenMenus] = useState({
    about: false,
    admission: false,
    academics: false,
    location: false,
    contact: false,
  });

  const topBarRef = useRef(null);
  const navBarRef = useRef(null);

  const handleClick = () => setClicked(!clicked);
  const closeMobileMenu = () => setClicked(false);

  const toggleMenu = (menuName) => {
    setOpenMenus(prev => ({
      ...prev,
      [menuName]: !prev[menuName]
    }));
  };

  // Dynamically measure header height and set CSS variable
  useEffect(() => {
    const updateHeight = () => {
      const topHeight = topBarRef.current ? topBarRef.current.offsetHeight : 0;
      const navHeight = navBarRef.current ? navBarRef.current.offsetHeight : 0;
      document.documentElement.style.setProperty('--header-total-height', `${topHeight + navHeight}px`);
    };

    updateHeight();
    window.addEventListener('resize', updateHeight);

    const observer = new ResizeObserver(updateHeight);
    if (topBarRef.current) observer.observe(topBarRef.current);
    if (navBarRef.current) observer.observe(navBarRef.current);

    return () => {
      window.removeEventListener('resize', updateHeight);
      observer.disconnect();
    };
  }, [screenWidth, clicked]);

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isMobile = screenWidth <= 1350;
  const isSmallMobile = screenWidth <= 640;

  return (
    <>
      {/* TOP ANNOUNCEMENT BAR */}
      <div
        ref={topBarRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 10000,
          background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: isSmallMobile ? '0.75rem 1rem' : '0.75rem 2rem',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
          textAlign: 'center'
        }}
      >
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: isSmallMobile ? '0.75rem' : '1.5rem',
          flexWrap: 'wrap',
          maxWidth: '1500px',
          width: '100%'
        }}>
          <span style={{
            fontSize: isSmallMobile ? '0.85rem' : (isMobile ? '1rem' : '1.25rem'),
            fontWeight: 600,
            letterSpacing: '0.3px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            lineHeight: 1.4,
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            <GraduationCap size={isSmallMobile ? 20 : 26} color="#fbbf24" style={{ flexShrink: 0 }} />
            <span>
              <strong style={{ color: '#fbbf24' }}>Hundreds of Ivy League Offers!</strong> See Our Record-Breaking Class of 2030 Results!
            </span>
          </span>
          <Link
            to="/apply-now"
            style={{
              color: '#1e1b4b',
              textDecoration: 'none',
              fontWeight: 700,
              padding: isSmallMobile ? '0.4rem 1rem' : '0.5rem 1.5rem',
              background: '#fbbf24',
              borderRadius: '30px',
              fontSize: isSmallMobile ? '0.85rem' : '1.1rem',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
              boxShadow: '0 4px 15px rgba(251, 191, 36, 0.4)',
              flexShrink: 0
            }}
          >
            Apply Now
          </Link>
        </div>
      </div>

      {/* MAIN NAVIGATION */}
      <nav
        ref={navBarRef}
        style={{
          position: 'fixed',
          top: isSmallMobile ? '80px' : '70px',
          left: 0,
          width: '100%',
          zIndex: 9999,
          overflow: 'visible',
          transition: 'all 0.3s ease',
          background: isScrolled ? 'rgba(15, 23, 42, 0.95)' : 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
          backdropFilter: isScrolled ? 'blur(16px)' : 'none',
          borderBottom: isScrolled ? '1px solid rgba(255,255,255,0.1)' : '1px solid transparent',
          boxShadow: isScrolled ? '0 10px 30px -10px rgba(0,0,0,0.5)' : 'none',
          padding: isScrolled ? '0.3rem 0' : '0'
        }}
      >
        <div style={{
          maxWidth: '1500px',
          margin: '0 auto',
          padding: isSmallMobile ? '0 1rem' : '0 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: isSmallMobile ? '72px' : '140px',
          // ADDED: On small mobile, add 60px top margin so logo & burger clear the wrapped announcement bar
          marginTop: isSmallMobile ? '60px' : '0',
          overflow: 'visible'
        }}>
          <Link to={`/`} style={{ display: 'flex', alignItems: 'center' }} onClick={closeMobileMenu}>
            <img
              src={logo}
              alt="logo"
              style={{
                height: isSmallMobile ? '56px' : '100px',
                width: 'auto',
                objectFit: 'contain',
                filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))'
              }}
            />
          </Link>

          {!isMobile && (
            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', overflow: 'visible', margin: '0 auto' }}>
              <DesktopDropdown title="About Us" mainLink="/about-us" items={aboutUs} />
              <DesktopDropdown title="Admission" mainLink="/apply-now" items={admissions} />
              <DesktopDropdown title="Academics" mainLink="/skills-development-courses" items={services} />
              <DesktopDropdown title="Locations" mainLink="/uae" items={locations} />
              <DesktopDropdown title="Contact Us" mainLink="/contact-us" items={contactUs} />
            </div>
          )}

          {!isMobile ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <img src={camb} alt="CAMB" style={{ height: '100px', width: 'auto', objectFit: 'contain' }} />
              <img src={federal} alt="Federal" style={{ height: '100px', width: 'auto', objectFit: 'contain' }} />
              <img src={canada} alt="Canada" style={{ height: '100px', width: 'auto', objectFit: 'contain' }} />
            </div>
          ) : (
            <button
              onClick={handleClick}
              style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            >
              {clicked ? <X size={isSmallMobile ? 28 : 36} /> : <Menu size={isSmallMobile ? 28 : 36} />}
            </button>
          )}
        </div>

        <AnimatePresence>
          {isMobile && clicked && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{
                background: 'rgba(15, 23, 42, 0.98)',
                backdropFilter: 'blur(10px)',
                position: 'absolute',
                top: isSmallMobile ? '132px' : '140px', // 72px nav + 60px margin on mobile
                left: 0,
                width: '100%',
                maxHeight: 'calc(100vh - 180px)',
                overflowY: 'auto',
                padding: '1.25rem',
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                borderBottom: '1px solid rgba(255,255,255,0.1)'
              }}
            >
              <MobileAccordion title="About Us" mainLink="/about-us" items={aboutUs} isOpen={openMenus.about} toggle={() => toggleMenu('about')} closeMenu={closeMobileMenu} />
              <MobileAccordion title="Admission" mainLink="/apply-now" items={admissions} isOpen={openMenus.admission} toggle={() => toggleMenu('admission')} closeMenu={closeMobileMenu} />
              <MobileAccordion title="Academics" mainLink="/skills-development-courses" items={services} isOpen={openMenus.academics} toggle={() => toggleMenu('academics')} closeMenu={closeMobileMenu} />
              <MobileAccordion title="Locations" mainLink="/uae" items={locations} isOpen={openMenus.location} toggle={() => toggleMenu('location')} closeMenu={closeMobileMenu} />
              <MobileAccordion title="Contact Us" mainLink="/contact-us" items={contactUs} isOpen={openMenus.contact} toggle={() => toggleMenu('contact')} closeMenu={closeMobileMenu} />

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
                <img src={canada} alt="Canada" style={{ height: isSmallMobile ? '42px' : '60px', objectFit: 'contain' }} />
                <img src={federal} alt="Federal" style={{ height: isSmallMobile ? '42px' : '60px', objectFit: 'contain' }} />
                <img src={camb} alt="CAMB" style={{ height: isSmallMobile ? '42px' : '60px', objectFit: 'contain' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: '#4f46e5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                    <PhoneCall size={20} />
                  </div>
                  <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: 'white' }}>+971 55 292 0583</p>
                </div>
                <div style={{ display: 'flex', gap: '1.5rem', color: '#94a3b8' }}>
                  <a href={media.facebook} style={{ color: 'inherit' }}><FaFacebook size={26} /></a>
                  <a href={media.linkedin} style={{ color: 'inherit' }}><FaLinkedin size={26} /></a>
                  <a href={media.instagram} style={{ color: 'inherit' }}><FaInstagram size={26} /></a>
                  <a href={media.youtube} style={{ color: 'inherit' }}><FaYoutube size={26} /></a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Header;