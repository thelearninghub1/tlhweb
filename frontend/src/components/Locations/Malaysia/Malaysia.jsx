import React, { Fragment, useState, useEffect, useRef } from 'react';
import Select from "react-select";
import countries from "world-countries";
import ClientCard from '../../About/ClientCard';
import PartnerCard from '../../Admission/PartnerCard';
import { useDispatch, useSelector } from 'react-redux';
import { allStudentAction, clearErrors } from "../../../actions/studentAction";
import Loader from '../../layout/Loader/Loader';
import { toast } from 'react-toastify';
import { allFeedbackAction } from "../../../actions/feedbackActions";
import { allCardAction } from "../../../actions/cardActions";
import { allPartnerAction } from "../../../actions/techActions";
import { allFeatureAction } from '../../../actions/affilationAction';
import { createCallBackAction } from '../../../actions/contactUsAction';
import { CONTACT_US_RESET } from '../../../constants/contactUsContants';
import Metadata from '../../layout/Metadata/Metadata';
import { useNavigate, Link } from 'react-router-dom';
import { matchSorter } from "match-sorter";
import { motion, AnimatePresence } from 'framer-motion';
import { AdmissionsSEO, RegionalSEO } from '../../seo';
import { FaArrowRight } from 'react-icons/fa';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

// Format countries for dropdown
const formattedCountries = countries.map((country) => ({
  value: country.cca2,
  label: `${country.name.common} (${country.cca2})`,
  flag: `https://flagcdn.com/w40/${country.cca2.toLowerCase()}.png`,
}));

