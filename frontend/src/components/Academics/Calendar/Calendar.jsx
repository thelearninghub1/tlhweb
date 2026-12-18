import React, { Fragment, useEffect } from 'react';
import { allCalenderAction, clearErrors } from '../../../actions/calenderAction';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import Loader from '../../layout/Loader/Loader';
import Metadata from '../../layout/Metadata/Metadata';
import { motion } from 'framer-motion';
import { FaCalendarAlt } from 'react-icons/fa';
import { FiCheckCircle } from 'react-icons/fi';
import logo from '../../../assets/logo.png';

const Calendar = () => {
  const dispatch = useDispatch();
  const { loading, error, calenders } = useSelector((state) => state.allCalenders);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearErrors());
    }
    dispatch(allCalenderAction());
  }, [error, dispatch]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <Fragment>
          <Metadata title="School Calendar - The Learning Hub" />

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

              {/* Floating Calendar Icon */}
              <motion.div animate={{ y: [0, -20, 0], rotate: [0, -5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'absolute', top: '20%', left: '10%', opacity: 0.1 }} className="text-white hidden md:block">
                <FaCalendarAlt size={110} />
              </motion.div>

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
                  STAY UP TO DATE
                </motion.div>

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
                  School <span style={{ background: 'linear-gradient(to right, #818cf8, #c084fc, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Calendar
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  style={{ fontSize: '1.2rem', color: '#cbd5e1', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}
                >
                  Keep track of all important dates, events, exams, and holidays for the academic year.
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

              {/* ================= SECTION: IMPORTANT DATES (AGE-CRITERIA STYLE) ================= */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                style={{
                  background: 'white',
                  borderRadius: '2rem',
                  padding: '3rem',
                  boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)',
                  border: '1px solid #e2e8f0',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Top gradient accent bar */}
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '6px', background: 'linear-gradient(to right, #4f46e5, #db2777)' }} />

                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.5rem 1.25rem',
                      borderRadius: '50px',
                      background: '#eef2ff',
                      color: '#4f46e5',
                      fontSize: '1rem',
                      fontWeight: 600,
                      letterSpacing: '1.5px',
                      marginBottom: '1rem',
                      textTransform: 'uppercase'
                    }}
                  >
                    <FiCheckCircle size={18} /> Academic Year Events
                  </motion.div>

                  <h2 style={{
                    fontSize: '3.2rem',
                    fontWeight: 900,
                    marginBottom: '1rem',
                    marginTop: 0,
                    background: 'linear-gradient(to right, rgba(79, 70, 229, 1) 0%, rgba(147, 51, 234, 1) 55%, rgba(219, 39, 119, 1) 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    color: 'rgba(79, 70, 229, 1)',
                    letterSpacing: '-0.5px'
                  }}>
                    Important Dates
                  </h2>
                  <p style={{ fontSize: '1.3rem', fontWeight: 600, color: '#475569', margin: 0 }}>
                    All key dates, events, exams, and holidays at a glance
                  </p>
                </div>

                {calenders && calenders.length > 0 ? (
                  <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                      gap: '1.5rem',
                      marginBottom: '1rem'
                    }}
                  >
                    {calenders.map((item, index) => (
                      <motion.div
                        key={item._id}
                        variants={itemVariants}
                        whileHover={{ y: -8, boxShadow: '0 25px 50px -12px rgba(79, 70, 229, 0.25)' }}
                        style={{
                          background: 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)',
                          borderRadius: '1.5rem',
                          padding: '2rem 1.5rem',
                          textAlign: 'center',
                          border: '1px solid #e2e8f0',
                          position: 'relative',
                          overflow: 'hidden',
                          transition: 'box-shadow 0.3s ease',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          minHeight: '220px'
                        }}
                      >
                        {/* Decorative corner glow */}
                        <div style={{
                          position: 'absolute',
                          top: '-30px',
                          right: '-30px',
                          width: '90px',
                          height: '90px',
                          borderRadius: '50%',
                          background: 'radial-gradient(circle, rgba(219,39,119,0.15) 0%, transparent 70%)',
                          pointerEvents: 'none'
                        }} />

                        {/* Small label */}
                        <div style={{
                          fontSize: '0.85rem',
                          fontWeight: 700,
                          color: '#6366f1',
                          letterSpacing: '1.5px',
                          textTransform: 'uppercase',
                          marginBottom: '0.75rem'
                        }}>
                          Date
                        </div>

                        {/* Big gradient date */}
                        <div style={{
                          fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)',
                          fontWeight: 900,
                          background: 'linear-gradient(to right, #4f46e5, #db2777)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          lineHeight: 1.2,
                          marginBottom: '1rem',
                          letterSpacing: '-0.5px',
                          wordBreak: 'break-word'
                        }}>
                          {item.date}
                        </div>

                        {/* Details pill-style text */}
                        <p style={{
                          fontSize: '1.15rem',
                          fontWeight: 600,
                          color: '#475569',
                          lineHeight: 1.6,
                          margin: 0
                        }}>
                          {item.details}
                        </p>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '3rem 0', color: '#64748b' }}>
                    <p style={{ fontSize: '1.2rem' }}>No events scheduled at the moment. Please check back later.</p>
                  </div>
                )}
              </motion.div>

            </div>
          </div>
        </Fragment>
      )}
    </Fragment>
  );
};

export default Calendar;