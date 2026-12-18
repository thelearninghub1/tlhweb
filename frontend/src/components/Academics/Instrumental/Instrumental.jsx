import React, { Fragment, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { allInstructionalAction, clearErrors } from "../../../actions/affilationAction";
import Loader from "../../layout/Loader/Loader";
import Metadata from "../../layout/Metadata/Metadata";
import { motion } from 'framer-motion';
import { FaChalkboardTeacher } from 'react-icons/fa';
import logo from '../../../assets/logo.png';

const Instrumental = () => {
  const dispatch = useDispatch();
  const { loading, error: detailsError, afiliations } = useSelector((state) => state.allAffiliation);

  useEffect(() => {
    if (detailsError) {
      toast.error(detailsError);
      dispatch(clearErrors());
    }
    dispatch(allInstructionalAction());
  }, [dispatch, detailsError]);

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <Fragment>
          <Metadata title={`Instructional Methods - The Learning Hub`} />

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

              {/* Unique Icon for this page */}
              <motion.div animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'absolute', top: '20%', left: '10%', opacity: 0.1 }} className="text-white hidden md:block">
                <FaChalkboardTeacher size={110} />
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
                  HOW WE TEACH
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
                  Instructional <span style={{ background: 'linear-gradient(to right, #818cf8, #c084fc, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Methods
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  style={{ fontSize: '1.2rem', color: '#cbd5e1', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}
                >
                  Discover the innovative teaching strategies we use to inspire curiosity and academic excellence.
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

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
                {afiliations && afiliations.map((service, index) => {
                  const isEven = index % 2 === 0;

                  return (
                    <motion.div
                      key={service._id}
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      style={{
                        display: 'flex',
                        flexDirection: isEven ? 'row' : 'row-reverse',
                        flexWrap: 'wrap',
                        gap: '3rem',
                        alignItems: 'center',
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
                      <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '6px',
                        background: 'linear-gradient(to right, #4f46e5, #db2777)'
                      }} />

                      {/* Image Side */}
                      <div style={{ flex: '1 1 450px', width: '100%' }}>
                        <div style={{
                          borderRadius: '1.5rem',
                          overflow: 'hidden',
                          boxShadow: '0 20px 40px -10px rgba(0,0,0,0.15)',
                          position: 'relative',
                          background: '#f8fafc',
                          padding: '1.5rem',
                          border: '1px solid #e2e8f0'
                        }}>
                          <img
                            src={service.avatar.url}
                            alt={service.title}
                            style={{ width: '100%', height: '420px', objectFit: 'contain', display: 'block' }}
                          />
                          {/* Floating Number Accent */}
                          <div style={{
                            position: 'absolute',
                            bottom: '1.5rem',
                            left: '1.5rem',
                            background: 'linear-gradient(to right, #4f46e5, #db2777)',
                            width: '64px',
                            height: '64px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontSize: '1.6rem',
                            fontWeight: 800,
                            boxShadow: '0 10px 25px -5px rgba(79, 70, 229, 0.5)'
                          }}>
                            {index + 1}
                          </div>
                        </div>
                      </div>

                      {/* Text Side */}
                      <div style={{ flex: '1 1 450px' }}>
                        <div style={{
                          display: 'inline-block',
                          padding: '0.45rem 1.4rem',
                          borderRadius: '50px',
                          background: '#eef2ff',
                          color: '#4f46e5',
                          fontSize: '1rem',
                          fontWeight: 700,
                          letterSpacing: '1px',
                          marginBottom: '1rem'
                        }}>
                          Method {index + 1}
                        </div>
                        <h2 style={{
                          fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                          fontWeight: 900,
                          color: '#0f172a',
                          marginBottom: '1.25rem',
                          lineHeight: 1.2,
                          letterSpacing: '-0.5px'
                        }}>
                          {service.title}
                        </h2>
                        <p style={{
                          color: '#475569',
                          fontSize: '1.25rem',
                          lineHeight: 1.8,
                          margin: 0
                        }}>
                          {service.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

            </div>
          </div>
        </Fragment>
      )}
    </Fragment>
  );
};

export default Instrumental;