const Malaysia = () => {
  const programs = ["Online schooling", "One to One tutoring", "O/A levels tuitions", "Grade 9 and 10 Federal Board", "Coding", "Abacus Mathematics"];

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState(null);
  const [program, setProgram] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [WhatsAppNo, setWhatsAppNo] = useState("");
  const [studentName, setStudentName] = useState("");
  const [studentAge, setStudentAge] = useState("");
  const [studentGrade, setStudentGrade] = useState("");
  const [feedbackIndex, setFeedbackIndex] = useState(0);

  const [isInsightHovering, setIsInsightHovering] = useState(false);
  const [isPartnerHovering, setIsPartnerHovering] = useState(false);

  const insightScrollRef = useRef();
  const partnerScrollRef = useRef();

  const dispatch = useDispatch();
  const { error: FormError, success } = useSelector((state) => state.createContactUs);
  const { loading, error, feedbacks: allStudentFeedbacks } = useSelector((state) => state.allStudent);
  const { error: FeedError, feedbacks: allFeedbacks } = useSelector((state) => state.allFeedbacks);
  const { error: cardError, cards } = useSelector((state) => state.allCards);
  const { error: partnerError, partners } = useSelector((state) => state.allPartners);
  const { error: featureError, afiliations } = useSelector((state) => state.allAffiliation);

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
  useAutoScroll(partnerScrollRef, isPartnerHovering);

  const scrollLeft = (ref) => ref.current?.scrollBy({ left: -400, behavior: "smooth" });
  const scrollRight = (ref) => ref.current?.scrollBy({ left: 400, behavior: "smooth" });

  useEffect(() => {
    const interval = setInterval(() => {
      setFeedbackIndex((prev) => allFeedbacks?.length ? (prev + 1) % allFeedbacks.length : 0);
    }, 5000);
    return () => clearInterval(interval);
  }, [allFeedbacks]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const myForm = new FormData();
    myForm.set("name", name);
    myForm.set("email", email);
    myForm.set("program", program);
    myForm.set("phoneNo", phoneNo);
    myForm.set("WhatsAppNo", WhatsAppNo);
    myForm.set("parentName", name);
    myForm.set("message", studentGrade);
    myForm.set("companyName", studentAge);
    myForm.set("country", country?.label ?? "");
    dispatch(createCallBackAction(myForm));
  };

  useEffect(() => {
    if (error || FeedError || cardError || partnerError || featureError || FormError) {
      toast.error(error || FeedError || cardError || partnerError || featureError || FormError);
      dispatch(clearErrors());
    }
    if (success) {
      toast.success(`Thank you. Our team will contact you soon!`);
      dispatch({ type: CONTACT_US_RESET });
      setName(""); setEmail(""); setCountry(null); setPhoneNo(""); setProgram(""); setWhatsAppNo("");
      setStudentName(""); setStudentAge(""); setStudentGrade("");
      navigate("/thank-you");
    }
    dispatch(allCardAction());
    dispatch(allFeatureAction());
    dispatch(allStudentAction());
    dispatch(allFeedbackAction());
    dispatch(allPartnerAction());
  }, [error, FormError, success, dispatch, FeedError, cardError, partnerError, featureError, navigate]);

  const inputClass = "w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-slate-800 placeholder-gray-400 outline-none transition-all focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100/50 text-sm";

  const featured = [
    { id: 1, title: "No Physical Barriers", description: "Learn from anywhere in Malaysia with fully online classes — quality education delivered right to your home.", icon: "🌍" },
    { id: 2, title: "Modern STEAM Curriculum", description: "Cutting-edge syllabus integrating Science, Technology, Engineering, Arts, and Mathematics to equip students for the future.", icon: "🚀" },
    { id: 3, title: "Continuous Assessment", description: "Structured evaluations to monitor student growth, ensuring steady academic improvement at every stage.", icon: "📈" },
    { id: 4, title: "Parent-Teacher Collaboration", description: "Parents stay informed through regular updates, progress tracking, and direct communication with instructors.", icon: "🤝" }
  ];

  // Malaysia flag colors
  const myRed = "#CC0001";
  const myRedDark = "#8B0000";
  const myBlue = "#010066";
  const myYellow = "#FFCC00";
  const myWhite = "#FFFFFF";

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <Fragment>
          <AdmissionsSEO region="malaysia" />
          <RegionalSEO country="malaysia" city="Kuala Lumpur" />
          <Metadata title="Malaysia - The Learning Hub" />

          <div style={{ minHeight: '100vh', background: '#f8fafc', position: 'relative', overflow: 'hidden' }}>

            {/* ================= BACKGROUND ANIMATED ORBS (MALAYSIA RED/BLUE/YELLOW) ================= */}
            <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'absolute', top: '-10%', left: '-10%', width: '500px', height: '500px', background: 'rgba(204, 0, 1, 0.15)', borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }} />
            <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }} style={{ position: 'absolute', bottom: '10%', right: '-10%', width: '600px', height: '600px', background: 'rgba(1, 0, 102, 0.15)', borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }} />
            <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.3, 0.15] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }} style={{ position: 'absolute', top: '40%', left: '40%', width: '400px', height: '400px', background: 'rgba(255, 204, 0, 0.12)', borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }} />

            {/* ================= HERO BANNER ================= */}
            {/* ADDED marginTop: '145px' to clear the fixed header */}
            <div style={{ position: 'relative', background: `linear-gradient(135deg, ${myBlue} 0%, #1a1a8c 30%, ${myRed} 100%)`, padding: '6rem 1rem 8rem 1rem', marginTop: '145px', minHeight: '70vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.8 }} />

              {/* Animated horizontal stripes — echoing Malaysia flag's red/white stripes */}
              {[...Array(7)].map((_, i) => (
                <motion.div
                  key={`stripe-${i}`}
                  animate={{ opacity: [0.04, 0.1, 0.04] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: `${10 + (i * 11)}%`,
                    height: '14px',
                    background: i % 2 === 0 ? 'rgba(255,255,255,0.4)' : 'rgba(204,0,1,0.5)',
                    pointerEvents: 'none'
                  }}
                />
              ))}

              {/* Yellow glow ring — echoing the crescent & star */}
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.08, 0.18, 0.08] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '700px', height: '700px', borderRadius: '50%', border: '2px solid rgba(255, 204, 0, 0.35)', pointerEvents: 'none' }}
              />

              {/* Floating Malaysia Flags around the banner */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, (i % 2 === 0 ? 10 : -10), 0],
                    opacity: [0.15, 0.3, 0.15]
                  }}
                  transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                  style={{
                    position: 'absolute',
                    top: `${15 + (i * 12)}%`,
                    left: i < 3 ? `${5 + (i * 10)}%` : 'auto',
                    right: i >= 3 ? `${5 + ((i - 3) * 10)}%` : 'auto',
                    zIndex: 0,
                    pointerEvents: 'none'
                  }}
                  className="hidden md:block"
                >
                  <img
                    src="https://flagcdn.com/w160/my.png"
                    alt="Malaysia Flag"
                    style={{
                      width: '80px',
                      borderRadius: '4px',
                      boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
                      transform: 'perspective(500px) rotateY(-15deg)'
                    }}
                  />
                </motion.div>
              ))}

              <div style={{ position: 'relative', maxWidth: '900px', margin: '0 auto', textAlign: 'center', zIndex: 10 }}>

                {/* MASSIVE MALAYSIA FLAG CENTERED */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                  style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}
                >
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', inset: -20, background: `linear-gradient(to right, ${myRed}, ${myWhite}, ${myBlue}, ${myYellow})`, filter: 'blur(40px)', opacity: 0.55, borderRadius: '50%' }} />
                    <img
                      src="https://flagcdn.com/w320/my.png"
                      alt="Malaysia Flag"
                      style={{ width: '100%', maxWidth: '300px', borderRadius: '1rem', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', border: '4px solid rgba(255,255,255,0.15)', position: 'relative', zIndex: 2 }}
                    />
                  </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ display: 'inline-block', padding: '0.5rem 1.5rem', borderRadius: '50px', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255, 204, 0, 0.4)', color: '#FFE066', fontSize: '0.9rem', fontWeight: 600, letterSpacing: '2px', marginBottom: '2rem', backdropFilter: 'blur(10px)' }}>
                  GLOBAL LEARNING
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  style={{ fontSize: 'clamp(2.5rem, 7vw, 4.5rem)', fontWeight: 900, color: 'white', lineHeight: 1.15, marginBottom: '1.5rem' }}
                >
                  Learning in <span style={{ background: 'linear-gradient(to right, #fca5a5, #fde047, #93c5fd)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Malaysia</span>
                </motion.h1>

                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} style={{ fontSize: '1.15rem', color: '#ffe0e0', maxWidth: '750px', margin: '0 auto 3rem auto', lineHeight: 1.7 }}>
                  Enroll your child for Session 2026-27 and become part of The Learning Hub community in Malaysia.
                </motion.p>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => navigate('/apply-now')} style={{ padding: '1rem 2.5rem', borderRadius: '50px', background: `linear-gradient(to right, ${myBlue}, ${myRed})`, color: 'white', fontWeight: 'bold', fontSize: '1.1rem', border: 'none', cursor: 'pointer', boxShadow: '0 10px 30px -5px rgba(1, 0, 102, 0.6)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    Apply Now <FaArrowRight />
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => document.getElementById('programs-section').scrollIntoView({ behavior: 'smooth' })} style={{ padding: '1rem 2.5rem', borderRadius: '50px', background: 'rgba(255,255,255,0.12)', color: 'white', fontWeight: 'bold', fontSize: '1.1rem', border: '1px solid rgba(255,255,255,0.25)', cursor: 'pointer', backdropFilter: 'blur(10px)' }}>
                    Explore Programs
                  </motion.button>
                </motion.div>
              </div>

              <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0, lineHeight: 0, zIndex: 10 }}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" style={{ display: 'block', width: '100%', height: 'auto' }}>
                  <path fill="#f8fafc" fillOpacity="1" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
                </svg>
              </div>
            </div>

            {/* ================= MAIN CONTENT ================= */}
            <div style={{ position: 'relative', maxWidth: '1400px', margin: '-4rem auto 0 auto', padding: '0 1.5rem 5rem 1.5rem', zIndex: 20 }}>

              {/* TOP SECTION: FORM & CONTENT */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'stretch', marginBottom: '6rem' }}>

                <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ flex: '1 1 500px', display: 'flex', flexDirection: 'column' }}>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                    <img src="https://flagcdn.com/w80/my.png" alt="Malaysia" width="40" style={{ borderRadius: '4px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                    <h2 style={{
                      fontSize: '2.8rem',
                      fontWeight: 900,
                      margin: 0,
                      background: `linear-gradient(to right, ${myRed} 33%, ${myYellow} 33% 66%, ${myBlue} 66%)`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      letterSpacing: '-0.5px'
                    }}>
                      Learning That Inspires
                    </h2>
                  </div>

                  <p style={{ fontSize: '1.15rem', color: '#1e293b', lineHeight: 1.8, marginBottom: '1.5rem', fontWeight: 600 }}>
                    At TLH, we believe that learning should feel like an adventure. It should spark curiosity and build confidence. That's why our programs are designed to be interactive, creative, and future-focused.
                  </p>

                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem' }}>We offer:</h3>

                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem', paddingLeft: 0, listStyle: 'none' }}>
                    {["Certified online schooling", "Personalized tutoring", "Live study support and exam preparation", "Hands-on STEAM programs"].map((item, i) => (
                      <li key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#FFF4CC', color: myBlue, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', fontWeight: 'bold' }}>✓</div>
                        <span style={{ color: '#0f172a', fontWeight: 700, fontSize: '1.1rem' }}>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div style={{ flex: 1, borderRadius: '1.5rem', overflow: 'hidden', boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)', border: '6px solid white', background: '#0f172a', minHeight: '320px' }}>
                    <iframe src="https://youtube.com/embed/MqJJiP_x1IE" title="YouTube video player" style={{ width: '100%', height: '100%', border: 0, display: 'block' }} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
                  </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} style={{ flex: '1 1 400px', background: 'white', borderRadius: '1.75rem', padding: '2.5rem', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)', border: '1px solid #e2e8f0' }}>
                  <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <img src="https://flagcdn.com/w40/my.png" alt="Malaysia" width="24" style={{ borderRadius: '2px' }} />
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: myBlue, letterSpacing: '1px' }}>MALAYSIA OFFICE</span>
                    </div>
                    <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>We are here to help</h3>
                    <p style={{ color: '#64748b', fontSize: '1rem' }}>Speak with an Admission Counselor</p>
                  </div>

                  <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={handleSubmit}>
                    <input type="text" placeholder="Parent Name *" required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
                    <input type="email" placeholder="Email *" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
                    <input type="tel" placeholder="Phone *" required value={phoneNo} onChange={(e) => setPhoneNo(e.target.value)} className={inputClass} />
                    <input type="text" placeholder="WhatsApp Number" value={WhatsAppNo} onChange={(e) => setWhatsAppNo(e.target.value)} className={inputClass} />

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <input type="text" placeholder="Student Name *" required value={studentName} onChange={(e) => setStudentName(e.target.value)} className={inputClass} />
                      <input type="text" placeholder="Student Age" value={studentAge} onChange={(e) => setStudentAge(e.target.value)} className={inputClass} />
                    </div>

                    <input type="text" placeholder="Student Grade" value={studentGrade} onChange={(e) => setStudentGrade(e.target.value)} className={inputClass} />

                    <select value={program} onChange={(e) => setProgram(e.target.value)} required className={inputClass}>
                      <option value="">-- Choose Program --</option>
                      {programs.map((prog, index) => (<option key={index} value={prog}>{prog}</option>))}
                    </select>

                    <Select
                      options={formattedCountries}
                      value={country}
                      onChange={(selectedOption) => setCountry(selectedOption)}
                      placeholder="Select Country"
                      isSearchable={true}
                      styles={{
                        control: (base) => ({ ...base, padding: '2px', borderRadius: '0.75rem', borderColor: '#e5e7eb', backgroundColor: '#f9fafb' }),
                        menu: (base) => ({ ...base, zIndex: 9999 })
                      }}
                      getOptionLabel={(e) => (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <img src={e.flag} alt="" width="20px" />
                          {e.label}
                        </div>
                      )}
                      getOptionValue={(e) => e.value}
                      filterOption={(option, rawInput) => {
                        const input = rawInput.toLowerCase();
                        const name = option.data.label.toLowerCase();
                        const code = option.data.value.toLowerCase();
                        return name.includes(input) || code.includes(input) || matchSorter([name], input).length > 0;
                      }}
                    />

                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" style={{ width: '100%', padding: '1rem', borderRadius: '0.75rem', color: 'white', fontWeight: 'bold', fontSize: '1rem', background: `linear-gradient(to right, ${myBlue}, ${myRed})`, border: 'none', cursor: 'pointer', marginTop: '0.5rem', boxShadow: '0 10px 20px -5px rgba(1, 0, 102, 0.4)' }}>
                      REQUEST A CALL BACK
                    </motion.button>
                  </form>
                </motion.div>
              </div>

              {/* SECTION: PROGRAMS */}
              <div id="programs-section" style={{ marginBottom: '6rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                  <h2 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#0f172a', marginBottom: '1rem', letterSpacing: '-0.5px' }}>Explore Our Programs</h2>
                  <p style={{ fontSize: '1.2rem', fontWeight: 600, color: '#475569', margin: 0 }}>Tailored educational paths for every learner</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '3rem' }}>
                  {afiliations && afiliations.map((feature, i) => (
                    <motion.div
                      key={feature._id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      whileHover={{ y: -10, boxShadow: '0 30px 60px -15px rgba(1, 0, 102, 0.25)' }}
                      style={{
                        background: 'white',
                        borderRadius: '1.75rem',
                        overflow: 'hidden',
                        boxShadow: '0 15px 40px -10px rgba(0,0,0,0.08)',
                        border: '1px solid #e2e8f0',
                        display: 'flex',
                        flexDirection: 'column'
                      }}
                    >
                      <div style={{ height: '280px', overflow: 'hidden', position: 'relative' }}>
                        <img
                          src={feature.avatar.url}
                          alt={feature.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                          className="hover:scale-110"
                        />
                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,23,42,0.6) 0%, transparent 50%)' }} />
                      </div>
                      <div style={{ padding: '2.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>{feature.title}</h3>
                        <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.75, marginBottom: '1.75rem', flex: 1, display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{feature.description}</p>
                        <Link to="/apply-now" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', color: myBlue, fontWeight: 700, textDecoration: 'none', fontSize: '1.1rem', padding: '0.6rem 1.2rem', borderRadius: '50px', background: '#FFF4CC', alignSelf: 'flex-start', transition: 'all 0.3s' }}>
                          Enquire Now <FaArrowRight size={14} />
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* SECTION: SCHOOL INSIGHTS */}
              <div style={{ marginBottom: '6rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                  <h2 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#0f172a', marginBottom: '1rem' }}>School Insights</h2>
                  <p style={{ fontSize: '1.2rem', fontWeight: 600, color: '#475569', margin: 0 }}>Glimpses into our vibrant learning community</p>
                </div>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <button onClick={() => scrollLeft(insightScrollRef)} style={{ position: 'absolute', left: '-25px', zIndex: 10, width: '60px', height: '60px', borderRadius: '50%', background: myBlue, border: 'none', boxShadow: '0 10px 25px rgba(1, 0, 102, 0.4)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', transition: 'all 0.2s' }}>
                    <FiChevronLeft size={28} />
                  </button>
                  <div ref={insightScrollRef} onMouseEnter={() => setIsInsightHovering(true)} onMouseLeave={() => setIsInsightHovering(false)} style={{ display: 'flex', gap: '2rem', overflowX: 'auto', padding: '1.5rem 0.5rem', scrollBehavior: 'smooth', msOverflowStyle: 'none', scrollbarWidth: 'none' }} className="hide-scrollbar">
                    {allStudentFeedbacks && allStudentFeedbacks.map((vid) => (
                      <motion.div
                        key={vid._id}
                        whileHover={{ scale: 1.02 }}
                        style={{ flexShrink: 0, borderRadius: '1.5rem', overflow: 'hidden', boxShadow: '0 20px 40px -10px rgba(0,0,0,0.15)', border: '6px solid white', background: 'white' }}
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
                  <button onClick={() => scrollRight(insightScrollRef)} style={{ position: 'absolute', right: '-25px', zIndex: 10, width: '60px', height: '60px', borderRadius: '50%', background: myBlue, border: 'none', boxShadow: '0 10px 25px rgba(1, 0, 102, 0.4)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', transition: 'all 0.2s' }}>
                    <FiChevronRight size={28} />
                  </button>
                </div>
              </div>

              {/* SECTION: TESTIMONIALS */}
              <div style={{ marginBottom: '7rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                  <h2 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#0f172a', marginBottom: '1rem' }}>What Parents Say</h2>
                  <p style={{ fontSize: '1.2rem', fontWeight: 600, color: '#475569', margin: 0 }}>Hear from our global community</p>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  style={{
                    position: 'relative',
                    background: `linear-gradient(135deg, ${myBlue} 0%, ${myRed} 100%)`,
                    padding: '5rem 4rem',
                    borderRadius: '2.5rem',
                    boxShadow: '0 40px 80px -20px rgba(0,0,0,0.4)',
                    overflow: 'hidden',
                    minHeight: '380px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <div style={{ position: 'absolute', top: '20px', left: '40px', fontSize: '220px', color: 'rgba(255,255,255,0.04)', fontFamily: 'serif', lineHeight: 1 }}>"</div>
                  <div style={{ position: 'absolute', top: '30px', right: '40px', fontSize: '40px', color: myYellow, opacity: 0.6 }}>★</div>
                  <div style={{ position: 'absolute', bottom: '-100px', right: '-50px', width: '400px', height: '400px', background: 'rgba(255, 204, 0, 0.12)', borderRadius: '50%', filter: 'blur(100px)' }} />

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
                        <p style={{ fontSize: '1.8rem', fontStyle: 'italic', color: '#f8fafc', lineHeight: 1.8, marginBottom: '3rem', fontWeight: 500 }}>
                          "{allFeedbacks[feedbackIndex].description}"
                        </p>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem' }}>
                          <div style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '50%',
                            background: `linear-gradient(to bottom right, ${myYellow}, ${myWhite})`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 'bold',
                            color: myBlue,
                            fontSize: '2rem',
                            boxShadow: '0 10px 30px -5px rgba(1, 0, 102, 0.5)'
                          }}>
                            {allFeedbacks[feedbackIndex].name.charAt(0)}
                          </div>
                          <div style={{ textAlign: 'left' }}>
                            <h4 style={{ fontWeight: 800, color: 'white', margin: 0, fontSize: '1.5rem' }}>{allFeedbacks[feedbackIndex].name}</h4>
                            <p style={{ color: '#FFE066', fontSize: '1.1rem', margin: 0, fontWeight: 500, marginTop: '0.2rem' }}>{allFeedbacks[feedbackIndex].title}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* SECTION: GLOBAL IMPACT CARDS */}
              <div style={{ marginBottom: '7rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                  <h2 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#0f172a', marginBottom: '1rem' }}>Our Global Impact</h2>
                  <p style={{ fontSize: '1.2rem', fontWeight: 600, color: '#475569', margin: 0 }}>Numbers that speak for themselves</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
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
                        borderRadius: '2rem',
                        padding: '3rem 2rem',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        boxShadow: '0 15px 35px -10px rgba(0,0,0,0.05)',
                        border: '1px solid #f1f5f9',
                        position: 'relative',
                        overflow: 'hidden'
                      }}
                    >
                      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '6px', background: `linear-gradient(to right, ${myBlue}, ${myRed})` }} />
                      <div style={{ transform: 'scale(1.15)', marginBottom: '1.5rem' }}>
                        <ClientCard card={card} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* SECTION: PARTNERS */}
              <div style={{ marginBottom: '6rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                  <h2 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#0f172a', marginBottom: '1rem' }}>Technology Partners</h2>
                  <p style={{ fontSize: '1.2rem', fontWeight: 600, color: '#475569', margin: 0 }}>Collaborating with world-class tech providers.</p>
                </div>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <button onClick={() => scrollLeft(partnerScrollRef)} style={{ position: 'absolute', left: '-25px', zIndex: 10, width: '60px', height: '60px', borderRadius: '50%', background: myBlue, border: 'none', boxShadow: '0 10px 25px rgba(1, 0, 102, 0.4)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', transition: 'all 0.2s' }}>
                    <FiChevronLeft size={28} />
                  </button>
                  <div ref={partnerScrollRef} onMouseEnter={() => setIsPartnerHovering(true)} onMouseLeave={() => setIsPartnerHovering(false)} style={{ display: 'flex', gap: '2rem', overflowX: 'auto', padding: '1.5rem 0.5rem', scrollBehavior: 'smooth', msOverflowStyle: 'none', scrollbarWidth: 'none' }} className="hide-scrollbar">
                    {partners && partners.map((member) => (
                      <div key={member._id} style={{ minWidth: '280px', height: '160px', flexShrink: 0, background: 'white', borderRadius: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px -5px rgba(0,0,0,0.05)', border: '1px solid #f1f5f9', padding: '1.5rem', transition: 'transform 0.3s' }}>
                        <PartnerCard member={member} />
                      </div>
                    ))}
                  </div>
                  <button onClick={() => scrollRight(partnerScrollRef)} style={{ position: 'absolute', right: '-25px', zIndex: 10, width: '60px', height: '60px', borderRadius: '50%', background: myBlue, border: 'none', boxShadow: '0 10px 25px rgba(1, 0, 102, 0.4)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', transition: 'all 0.2s' }}>
                    <FiChevronRight size={28} />
                  </button>
                </div>
              </div>

              {/* SECTION: WHY CHOOSE */}
              <section style={{ marginBottom: '6rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                  <h2 style={{ fontSize: '2.8rem', fontWeight: 900, marginBottom: '1rem', marginTop: 0, background: `linear-gradient(to right, ${myBlue} 0%, ${myRed} 55%, ${myYellow} 100%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: myBlue, letterSpacing: '-0.5px' }}>
                    Why The Learning Hub?
                  </h2>
                  <p style={{ color: '#475569', fontSize: '1.2rem', fontWeight: 600, margin: 0 }}>Discover what makes us different.</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
                  {featured.map((feature, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -10, boxShadow: '0 30px 60px -15px rgba(1, 0, 102, 0.2)' }} style={{ background: 'white', padding: '2.75rem 2.25rem', borderRadius: '1.75rem', boxShadow: '0 15px 40px -10px rgba(0,0,0,0.08)', border: '1px solid #e2e8f0', position: 'relative', overflow: 'hidden' }}>
                      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '5px', background: `linear-gradient(to right, ${myBlue}, ${myRed})` }} />
                      <div style={{ width: '70px', height: '70px', borderRadius: '1.25rem', background: 'linear-gradient(135deg, #FFF4CC 0%, #ffe0e0 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', color: myBlue, marginBottom: '1.5rem' }}>{feature.icon}</div>
                      <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>{feature.title}</h3>
                      <p style={{ color: '#475569', lineHeight: 1.8, fontSize: '1.08rem', fontWeight: 500, margin: 0 }}>{feature.description}</p>
                    </motion.div>
                  ))}
                </div>
              </section>

            </div>
          </div>
        </Fragment>
      )}
    </Fragment>
  );
};

export default Malaysia;