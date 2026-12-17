import React, { Fragment, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from 'react-toastify';
import { createCareerAction, clearErrors } from "../../../actions/careerAction";
import { CAREER_SUBMIT_RESET } from "../../../constants/careerConstants";
import Loader from "../../layout/Loader/Loader";
import Metadata from "../../layout/Metadata/Metadata";
import { motion, AnimatePresence } from 'framer-motion';
import { FaBriefcase, FaGraduationCap, FaFileUpload } from "react-icons/fa";
import logo from "../../../assets/logo.png";

const Career = () => {
  const dispatch = useDispatch();
  const { loading, error, success, message } = useSelector((state) => state.careerCareer);

  const [form, setForm] = useState({
    name: '',
    email: '',
    country: '',
    applyFor: '',
    message: ''
  });

  const [cv, setCv] = useState(null);
  const [certificates, setCertificates] = useState([]);
  const [sent, setSent] = useState(false);

  const cvInputRef = useRef();
  const certificatesInputRef = useRef();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (name === 'cv') {
      setCv(files[0]);
    } else if (name === 'certificates') {
      setCertificates(Array.from(files));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      formData.append(key, value);
    });

    if (cv) formData.append('cv', cv);
    certificates.forEach(file => formData.append('certificates', file));

    dispatch(createCareerAction(formData));
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearErrors());
    }

    if (success) {
      toast.success(message);
      setSent(true);
      setTimeout(() => setSent(false), 4000);
      dispatch({ type: CAREER_SUBMIT_RESET });

      setForm({ name: '', email: '', country: '', applyFor: '', message: '' });
      setCv(null);
      setCertificates([]);

      if (cvInputRef.current) cvInputRef.current.value = '';
      if (certificatesInputRef.current) certificatesInputRef.current.value = '';
    }
  }, [error, success, message, dispatch]);

  const inputClass =
    "w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 text-slate-800 placeholder-gray-400 outline-none transition-all focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100/50 text-base";

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <Fragment>
          <Metadata title="Career At TLH - The Learning Hub" />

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

              {/* Floating Icons */}
              <motion.div animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'absolute', top: '20%', left: '10%', opacity: 0.1 }} className="text-white hidden md:block"><FaBriefcase size={110} /></motion.div>
              <motion.div animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'absolute', bottom: '20%', right: '10%', opacity: 0.1 }} className="text-white hidden md:block"><FaGraduationCap size={110} /></motion.div>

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

              {/* Hero Content — tighter spacing, larger text */}
              <div style={{ position: 'relative', maxWidth: '1100px', margin: '0 auto', textAlign: 'center', zIndex: 10 }}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  style={{ display: 'inline-block', padding: '0.45rem 1.4rem', borderRadius: '50px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#e0e7ff', fontSize: '0.95rem', fontWeight: 600, letterSpacing: '1.5px', marginBottom: '1rem', backdropFilter: 'blur(10px)' }}
                >
                  JOIN OUR TEAM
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
                  Shape the Future <span style={{ background: 'linear-gradient(to right, #818cf8, #c084fc, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    With Us
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  style={{ fontSize: '1.2rem', color: '#cbd5e1', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}
                >
                  We are always looking for passionate educators and innovators.
                  Apply below to start your journey with The Learning Hub.
                </motion.p>
              </div>

              <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0, lineHeight: 0, zIndex: 10 }}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" style={{ display: 'block', width: '100%', height: 'auto' }}>
                  <path fill="#f8fafc" fillOpacity="1" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
                </svg>
              </div>
            </div>

            {/* ================= MAIN CONTENT ================= */}
            <div style={{ position: 'relative', maxWidth: '1200px', margin: '-4rem auto 0 auto', padding: '0 1.5rem 5rem 1.5rem', zIndex: 20 }}>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                style={{ background: 'white', borderRadius: '1.75rem', padding: '3rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)', border: '1px solid #e2e8f0' }}
              >
                <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#0f172a', marginBottom: '2rem', textAlign: 'center' }}>Application Form</h2>

                <AnimatePresence>
                  {sent && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, mb: 0 }}
                      animate={{ opacity: 1, height: 'auto', mb: 24 }}
                      exit={{ opacity: 0, height: 0, mb: 0 }}
                      style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', color: '#047857', padding: '1rem', borderRadius: '0.75rem', fontSize: '0.95rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                      <span style={{ fontSize: '1.25rem' }}>✅</span> Application submitted successfully. We will review it soon!
                    </motion.div>
                  )}
                </AnimatePresence>

                <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={handleSubmit}>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                    <input
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className={inputClass}
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                    <input
                      type="text"
                      name="applyFor"
                      placeholder="Position Applying For"
                      required
                      value={form.applyFor}
                      onChange={handleChange}
                      className={inputClass}
                    />
                    <input
                      type="text"
                      name="country"
                      placeholder="Country"
                      required
                      value={form.country}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <textarea
                    name="message"
                    placeholder="Additional Information / Cover Letter ..."
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    className={inputClass + " resize-none"}
                  />

                  {/* File Upload Zones */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '0.5rem' }}>

                    {/* CV Upload Zone */}
                    <div
                      onClick={() => cvInputRef.current.click()}
                      style={{ background: '#f8fafc', border: '2px dashed #cbd5e1', borderRadius: '1rem', padding: '2rem 1.5rem', textAlign: 'center', cursor: 'pointer', transition: 'all 0.2s' }}
                      className="hover:border-indigo-400 hover:bg-indigo-50/30"
                    >
                      <FaFileUpload style={{ fontSize: '2.5rem', color: '#6366f1', margin: '0 auto 1rem auto' }} />
                      <label style={{ display: 'block', fontSize: '1.05rem', fontWeight: 600, color: '#334155', marginBottom: '0.5rem' }}>
                        Upload Your CV
                      </label>
                      <p style={{ fontSize: '0.85rem', color: '#64748b' }}>PDF, DOC, DOCX (Max 5MB)</p>
                      <input
                        type="file"
                        name="cv"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        ref={cvInputRef}
                        required
                        style={{ display: 'none' }}
                      />
                      {cv && <p style={{ fontSize: '0.9rem', color: '#4f46e5', marginTop: '1rem', fontWeight: 600 }}>✓ {cv.name}</p>}
                    </div>

                    {/* Certificates Upload Zone */}
                    <div
                      onClick={() => certificatesInputRef.current.click()}
                      style={{ background: '#f8fafc', border: '2px dashed #cbd5e1', borderRadius: '1rem', padding: '2rem 1.5rem', textAlign: 'center', cursor: 'pointer', transition: 'all 0.2s' }}
                      className="hover:border-pink-400 hover:bg-pink-50/30"
                    >
                      <FaFileUpload style={{ fontSize: '2.5rem', color: '#d946ef', margin: '0 auto 1rem auto' }} />
                      <label style={{ display: 'block', fontSize: '1.05rem', fontWeight: 600, color: '#334155', marginBottom: '0.5rem' }}>
                        Certificates
                      </label>
                      <p style={{ fontSize: '0.85rem', color: '#64748b' }}>PDF, JPG, PNG</p>
                      <input
                        type="file"
                        name="certificates"
                        accept=".pdf,.jpg,.png"
                        multiple
                        onChange={handleFileChange}
                        ref={certificatesInputRef}
                        style={{ display: 'none' }}
                      />
                      {certificates.length > 0 && <p style={{ fontSize: '0.9rem', color: '#d946ef', marginTop: '1rem', fontWeight: 600 }}>✓ {certificates.length} file(s) selected</p>}
                    </div>

                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    style={{ width: '100%', padding: '1.2rem', borderRadius: '0.75rem', color: 'white', fontWeight: 'bold', fontSize: '1.2rem', cursor: 'pointer', border: 'none', background: 'linear-gradient(to right, #4f46e5, #db2777)', boxShadow: '0 10px 20px -5px rgba(79, 70, 229, 0.4)', marginTop: '1rem' }}
                    className="hover:shadow-lg transition-all"
                  >
                    Submit Application
                  </motion.button>
                </form>
              </motion.div>

            </div>
          </div>
        </Fragment>
      )}
    </Fragment>
  );
};

export default Career;