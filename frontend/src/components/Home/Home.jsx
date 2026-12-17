import React, { useState, useEffect, Fragment, useRef } from "react";
import ClientCard from '../About/ClientCard';
import PartnerCard from '../Admission/PartnerCard';
import { useDispatch, useSelector } from 'react-redux';
import { allStudentAction, clearErrors } from "../../actions/studentAction";
import { allFeedbackAction } from "../../actions/feedbackActions";
import { allCardAction } from "../../actions/cardActions";
import { toast } from 'react-toastify';
import { allPartnerAction } from "../../actions/techActions";
import Loader from "../layout/Loader/Loader";
import Metadata from "../layout/Metadata/Metadata";
import { Link, useNavigate } from "react-router-dom";
import { allTeacherAction } from "../../actions/teacherActions";
import TeacherCard from "../About/Teachers/TeacherCard";
import { allFeatureAction } from '../../actions/affilationAction';
import { HomeSEO } from "../seo";
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaArrowRight,
  FaGraduationCap,
  FaGlobe,
  FaLaptop,
  FaChartLine,
  FaHandsHelping
} from 'react-icons/fa';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import logo from '../../assets/logo.png';

const useIsMobile = (breakpoint = 768) => {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= breakpoint : false
  );
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= breakpoint);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [breakpoint]);
  return isMobile;
};

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isMobile = useIsMobile(768);

  const { loading, error, feedbacks: allStudentFeedbacks } = useSelector((state) => state.allStudent);
  const { error: FeedError, feedbacks: allFeedbacks } = useSelector((state) => state.allFeedbacks);
  const { error: cardError, cards } = useSelector((state) => state.allCards);
  const { error: partnerError, partners } = useSelector((state) => state.allPartners);
  const { error: teamError, teachers } = useSelector((state) => state.allTeachers);
  const { error: featureError, afiliations } = useSelector((state) => state.allAffiliation);

  const teacherScrollRef = useRef();
  const partnerScrollRef = useRef();
  const insightScrollRef = useRef();
  const scrollingCardsRef = useRef();

  const [isTeacherHovering, setIsTeacherHovering] = useState(false);
  const [isPartnerHovering, setIsPartnerHovering] = useState(false);
  const [isInsightHovering, setIsInsightHovering] = useState(false);
  const [isScrollingHovering, setIsScrollingHovering] = useState(false);
  const [feedbackIndex, setFeedbackIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFeedbackIndex((prevIndex) =>
        allFeedbacks && allFeedbacks.length > 0 ? (prevIndex + 1) % allFeedbacks.length : 0
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [allFeedbacks]);

  const useAutoScroll = (ref, isHovering) => {
    useEffect(() => {
      const container = ref.current;
      let intervalId;
      const startScroll = () => {
        intervalId = setInterval(() => {
          if (!isHovering && container) {
            container.scrollBy({ left: 2, behavior: 'smooth' });
            const atEnd = container.scrollLeft + container.offsetWidth >= container.scrollWidth - 2;
            if (atEnd) {
              clearInterval(intervalId);
              setTimeout(() => {
                container.scrollTo({ left: 0, behavior: 'smooth' });
                setTimeout(startScroll, 1000);
              }, 2000);
            }
          }
        }, 20);
      };
      startScroll();
      return () => clearInterval(intervalId);
    }, [isHovering, ref]);
  };

  useAutoScroll(teacherScrollRef, isTeacherHovering);
  useAutoScroll(partnerScrollRef, isPartnerHovering);
  useAutoScroll(insightScrollRef, isInsightHovering);
  useAutoScroll(scrollingCardsRef, isScrollingHovering);

  const scrollLeft = (ref) => ref.current?.scrollBy({ left: -400, behavior: 'smooth' });
  const scrollRight = (ref) => ref.current?.scrollBy({ left: 400, behavior: 'smooth' });

  const featured = [
    { id: 1, title: "No Physical Barriers", description: "Learn from anywhere with fully online classes — quality education delivered right to your home.", icon: <FaGlobe /> },
    { id: 2, title: "Modern STEAM Curriculum", description: "Cutting-edge syllabus integrating Science, Technology, Engineering, Arts, and Mathematics to equip students for the future.", icon: <FaLaptop /> },
    { id: 3, title: "Continuous Assessment", description: "Structured evaluations to monitor student growth, ensuring steady academic improvement at every stage.", icon: <FaChartLine /> },
    { id: 4, title: "Parent-Teacher Collaboration", description: "Parents stay informed through regular updates, progress tracking, and direct communication with instructors.", icon: <FaHandsHelping /> }
  ];

  useEffect(() => {
    if (error) { toast.error(error); dispatch(clearErrors()); }
    if (FeedError) { toast.error(FeedError); dispatch(clearErrors()); }
    if (teamError) { toast.error(teamError); dispatch(clearErrors()); }
    if (cardError) { toast.error(cardError); dispatch(clearErrors()); }
    if (partnerError) { toast.error(partnerError); dispatch(clearErrors()); }
    if (featureError) { toast.error(featureError); dispatch(clearErrors()); }

    dispatch(allCardAction());
    dispatch(allTeacherAction());
    dispatch(allPartnerAction());
    dispatch(allStudentAction());
    dispatch(allFeedbackAction());
    dispatch(allFeatureAction());
  }, [error, dispatch, FeedError, cardError, teamError, partnerError, featureError]);

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <Fragment>
          <Metadata title={`The Learning Hub`} />
          <HomeSEO />

          <div style={{ minHeight: '100vh', background: '#f8fafc', position: 'relative', overflow: 'hidden', overflowX: 'hidden' }}>

            {/* ================= HERO SECTION ================= */}
            <div style={{
              position: 'relative',
              background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
              padding: isMobile ? '2.5rem 1rem 4rem 1rem' : '6rem 1rem 8rem 1rem',
              marginTop: isMobile ? '110px' : '50px',
              minHeight: isMobile ? 'auto' : '70vh',
              display: 'flex',
              alignItems: 'center',
              overflow: 'hidden'
            }}>

              {/* Animated Background Orbs */}
              <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'absolute', top: '-10%', left: '-10%', width: isMobile ? '300px' : '600px', height: isMobile ? '300px' : '600px', background: 'rgba(99, 102, 241, 0.2)', borderRadius: '50%', filter: 'blur(120px)', pointerEvents: 'none' }} />
              <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }} style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: isMobile ? '350px' : '700px', height: isMobile ? '350px' : '700px', background: 'rgba(236, 72, 153, 0.2)', borderRadius: '50%', filter: 'blur(120px)', pointerEvents: 'none' }} />

              <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.8 }} />

              {/* Floating Icons & Logo */}
              <motion.div animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'absolute', top: '20%', left: '10%', opacity: 0.1 }} className="text-white hidden md:block"><FaGraduationCap size={120} /></motion.div>
              <motion.div animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'absolute', bottom: '20%', right: '10%', opacity: 0.1 }} className="text-white hidden md:block"><FaGlobe size={120} /></motion.div>

              {/* Big Logo Background */}
              <motion.div
                animate={{ y: [0, -30, 0], rotate: [0, 3, 0], scale: [1, 1.05, 1] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.06, pointerEvents: 'none', zIndex: 0 }}
              >
                <img src={logo} alt="TLH Logo" style={{ width: isMobile ? '250px' : '500px', height: isMobile ? '250px' : '500px', objectFit: 'contain' }} />
              </motion.div>

              {/* Small Floating Logos */}
              <motion.div animate={{ y: [0, -15, 0], rotate: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'absolute', top: '15%', right: '20%', opacity: 0.08, pointerEvents: 'none' }} className="hidden md:block">
                <img src={logo} alt="TLH Logo" style={{ width: '120px', height: '120px', objectFit: 'contain' }} />
              </motion.div>
              <motion.div animate={{ y: [0, 18, 0], rotate: [0, -6, 0] }} transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1 }} style={{ position: 'absolute', bottom: '25%', left: '18%', opacity: 0.08, pointerEvents: 'none' }} className="hidden md:block">
                <img src={logo} alt="TLH Logo" style={{ width: '90px', height: '90px', objectFit: 'contain' }} />
              </motion.div>
              <motion.div animate={{ y: [0, -12, 0], rotate: [0, 4, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 2 }} style={{ position: 'absolute', top: '60%', right: '8%', opacity: 0.07, pointerEvents: 'none' }} className="hidden md:block">
                <img src={logo} alt="TLH Logo" style={{ width: '70px', height: '70px', objectFit: 'contain' }} />
              </motion.div>

              {/* Hero Content */}
              <div style={{ position: 'relative', maxWidth: '900px', margin: '0 auto', textAlign: 'center', zIndex: 10, width: '100%' }}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ display: 'inline-block', padding: isMobile ? '0.35rem 1rem' : '0.5rem 1.5rem', borderRadius: '50px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#e0e7ff', fontSize: isMobile ? '0.7rem' : '0.9rem', fontWeight: 600, letterSpacing: isMobile ? '1px' : '2px', marginBottom: isMobile ? '1rem' : '2rem', backdropFilter: 'blur(10px)' }}>
                  ENROLLMENT OPEN FOR 2026-27
                </motion.div>

                <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} style={{ fontSize: 'clamp(1.8rem, 7vw, 4.5rem)', fontWeight: 900, color: 'white', lineHeight: 1.15, marginBottom: isMobile ? '1rem' : '1.5rem' }}>
                  Welcome to <br />
                  <span style={{ background: 'linear-gradient(to right, #818cf8, #c084fc, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>The Learning Hub International Online School</span>
                </motion.h1>

                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} style={{ fontSize: isMobile ? '0.95rem' : '1.15rem', color: '#cbd5e1', maxWidth: '750px', margin: isMobile ? '0 auto 1.5rem auto' : '0 auto 3rem auto', lineHeight: 1.7, padding: '0 0.25rem' }}>
                  The Learning Hub (TLH) is an accredited online private school for ages 3-18, ranked among the Top #100 Private Schools globally. Students from 10+ countries learn together, each on a timetable built around their goals.
                </motion.p>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} style={{ display: 'flex', justifyContent: 'center', gap: isMobile ? '0.6rem' : '1rem', flexWrap: 'wrap' }}>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => navigate('/apply-now')} style={{ padding: isMobile ? '0.8rem 1.5rem' : '1rem 2.5rem', borderRadius: '50px', background: 'linear-gradient(to right, #4f46e5, #db2777)', color: 'white', fontWeight: 'bold', fontSize: isMobile ? '0.95rem' : '1.1rem', border: 'none', cursor: 'pointer', boxShadow: '0 10px 30px -5px rgba(79, 70, 229, 0.6)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    Apply Now <FaArrowRight />
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => document.getElementById('programs-section').scrollIntoView({ behavior: 'smooth' })} style={{ padding: isMobile ? '0.8rem 1.5rem' : '1rem 2.5rem', borderRadius: '50px', background: 'rgba(255,255,255,0.1)', color: 'white', fontWeight: 'bold', fontSize: isMobile ? '0.95rem' : '1.1rem', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', backdropFilter: 'blur(10px)' }}>
                    Explore Programs
                  </motion.button>
                </motion.div>
              </div>

              {/* SVG Wave */}
              <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0, lineHeight: 0, zIndex: 10 }}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" style={{ display: 'block', width: '100%', height: 'auto' }}>
                  <path fill="#f8fafc" fillOpacity="1" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
                </svg>
              </div>
            </div>

            {/* ================= MAIN CONTENT ================= */}
            <div style={{ position: 'relative', maxWidth: '1400px', margin: isMobile ? '0 auto' : '-4rem auto 0 auto', padding: isMobile ? '0 1rem 3rem 1rem' : '0 1.5rem 5rem 1.5rem', zIndex: 20 }}>

              {/* PROGRAMS SECTION */}
              <div id="programs-section" style={{ marginBottom: isMobile ? '3.5rem' : '6rem', paddingTop: isMobile ? '2rem' : 0 }}>
                <div style={{ textAlign: 'center', marginBottom: isMobile ? '2rem' : '3.5rem' }}>
                  <h2 style={{ fontSize: isMobile ? '1.9rem' : '2.8rem', fontWeight: 900, color: '#0f172a', marginBottom: '1rem', letterSpacing: '-0.5px' }}>Explore Our Programs</h2>
                  <p style={{ fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: 600, color: '#475569', margin: 0 }}>Tailored educational paths for every learner</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: isMobile ? '1.5rem' : '3rem' }}>
                  {afiliations && afiliations.map((feature, i) => (
                    <motion.div
                      key={feature._id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      whileHover={{ y: -10, boxShadow: '0 30px 60px -15px rgba(79, 70, 229, 0.25)' }}
                      style={{
                        background: 'white',
                        borderRadius: isMobile ? '1.25rem' : '1.75rem',
                        overflow: 'hidden',
                        boxShadow: '0 15px 40px -10px rgba(0,0,0,0.08)',
                        border: '1px solid #e2e8f0',
                        display: 'flex',
                        flexDirection: 'column',
                        minWidth: 0
                      }}
                    >
                      <div style={{ height: isMobile ? '200px' : '280px', overflow: 'hidden', position: 'relative' }}>
                        <img
                          src={feature.avatar.url}
                          alt={feature.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                          className="hover:scale-110"
                        />
                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,23,42,0.6) 0%, transparent 50%)' }} />
                      </div>
                      <div style={{ padding: isMobile ? '1.5rem' : '2.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ fontSize: isMobile ? '1.3rem' : '1.6rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>{feature.title}</h3>
                        <p style={{ fontSize: isMobile ? '0.98rem' : '1.05rem', color: '#475569', lineHeight: 1.75, marginBottom: '1.75rem', flex: 1, display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{feature.description}</p>
                        <Link to="/apply-now" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', color: '#4f46e5', fontWeight: 700, textDecoration: 'none', fontSize: isMobile ? '0.98rem' : '1.1rem', padding: '0.6rem 1.2rem', borderRadius: '50px', background: '#eef2ff', alignSelf: 'flex-start', transition: 'all 0.3s' }}>
                          Enquire Now <FaArrowRight size={14} />
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* WHY CHOOSE US */}
              <section style={{ marginBottom: isMobile ? '3.5rem' : '6rem' }}>
                <div style={{ textAlign: 'center', marginBottom: isMobile ? '2rem' : '3.5rem' }}>
                  <h2 style={{ fontSize: isMobile ? '1.9rem' : '2.8rem', fontWeight: 900, marginBottom: '1rem', marginTop: 0, background: 'linear-gradient(to right, rgba(79, 70, 229, 1) 0%, rgba(147, 51, 234, 1) 55%, rgba(219, 39, 119, 1) 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: 'rgba(79, 70, 229, 1)', letterSpacing: '-0.5px' }}>
                    Why The Learning Hub?
                  </h2>
                  <p style={{ color: '#475569', fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: 600, margin: 0 }}>Discover what makes us different.</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: isMobile ? '1.25rem' : '2.5rem' }}>
                  {featured.map((feature, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -10, boxShadow: '0 30px 60px -15px rgba(79, 70, 229, 0.2)' }} style={{ background: 'white', padding: isMobile ? '1.75rem 1.25rem' : '2.75rem 2.25rem', borderRadius: isMobile ? '1.25rem' : '1.75rem', boxShadow: '0 15px 40px -10px rgba(0,0,0,0.08)', border: '1px solid #e2e8f0', position: 'relative', overflow: 'hidden', minWidth: 0 }}>
                      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '5px', background: 'linear-gradient(to right, #4f46e5, #db2777)' }} />
                      <div style={{ width: isMobile ? '60px' : '70px', height: isMobile ? '60px' : '70px', borderRadius: '1.25rem', background: 'linear-gradient(135deg, #eef2ff 0%, #fce7f3 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: isMobile ? '1.5rem' : '2rem', color: '#4f46e5', marginBottom: '1.5rem' }}>{feature.icon}</div>
                      <h3 style={{ fontSize: isMobile ? '1.25rem' : '1.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>{feature.title}</h3>
                      <p style={{ color: '#475569', lineHeight: 1.8, fontSize: isMobile ? '0.98rem' : '1.08rem', fontWeight: 500, margin: 0 }}>{feature.description}</p>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* ================= TESTIMONIALS ================= */}
              <div style={{ marginBottom: isMobile ? '3.5rem' : '7rem' }}>
                <div style={{ textAlign: 'center', marginBottom: isMobile ? '2rem' : '3.5rem' }}>
                  <h2 style={{ fontSize: isMobile ? '1.9rem' : '2.8rem', fontWeight: 900, color: '#0f172a', marginBottom: '1rem' }}>What Parents Say</h2>
                  <p style={{ fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: 600, color: '#475569', margin: 0 }}>Hear from our global community</p>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  style={{
                    position: 'relative',
                    background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
                    padding: isMobile ? '2.5rem 1.25rem' : '5rem 4rem',
                    borderRadius: isMobile ? '1.5rem' : '2.5rem',
                    boxShadow: '0 40px 80px -20px rgba(0,0,0,0.4)',
                    overflow: 'hidden',
                    minHeight: isMobile ? '300px' : '380px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}
                >
                  <div style={{ position: 'absolute', top: '20px', left: '40px', fontSize: isMobile ? '120px' : '220px', color: 'rgba(255,255,255,0.03)', fontFamily: 'serif', lineHeight: 1 }}>"</div>
                  <div style={{ position: 'absolute', bottom: '-100px', right: '-50px', width: '400px', height: '400px', background: 'rgba(99, 102, 241, 0.15)', borderRadius: '50%', filter: 'blur(100px)' }} />

                  <AnimatePresence mode="wait">
                    {allFeedbacks && allFeedbacks.length > 0 && (
                      <motion.div
                        key={feedbackIndex}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.5 }}
                        style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '1000px', textAlign: 'center' }}
                      >
                        <p style={{ fontSize: isMobile ? '1.05rem' : '1.8rem', fontStyle: 'italic', color: '#f8fafc', lineHeight: 1.8, marginBottom: isMobile ? '1.5rem' : '3rem', fontWeight: 500 }}>
                          "{allFeedbacks[feedbackIndex].description}"
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: isMobile ? '0.9rem' : '1.5rem' }}>
                          <div style={{ width: isMobile ? '56px' : '80px', height: isMobile ? '56px' : '80px', borderRadius: '50%', background: 'linear-gradient(to bottom right, #818cf8, #db2777)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'white', fontSize: isMobile ? '1.4rem' : '2rem', boxShadow: '0 10px 30px -5px rgba(219, 39, 119, 0.5)', flexShrink: 0 }}>
                            {allFeedbacks[feedbackIndex].name.charAt(0)}
                          </div>
                          <div style={{ textAlign: 'left' }}>
                            <h4 style={{ fontWeight: 800, color: 'white', margin: 0, fontSize: isMobile ? '1.1rem' : '1.5rem' }}>{allFeedbacks[feedbackIndex].name}</h4>
                            <p style={{ color: '#a5b4fc', fontSize: isMobile ? '0.9rem' : '1.1rem', margin: 0, fontWeight: 500, marginTop: '0.2rem' }}>{allFeedbacks[feedbackIndex].title}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* ================= OUR GLOBAL IMPACT ================= */}
              <div style={{ marginBottom: isMobile ? '3.5rem' : '7rem' }}>
                <div style={{ textAlign: 'center', marginBottom: isMobile ? '2rem' : '4rem' }}>
                  <h2 style={{ fontSize: isMobile ? '1.9rem' : '2.8rem', fontWeight: 900, color: '#0f172a', marginBottom: '1rem' }}>Our Global Impact</h2>
                  <p style={{ fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: 600, color: '#475569', margin: 0 }}>Numbers that speak for themselves</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: isMobile ? '1.5rem' : '3rem' }}>
                  {cards && cards.map((card, i) => (
                    <motion.div
                      key={card._id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ y: -10, boxShadow: '0 30px 60px -15px rgba(0,0,0,0.1)' }}
                      style={{
                        background: 'white',
                        borderRadius: isMobile ? '1.25rem' : '2rem',
                        padding: isMobile ? '1.75rem 1rem' : '3rem 2rem',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
                        boxShadow: '0 15px 35px -10px rgba(0,0,0,0.05)',
                        border: '1px solid #f1f5f9',
                        position: 'relative', overflow: 'hidden', minWidth: 0
                      }}
                    >
                      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '6px', background: 'linear-gradient(to right, #4f46e5, #db2777)' }} />
                      <div style={{ transform: isMobile ? 'scale(1)' : 'scale(1.15)', marginBottom: '1.5rem', width: '100%' }}>
                        <ClientCard card={card} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* SCHOOL INSIGHTS */}
              <div style={{ marginBottom: isMobile ? '3.5rem' : '6rem' }}>
                <div style={{ textAlign: 'center', marginBottom: isMobile ? '2rem' : '3.5rem' }}>
                  <h2 style={{ fontSize: isMobile ? '1.9rem' : '2.8rem', fontWeight: 900, color: '#0f172a', marginBottom: '1rem' }}>School Insights</h2>
                  <p style={{ fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: 600, color: '#475569', margin: 0 }}>Glimpses into our vibrant learning community</p>
                </div>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <button onClick={() => scrollLeft(insightScrollRef)} style={{ position: 'absolute', left: isMobile ? '-8px' : '-25px', zIndex: 10, width: isMobile ? '44px' : '60px', height: isMobile ? '44px' : '60px', borderRadius: '50%', background: '#4f46e5', border: 'none', boxShadow: '0 10px 25px rgba(79, 70, 229, 0.4)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', transition: 'all 0.2s' }}>
                    <FiChevronLeft size={isMobile ? 22 : 28} />
                  </button>
                  <div ref={insightScrollRef} onMouseEnter={() => setIsInsightHovering(true)} onMouseLeave={() => setIsInsightHovering(false)} style={{ display: 'flex', gap: isMobile ? '1rem' : '2rem', overflowX: 'auto', padding: isMobile ? '0.75rem 0.25rem' : '1.5rem 0.5rem', scrollBehavior: 'smooth', msOverflowStyle: 'none', scrollbarWidth: 'none' }} className="hide-scrollbar">
                    {allStudentFeedbacks && allStudentFeedbacks.map((vid) => (
                      <motion.div
                        key={vid._id}
                        whileHover={{ scale: 1.02 }}
                        style={{ flexShrink: 0, borderRadius: isMobile ? '1rem' : '1.5rem', overflow: 'hidden', boxShadow: '0 20px 40px -10px rgba(0,0,0,0.15)', border: isMobile ? '3px solid white' : '6px solid white', background: 'white' }}
                      >
                        <iframe
                          src={vid.ytLink}
                          title="Student Insight"
                          style={{ width: isMobile ? '85vw' : '560px', height: isMobile ? '52vw' : '340px', display: 'block', border: 'none' }}
                          allowFullScreen
                        />
                      </motion.div>
                    ))}
                  </div>
                  <button onClick={() => scrollRight(insightScrollRef)} style={{ position: 'absolute', right: isMobile ? '-8px' : '-25px', zIndex: 10, width: isMobile ? '44px' : '60px', height: isMobile ? '44px' : '60px', borderRadius: '50%', background: '#4f46e5', border: 'none', boxShadow: '0 10px 25px rgba(79, 70, 229, 0.4)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', transition: 'all 0.2s' }}>
                    <FiChevronRight size={isMobile ? 22 : 28} />
                  </button>
                </div>
              </div>

              {/* EXPERIENCED TEAM */}
              <div style={{ marginBottom: isMobile ? '3.5rem' : '6rem' }}>
                <div style={{ textAlign: 'center', marginBottom: isMobile ? '2rem' : '3.5rem' }}>
                  <h2 style={{ fontSize: isMobile ? '1.9rem' : '2.8rem', fontWeight: 900, color: '#0f172a', marginBottom: '1rem' }}>Experienced Team</h2>
                  <p style={{ fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: 600, color: '#475569', margin: 0 }}>Meet the experts guiding your child's journey.</p>
                </div>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <button onClick={() => scrollLeft(teacherScrollRef)} style={{ position: 'absolute', left: isMobile ? '-8px' : '-25px', zIndex: 10, width: isMobile ? '44px' : '60px', height: isMobile ? '44px' : '60px', borderRadius: '50%', background: '#4f46e5', border: 'none', boxShadow: '0 10px 25px rgba(79, 70, 229, 0.4)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', transition: 'all 0.2s' }}>
                    <FiChevronLeft size={isMobile ? 22 : 28} />
                  </button>
                  <div ref={teacherScrollRef} onMouseEnter={() => setIsTeacherHovering(true)} onMouseLeave={() => setIsTeacherHovering(false)} style={{ display: 'flex', gap: isMobile ? '1rem' : '2rem', overflowX: 'auto', padding: isMobile ? '0.75rem 0.25rem' : '1.5rem 0.5rem', scrollBehavior: 'smooth', msOverflowStyle: 'none', scrollbarWidth: 'none' }} className="hide-scrollbar">
                    {teachers && teachers.map((member) => (
                      <div key={member._id} style={{ minWidth: isMobile ? '80vw' : '300px', flexShrink: 0 }}>
                        <TeacherCard member={member} />
                      </div>
                    ))}
                  </div>
                  <button onClick={() => scrollRight(teacherScrollRef)} style={{ position: 'absolute', right: isMobile ? '-8px' : '-25px', zIndex: 10, width: isMobile ? '44px' : '60px', height: isMobile ? '44px' : '60px', borderRadius: '50%', background: '#4f46e5', border: 'none', boxShadow: '0 10px 25px rgba(79, 70, 229, 0.4)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', transition: 'all 0.2s' }}>
                    <FiChevronRight size={isMobile ? 22 : 28} />
                  </button>
                </div>
              </div>

              {/* TECHNOLOGY PARTNERS */}
              <div style={{ marginBottom: isMobile ? '3rem' : '6rem' }}>
                <div style={{ textAlign: 'center', marginBottom: isMobile ? '2rem' : '3.5rem' }}>
                  <h2 style={{ fontSize: isMobile ? '1.9rem' : '2.8rem', fontWeight: 900, color: '#0f172a', marginBottom: '1rem' }}>Technology Partners</h2>
                  <p style={{ fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: 600, color: '#475569', margin: 0 }}>Collaborating with world-class tech providers.</p>
                </div>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <button onClick={() => scrollLeft(partnerScrollRef)} style={{ position: 'absolute', left: isMobile ? '-8px' : '-25px', zIndex: 10, width: isMobile ? '44px' : '60px', height: isMobile ? '44px' : '60px', borderRadius: '50%', background: '#4f46e5', border: 'none', boxShadow: '0 10px 25px rgba(79, 70, 229, 0.4)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', transition: 'all 0.2s' }}>
                    <FiChevronLeft size={isMobile ? 22 : 28} />
                  </button>
                  <div ref={partnerScrollRef} onMouseEnter={() => setIsPartnerHovering(true)} onMouseLeave={() => setIsPartnerHovering(false)} style={{ display: 'flex', gap: isMobile ? '1rem' : '2rem', overflowX: 'auto', padding: isMobile ? '0.75rem 0.25rem' : '1.5rem 0.5rem', scrollBehavior: 'smooth', msOverflowStyle: 'none', scrollbarWidth: 'none' }} className="hide-scrollbar">
                    {partners && partners.map((member) => (
                      <div key={member._id} style={{ minWidth: isMobile ? '70vw' : '280px', height: isMobile ? '130px' : '160px', flexShrink: 0, background: 'white', borderRadius: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px -5px rgba(0,0,0,0.05)', border: '1px solid #f1f5f9', padding: isMobile ? '1rem' : '1.5rem', transition: 'transform 0.3s' }}>
                        <PartnerCard member={member} />
                      </div>
                    ))}
                  </div>
                  <button onClick={() => scrollRight(partnerScrollRef)} style={{ position: 'absolute', right: isMobile ? '-8px' : '-25px', zIndex: 10, width: isMobile ? '44px' : '60px', height: isMobile ? '44px' : '60px', borderRadius: '50%', background: '#4f46e5', border: 'none', boxShadow: '0 10px 25px rgba(79, 70, 229, 0.4)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', transition: 'all 0.2s' }}>
                    <FiChevronRight size={isMobile ? 22 : 28} />
                  </button>
                </div>
              </div>

            </div>
          </div>
        </Fragment>
      )}
    </Fragment>
  );
};

export default Home;