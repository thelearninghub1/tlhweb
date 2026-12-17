import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import video from '../../../assets/history.mp4';
import Metadata from '../../layout/Metadata/Metadata';
import { motion } from 'framer-motion';
import logo from '../../../assets/logo.png';
import { Globe, Rocket, TrendingUp, Handshake } from 'lucide-react';

const History = () => {
  const featured = [
    { id: 1, title: "No Physical Barriers", description: "Learn from anywhere with fully online classes — quality education delivered right to your home.", icon: <Globe size={40} strokeWidth={1.75} /> },
    { id: 2, title: "Modern STEAM Curriculum", description: "Cutting-edge syllabus integrating Science, Technology, Engineering, Arts, and Mathematics to equip students for the future.", icon: <Rocket size={40} strokeWidth={1.75} /> },
    { id: 3, title: "Continuous Assessment", description: "Structured evaluations to monitor student growth, ensuring steady academic improvement at every stage.", icon: <TrendingUp size={40} strokeWidth={1.75} /> },
    { id: 4, title: "Parent-Teacher Collaboration", description: "Parents stay informed through regular updates, progress tracking, and direct communication with instructors.", icon: <Handshake size={40} strokeWidth={1.75} /> }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  return (
    <Fragment>
      <Metadata title="Our History - The Learning Hub" />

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
              OUR JOURNEY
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
              A Global <span style={{ background: 'linear-gradient(to right, #818cf8, #c084fc, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Movement
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              style={{ fontSize: '1.2rem', color: '#cbd5e1', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}
            >
              A passion turned purpose. Discover how The Learning Hub grew from a small idea
              into a globally recognized educational platform.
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

          {/* SECTION 1: A PASSION TURNED PURPOSE (text) + FULL-WIDTH HISTORY VIDEO */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ background: 'white', borderRadius: '1.75rem', padding: '3rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)', border: '1px solid #e2e8f0', marginBottom: '6rem' }}
          >
            <h2 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#0f172a', marginBottom: '2rem', letterSpacing: '-0.5px' }}>
              A Passion Turned <span style={{ color: '#4f46e5' }}>Purpose</span>
            </h2>

            <div style={{ borderLeft: '4px solid #e0e7ff', paddingLeft: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
              <p style={{ fontSize: '1.25rem', color: '#475569', lineHeight: 1.8, margin: 0 }}>
                <strong style={{ color: '#0f172a' }}>The Learning Hub (TLH)</strong> was founded in <strong style={{ color: '#0f172a' }}>2018</strong> by <strong style={{ color: '#0f172a' }}>Nida Iqbal Shah</strong>.
                An engineer by profession, a certified STEM teacher trainer, and a UK-licensed educator.
              </p>
              <p style={{ fontSize: '1.25rem', color: '#475569', lineHeight: 1.8, margin: 0 }}>
                What began as a passion for meaningful, hands-on learning soon grew into a trusted platform
                serving students across the <strong style={{ color: '#0f172a' }}>MENA region and South Asia</strong>. We now reach families in the
                <strong style={{ color: '#0f172a' }}> UAE, Saudi Arabia, Qatar, Bahrain, Pakistan, India, Bangladesh,</strong> and beyond.
              </p>
              <p style={{ fontSize: '1.25rem', color: '#475569', lineHeight: 1.8, margin: 0 }}>
                In the early days, TLH began by teaching science and technology on a small scale.
                A team of dedicated educators and engineers was brought together, all sharing the same vision.
                Together, they transformed a small idea into a powerful learning platform.
              </p>
            </div>

            {/* FULL-WIDTH HISTORY VIDEO (same style as About Us — no crop, no controls) */}
            <div style={{ padding: '2.5rem', background: '#f8fafc', borderRadius: '1.5rem', display: 'flex', justifyContent: 'center' }}>
              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300 }}
                style={{
                  width: '100%',
                  borderRadius: '1rem',
                  overflow: 'hidden',
                  boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.15)',
                  border: '4px solid white',
                  background: '#0f172a',
                  display: 'flex',
                  justifyContent: 'center'
                }}
              >
                <video
                  src={video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  disablePictureInPicture
                  disableRemotePlayback
                  controls={false}
                  style={{
                    width: '100%',
                    height: 'auto',
                    maxHeight: '750px',
                    display: 'block',
                    objectFit: 'contain',
                    pointerEvents: 'none'
                  }}
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Second Story Block */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ background: 'white', borderRadius: '1.75rem', padding: '4rem 2rem', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0', marginBottom: '6rem' }}
          >
            <h2 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#0f172a', marginBottom: '2rem', textAlign: 'center', letterSpacing: '-0.5px' }}>
              A Community of <span style={{ color: '#db2777' }}>Future-Ready Learners</span>
            </h2>

            <div style={{ maxWidth: '850px', margin: '0 auto', textAlign: 'center' }}>
              <p style={{ fontSize: '1.3rem', color: '#475569', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                We are preparing students for a world led by innovation. A world where we need scientists,
                engineers, coders, and creators. We believe every child can succeed at their own pace,
                with the right guidance and tools.
              </p>
              <p style={{ fontSize: '1.3rem', color: '#475569', lineHeight: 1.8, marginBottom: '2rem' }}>
                Today, <strong style={{ color: '#0f172a' }}>TLH is more than a school.</strong> It’s a growing community of learners, families, and
                educators who believe in meaningful, modern education.
              </p>
              <p style={{ fontSize: '1.35rem', fontWeight: 600, color: '#4f46e5', marginBottom: '2.5rem' }}>
                Our story began with a single decision. Now, it’s a mission that reaches across borders
                and into the future.
              </p>

              <Link to={'/apply-now'} style={{ display: 'inline-block', padding: '1rem 3rem', borderRadius: '0.75rem', color: 'white', fontWeight: 'bold', fontSize: '1.125rem', background: 'linear-gradient(to right, #4f46e5, #db2777)', textDecoration: 'none', boxShadow: '0 10px 20px -5px rgba(79, 70, 229, 0.4)' }} className="hover:scale-105 transition-transform">
                APPLY NOW
              </Link>
            </div>
          </motion.div>

          {/* Why Choose Section */}
          <section style={{ paddingTop: '2rem' }}>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{ fontSize: '2.8rem', fontWeight: 900, color: '#0f172a', textAlign: 'center', marginBottom: '3rem', letterSpacing: '-0.5px' }}
            >
              Why The Learning Hub?
            </motion.h2>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}
            >
              {featured.map((feature) => (
                <motion.div
                  key={feature.id}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    show: { opacity: 1, y: 0 }
                  }}
                  whileHover={{ y: -10, boxShadow: '0 30px 60px -15px rgba(79, 70, 229, 0.2)' }}
                  style={{
                    background: 'white',
                    borderRadius: '1.75rem',
                    padding: '2.75rem 2.25rem',
                    boxShadow: '0 15px 40px -10px rgba(0,0,0,0.08)',
                    border: '1px solid #e2e8f0',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'box-shadow 0.3s ease'
                  }}
                >
                  {/* Top gradient accent bar */}
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '5px', background: 'linear-gradient(to right, #4f46e5, #db2777)' }} />

                  <div style={{
                    width: '70px',
                    height: '70px',
                    borderRadius: '1.25rem',
                    background: 'linear-gradient(135deg, #eef2ff 0%, #fce7f3 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#4f46e5',
                    marginBottom: '1.5rem'
                  }}>
                    {feature.icon}
                  </div>

                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>{feature.title}</h3>
                  <p style={{ color: '#475569', lineHeight: 1.8, fontSize: '1.08rem', fontWeight: 500, margin: 0 }}>{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </section>

        </div>
      </div>
    </Fragment>
  );
};

export default History;