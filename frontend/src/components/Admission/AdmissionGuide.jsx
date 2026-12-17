import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import Metadata from '../layout/Metadata/Metadata';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaArrowRight } from 'react-icons/fa';
import { FiCheckCircle } from 'react-icons/fi';
import logo from '../../assets/logo.png';

const AdmissionGuide = () => {
  const steps = [
    { step: "01", title: "INQUIRY", desc: "Parent submit the admission application form, communicate briefly about the child's educational needs." },
    { step: "02", title: "DEMO", desc: "3 days trial demonstration is given to every child, to give an idea of the school environment." },
    { step: "03", title: "PLACEMENT TEST", desc: "Child takes admission assessment, after the test we will enroll every student in the class as per his/her caliber." },
    { step: "04", title: "ADMISSION", desc: "Submission of remaining admission documents and then applicant & parents attend discussion meeting with the school head." },
  ];

  const ageGroups = [
    { age: "3+", grade: "FS1" }, { age: "4+", grade: "FS2" }, { age: "5+", grade: "FS3" },
    { age: "6+", grade: "1" }, { age: "7+", grade: "2" }, { age: "8+", grade: "3" },
    { age: "9+", grade: "4" }, { age: "10+", grade: "5" }, { age: "11+", grade: "6" },
    { age: "12+", grade: "7" }, { age: "13+", grade: "8" }, { age: "14+", grade: "9" },
    { age: "15+", grade: "10" }, { age: "16+", grade: "11" }, { age: "17+", grade: "12" },
  ];

  return (
    <Fragment>
      <Metadata title="Admission Guide - The Learning Hub" />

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

          <motion.div animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'absolute', top: '20%', left: '10%', opacity: 0.1 }} className="text-white hidden md:block">
            <FaGraduationCap size={110} />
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
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              style={{ display: 'inline-block', padding: '0.45rem 1.4rem', borderRadius: '50px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#e0e7ff', fontSize: '0.95rem', fontWeight: 600, letterSpacing: '1.5px', marginBottom: '1rem', backdropFilter: 'blur(10px)' }}>
              START YOUR JOURNEY
            </motion.div>

            {/* Heading on ONE LINE */}
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              style={{
                fontSize: 'clamp(2rem, 5vw, 3.8rem)',
                fontWeight: 900,
                color: 'white',
                lineHeight: 1.15,
                marginBottom: '0.9rem',
                whiteSpace: 'nowrap'
              }}>
              Admission <span style={{ background: 'linear-gradient(to right, #818cf8, #c084fc, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Guide
              </span>
            </motion.h1>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
              style={{ fontSize: '1.2rem', color: '#cbd5e1', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}>
              Everything you need to know about joining The Learning Hub.
              Follow our simple 4-step procedure to get started.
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

          {/* ================= SECTION 1: ADMISSION PROCEDURE ================= */}
          <div style={{ marginBottom: '6rem' }}>
            <h2 style={{
              fontSize: '2.8rem',
              fontWeight: 900,
              marginBottom: '3rem',
              marginTop: 0,
              background: 'linear-gradient(to right, rgba(79, 70, 229, 1) 0%, rgba(147, 51, 234, 1) 55%, rgba(219, 39, 119, 1) 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: 'rgba(79, 70, 229, 1)',
              letterSpacing: '-0.5px',
              textAlign: 'center'
            }}>
              The Admission Procedure
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(480px, 1fr))', gap: '2.5rem' }}>
              {steps.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10, boxShadow: '0 30px 60px -15px rgba(79, 70, 229, 0.2)' }}
                  style={{
                    background: 'white',
                    borderRadius: '1.75rem',
                    padding: '2.5rem',
                    display: 'flex',
                    gap: '1.5rem',
                    alignItems: 'flex-start',
                    boxShadow: '0 15px 40px -10px rgba(0,0,0,0.08)',
                    border: '1px solid #e2e8f0',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'box-shadow 0.3s ease'
                  }}
                >
                  <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '6px', background: 'linear-gradient(to bottom, #4f46e5, #db2777)' }} />
                  <div style={{ flexShrink: 0, width: '72px', height: '72px', borderRadius: '50%', background: 'linear-gradient(135deg, #eef2ff 0%, #fce7f3 100%)', color: '#4f46e5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1.6rem' }}>
                    {item.step}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.75rem 0' }}>{item.title}</h3>
                    <p style={{ fontSize: '1.15rem', color: '#475569', lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ================= SECTION 2: AGE CRITERIA (FULL WIDTH, BIG, STYLISH) ================= */}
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
                <FiCheckCircle size={18} /> Grades & Ages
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
                Age Criteria
              </h2>
              <p style={{ fontSize: '1.3rem', fontWeight: 600, color: '#475569', margin: 0 }}>
                Find the right grade for your child based on their age
              </p>
            </div>

            {/* Grid of age cards (stylish, full-width, 3/4/5 columns) */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.5rem',
              marginBottom: '2.5rem'
            }}>
              {ageGroups.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.04 }}
                  whileHover={{ y: -8, boxShadow: '0 25px 50px -12px rgba(79, 70, 229, 0.25)' }}
                  style={{
                    background: 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)',
                    borderRadius: '1.5rem',
                    padding: '1.75rem 1.5rem',
                    textAlign: 'center',
                    border: '1px solid #e2e8f0',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'box-shadow 0.3s ease'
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

                  <div style={{
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: '#6366f1',
                    letterSpacing: '1.5px',
                    textTransform: 'uppercase',
                    marginBottom: '0.5rem'
                  }}>
                    Age
                  </div>
                  <div style={{
                    fontSize: '2.6rem',
                    fontWeight: 900,
                    background: 'linear-gradient(to right, #4f46e5, #db2777)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    lineHeight: 1.1,
                    marginBottom: '0.75rem'
                  }}>
                    {item.age}
                  </div>
                  <div style={{
                    display: 'inline-block',
                    padding: '0.4rem 1rem',
                    borderRadius: '50px',
                    background: '#4f46e5',
                    color: 'white',
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    boxShadow: '0 8px 18px -5px rgba(79, 70, 229, 0.4)'
                  }}>
                    Grade {item.grade}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div style={{ textAlign: 'center' }}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ display: 'inline-block' }}>
                <Link
                  to={`/apply-now`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '1.25rem 3rem',
                    borderRadius: '50px',
                    color: 'white',
                    fontWeight: 800,
                    fontSize: '1.3rem',
                    background: 'linear-gradient(to right, #4f46e5, #db2777)',
                    textDecoration: 'none',
                    boxShadow: '0 15px 30px -10px rgba(79, 70, 229, 0.5)'
                  }}
                >
                  Apply Now <FaArrowRight />
                </Link>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </Fragment>
  );
};

export default AdmissionGuide;