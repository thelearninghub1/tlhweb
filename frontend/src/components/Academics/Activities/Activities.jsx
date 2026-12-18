import React, { Fragment, useEffect, useRef, useState } from "react";
import { allExtraAction, clearErrors } from "../../../actions/affilationAction";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { allStudentAction } from "../../../actions/studentAction";
import Loader from "../../layout/Loader/Loader";
import Metadata from "../../layout/Metadata/Metadata";
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import logo from '../../../assets/logo.png';

const Activities = () => {
  const dispatch = useDispatch();
  const { error: detailsError, afiliations } = useSelector((state) => state.allAffiliation);
  const { loading, error, feedbacks: allStudentFeedbacks } = useSelector((state) => state.allStudent);

  const insightScrollRef = useRef();
  const [isInsightHovering, setIsInsightHovering] = useState(false);

  // Reusable auto-scroll hook
  const useAutoScroll = (ref, isHovering) => {
    useEffect(() => {
      const container = ref.current;
      let intervalId;

      const startScroll = () => {
        intervalId = setInterval(() => {
          if (!isHovering && container) {
            container.scrollBy({ left: 2, behavior: "smooth" });
            const atEnd = container.scrollLeft + container.offsetWidth >= container.scrollWidth - 2;
            if (atEnd) {
              clearInterval(intervalId);
              setTimeout(() => {
                container.scrollTo({ left: 0, behavior: "smooth" });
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

  useAutoScroll(insightScrollRef, isInsightHovering);

  const scrollLeft = (ref) => ref.current?.scrollBy({ left: -400, behavior: "smooth" });
  const scrollRight = (ref) => ref.current?.scrollBy({ left: 400, behavior: "smooth" });

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearErrors());
    }
    if (detailsError) {
      toast.error(detailsError);
      dispatch(clearErrors());
    }
    dispatch(allStudentAction());
    dispatch(allExtraAction());
  }, [dispatch, error, detailsError]);

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <Fragment>
          <Metadata title={`Extra Curricular Activities - The Learning Hub`} />

          <div style={{ minHeight: '100vh', background: '#f8fafc', position: 'relative', overflow: 'hidden' }}>

            {/* ================= BACKGROUND ANIMATED ORBS ================= */}
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              style={{ position: 'absolute', top: '-10%', left: '-10%', width: '600px', height: '600px', background: 'rgba(99, 102, 241, 0.2)', borderRadius: '50%', filter: 'blur(120px)', pointerEvents: 'none' }}
            />
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '700px', height: '700px', background: 'rgba(236, 72, 153, 0.2)', borderRadius: '50%', filter: 'blur(120px)', pointerEvents: 'none' }}
            />

            {/* ================= HERO BANNER (SHORT + ONE-LINE HEADING) ================= */}
            {/* ADDED marginTop: '145px' to clear the fixed header */}
            <div style={{
              position: 'relative',
              background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
              padding: '4rem 1rem 5rem 1rem',
              marginTop: '145px',
              minHeight: '360px',
              maxHeight: '60vh',
              display: 'flex',
              alignItems: 'center',
              overflow: 'hidden'
            }}>
              <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.8 }} />

              {/* Big Logo Background */}
              <motion.div
                animate={{ y: [0, -30, 0], rotate: [0, 3, 0], scale: [1, 1.05, 1] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.06, pointerEvents: 'none', zIndex: 0 }}
              >
                <img src={logo} alt="TLH Logo" style={{ width: '400px', height: '400px', objectFit: 'contain' }} />
              </motion.div>

              {/* Small Floating Logos */}
              <motion.div animate={{ y: [0, -15, 0], rotate: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'absolute', top: '15%', right: '20%', opacity: 0.08, pointerEvents: 'none' }} className="hidden md:block">
                <img src={logo} alt="TLH Logo" style={{ width: '100px', height: '100px', objectFit: 'contain' }} />
              </motion.div>
              <motion.div animate={{ y: [0, 18, 0], rotate: [0, -6, 0] }} transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1 }} style={{ position: 'absolute', bottom: '25%', left: '18%', opacity: 0.08, pointerEvents: 'none' }} className="hidden md:block">
                <img src={logo} alt="TLH Logo" style={{ width: '80px', height: '80px', objectFit: 'contain' }} />
              </motion.div>
              <motion.div animate={{ y: [0, -12, 0], rotate: [0, 4, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 2 }} style={{ position: 'absolute', top: '60%', right: '8%', opacity: 0.07, pointerEvents: 'none' }} className="hidden md:block">
                <img src={logo} alt="TLH Logo" style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
              </motion.div>

              <div style={{ position: 'relative', maxWidth: '1100px', margin: '0 auto', textAlign: 'center', zIndex: 10 }}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  style={{ display: 'inline-block', padding: '0.45rem 1.4rem', borderRadius: '50px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#e0e7ff', fontSize: '0.95rem', fontWeight: 600, letterSpacing: '1.5px', marginBottom: '1rem', backdropFilter: 'blur(10px)' }}
                >
                  BEYOND THE CLASSROOM
                </motion.div>

                {/* Heading on ONE LINE */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  style={{
                    fontSize: 'clamp(2rem, 5vw, 3.8rem)',
                    fontWeight: 900,
                    color: 'white',
                    lineHeight: 1.15,
                    marginBottom: '0.9rem',
                    whiteSpace: 'nowrap'
                  }}
                >
                  Extra Curricular <span style={{ background: 'linear-gradient(to right, #818cf8, #c084fc, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Activities
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  style={{ fontSize: '1.2rem', color: '#cbd5e1', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}
                >
                  Discover a world of creativity, sports, and innovation that helps students grow beyond academics.
                </motion.p>
              </div>

              <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0, lineHeight: 0, zIndex: 10 }}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" style={{ display: 'block', width: '100%', height: 'auto' }}>
                  <path fill="#f8fafc" fillOpacity="1" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
                </svg>
              </div>
            </div>

            {/* ================= MAIN CONTENT ================= */}
            <div style={{ position: 'relative', maxWidth: '1400px', margin: '-4rem auto 0 auto', padding: '0 1.5rem 5rem 1.5rem', zIndex: 20 }}>

              {/* ACTIVITY CARDS */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '3rem', marginBottom: '6rem' }}>
                {afiliations && afiliations.map((service, index) => (
                  <motion.div
                    key={service._id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -10, boxShadow: '0 30px 60px -15px rgba(79, 70, 229, 0.25)' }}
                    style={{
                      position: 'relative',
                      background: 'white',
                      borderRadius: '2rem',
                      overflow: 'hidden',
                      boxShadow: '0 20px 50px -12px rgba(0, 0, 0, 0.1)',
                      border: '1px solid #e2e8f0',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'box-shadow 0.3s ease'
                    }}
                  >
                    {/* Top gradient accent bar */}
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '6px',
                      background: 'linear-gradient(to right, #4f46e5, #db2777)',
                      zIndex: 3
                    }} />

                    {/* Image Container */}
                    <div style={{ height: '280px', overflow: 'hidden', position: 'relative', background: '#f8fafc' }}>
                      <img
                        src={service.avatar.url}
                        alt={service.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.5s ease'
                        }}
                        className="hover:scale-110"
                      />
                      <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(15,23,42,0.55) 0%, transparent 50%)'
                      }} />
                    </div>

                    {/* Text Content */}
                    <div style={{ padding: '2.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                      <h2 style={{
                        fontSize: '1.75rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        margin: '0 0 1rem 0',
                        lineHeight: 1.3,
                        letterSpacing: '-0.5px'
                      }}>
                        {service.title}
                      </h2>
                      <p style={{
                        color: '#475569',
                        fontSize: '1.15rem',
                        lineHeight: 1.8,
                        margin: 0,
                        flex: 1
                      }}>
                        {service.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* SCHOOL INSIGHTS (Video Carousel) */}
              <div style={{ marginBottom: '3rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                  <h2 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#0f172a', marginBottom: '1rem' }}>School Insights</h2>
                  <p style={{ fontSize: '1.2rem', fontWeight: 600, color: '#475569', margin: 0 }}>Glimpses into our vibrant learning community</p>
                </div>

                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  {/* Left Button */}
                  <button
                    onClick={() => scrollLeft(insightScrollRef)}
                    style={{
                      position: 'absolute',
                      left: '-25px',
                      zIndex: 10,
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      background: '#4f46e5',
                      border: 'none',
                      boxShadow: '0 10px 25px rgba(79, 70, 229, 0.4)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      transition: 'all 0.2s'
                    }}
                  >
                    <FiChevronLeft size={28} />
                  </button>

                  <div
                    ref={insightScrollRef}
                    onMouseEnter={() => setIsInsightHovering(true)}
                    onMouseLeave={() => setIsInsightHovering(false)}
                    style={{
                      display: 'flex',
                      gap: '2rem',
                      overflowX: 'auto',
                      padding: '1.5rem 0.5rem',
                      scrollBehavior: 'smooth',
                      msOverflowStyle: 'none',
                      scrollbarWidth: 'none'
                    }}
                    className="hide-scrollbar"
                  >
                    {allStudentFeedbacks && allStudentFeedbacks.map((vid) => (
                      <motion.div
                        key={vid._id}
                        whileHover={{ scale: 1.02 }}
                        style={{
                          flexShrink: 0,
                          borderRadius: '1.5rem',
                          overflow: 'hidden',
                          boxShadow: '0 20px 40px -10px rgba(0,0,0,0.15)',
                          border: '6px solid white',
                          background: 'white'
                        }}
                      >
                        <iframe
                          src={vid.ytLink}
                          title="Student Insight"
                          style={{ width: '560px', height: '340px', display: 'block', border: 'none' }}
                          allowFullScreen
                        />
                      </motion.div>
                    ))}
                  </div>

                  {/* Right Button */}
                  <button
                    onClick={() => scrollRight(insightScrollRef)}
                    style={{
                      position: 'absolute',
                      right: '-25px',
                      zIndex: 10,
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      background: '#4f46e5',
                      border: 'none',
                      boxShadow: '0 10px 25px rgba(79, 70, 229, 0.4)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      transition: 'all 0.2s'
                    }}
                  >
                    <FiChevronRight size={28} />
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

export default Activities;