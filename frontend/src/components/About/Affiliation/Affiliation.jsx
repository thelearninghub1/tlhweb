import { Fragment, useEffect } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { allAffiliationAction, clearErrors } from "../../../actions/affilationAction";
import Loader from "../../layout/Loader/Loader";
import Metadata from "../../layout/Metadata/Metadata";
import { motion } from 'framer-motion';
import logo from "../../../assets/logo.png";

const Affiliation = () => {
  const dispatch = useDispatch();
  const { loading, error, afiliations } = useSelector((state) => state.allAffiliation);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearErrors());
    }
    dispatch(allAffiliationAction());
  }, [error, dispatch]);

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <Fragment>
          <Metadata title="Affiliation & Accreditation - The Learning Hub" />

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

              {/* Grid Pattern Overlay */}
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

              {/* Banner Content */}
              <div style={{ position: 'relative', maxWidth: '1100px', margin: '0 auto', textAlign: 'center', zIndex: 10 }}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  style={{ display: 'inline-block', padding: '0.45rem 1.4rem', borderRadius: '50px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#e0e7ff', fontSize: '0.95rem', fontWeight: 600, letterSpacing: '1.5px', marginBottom: '1rem', backdropFilter: 'blur(10px)' }}
                >
                  GLOBALLY RECOGNIZED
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
                  Affiliation & <span style={{ background: 'linear-gradient(to right, #818cf8, #c084fc, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Accreditation
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  style={{ fontSize: '1.2rem', color: '#cbd5e1', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}
                >
                  Ensuring academic integrity, nationwide recognition, and a future-ready education for every student.
                </motion.p>
              </div>

              {/* Animated SVG Wave */}
              <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0, lineHeight: 0, zIndex: 10 }}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" style={{ display: 'block', width: '100%', height: 'auto' }}>
                  <path fill="#f8fafc" fillOpacity="1" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
                </svg>
              </div>
            </div>

            {/* ================= MAIN CONTENT ================= */}
            <div style={{ position: 'relative', maxWidth: '1400px', margin: '-4rem auto 0 auto', padding: '0 1.5rem 5rem 1.5rem', zIndex: 20 }}>

              {/* INTRODUCTION CARD */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                style={{ background: 'white', borderRadius: '1.75rem', padding: '3rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)', border: '1px solid #e2e8f0', marginBottom: '4rem' }}
              >
                <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#0f172a', marginBottom: '2rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem' }}>Our Accreditations</h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '3rem' }}>

                  {/* Left Column: Paragraphs */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <p style={{ fontSize: '1.25rem', color: '#475569', lineHeight: 1.8, margin: 0 }}>
                      The Learning Hub is a certified educational institution recognized by the <strong style={{ color: '#0f172a' }}>Federal Board of Intermediate and Secondary Education (FBISE), Islamabad</strong>. Our programs are aligned with international standards and offer globally accepted certifications.
                    </p>
                    <p style={{ fontSize: '1.25rem', color: '#475569', lineHeight: 1.8, margin: 0 }}>
                      All academic stages, from Nursery to SSC-II, follow a structured study map designed to meet curriculum standards and promote STEAM learning across all levels.
                    </p>
                    <p style={{ fontSize: '1.25rem', color: '#475569', lineHeight: 1.8, margin: 0 }}>
                      Our certifications, partnerships, and educational model ensure students receive a future-ready, credible, and globally accepted education.
                    </p>
                  </div>

                  {/* Right Column: Affiliation List */}
                  <div>
                    <p style={{ fontSize: '1.4rem', fontWeight: 700, color: '#1e293b', marginBottom: '1.5rem' }}>
                      We are proudly affiliated with:
                    </p>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', paddingLeft: 0, listStyle: 'none', margin: 0 }}>
                      {[
                        { title: "FBISE Islamabad; Institution Code: 3124", desc: "Ensuring academic integrity and nationwide recognition." },
                        { title: "Private Cambridge Setup", desc: "Offering customized Cambridge programs for families seeking flexibility with global standards." },
                        { title: "The Education Consultancy (TEC)", desc: "Our academic partner committed to excellence in education across borders." },
                        { title: "EDAP School Management System", desc: "A digital platform to manage and streamline academic, administrative, and communication processes." }
                      ].map((item, i) => (
                        <li key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                          <div style={{ flexShrink: 0, width: '1.75rem', height: '1.75rem', borderRadius: '50%', background: '#e0e7ff', color: '#4f46e5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', fontWeight: 'bold', marginTop: '0.2rem' }}>
                            ✓
                          </div>
                          <div>
                            <strong style={{ color: '#1e293b', display: 'block', fontSize: '1.2rem', marginBottom: '0.25rem' }}>{item.title}</strong>
                            <span style={{ color: '#64748b', fontSize: '1.1rem', lineHeight: 1.6 }}>{item.desc}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </motion.div>

              {/* ROADMAPS / PROGRAMS SECTION */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
                {afiliations && afiliations.map((program, index) => (
                  <motion.div
                    key={program._id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -5, boxShadow: '0 30px 60px -15px rgba(0, 0, 0, 0.1)' }}
                    style={{
                      background: 'white',
                      borderRadius: '1.75rem',
                      overflow: 'hidden',
                      boxShadow: '0 15px 40px -10px rgba(0, 0, 0, 0.08)',
                      border: '1px solid #e2e8f0',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                  >
                    {/* Card Header */}
                    <div style={{ padding: '2.5rem 2.5rem 1.5rem 2.5rem', borderBottom: '1px solid #f1f5f9' }}>
                      <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.8rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                        <span style={{ display: 'inline-block', width: '8px', height: '32px', background: 'linear-gradient(to bottom, #4f46e5, #db2777)', borderRadius: '4px' }} />
                        {program.title}
                      </h2>
                      <p style={{ marginTop: '1rem', color: '#475569', fontSize: '1.2rem', lineHeight: 1.7, margin: 0 }}>
                        {program.description}
                      </p>
                    </div>

                    {/* Roadmap Image Container */}
                    <div style={{ padding: '2.5rem', background: '#f8fafc', display: 'flex', justifyContent: 'center' }}>
                      <img
                        src={program.avatar.url}
                        alt={`${program.title} Roadmap`}
                        style={{
                          maxWidth: '100%',
                          height: 'auto',
                          borderRadius: '1rem',
                          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                          objectFit: 'contain',
                          border: '4px solid white'
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

            </div>
          </div>
        </Fragment>
      )}
    </Fragment>
  );
};

export default Affiliation;