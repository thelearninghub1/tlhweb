import React, { Fragment, useState, useEffect, useRef } from 'react';
import Select from "react-select";
import countries from "world-countries";
import ClientCard from '../About/ClientCard';
import { useDispatch, useSelector } from 'react-redux';
import { allStudentAction, clearErrors } from "../../actions/studentAction";
import { allFeedbackAction } from "../../actions/feedbackActions";
import { allCardAction } from "../../actions/cardActions";
import { toast } from 'react-toastify';
import { allPartnerAction } from "../../actions/techActions";
import Loader from '../layout/Loader/Loader.jsx';
import { allFeatureAction } from '../../actions/affilationAction';
import { createCallBackAction } from '../../actions/contactUsAction';
import { CONTACT_US_RESET } from '../../constants/contactUsContants';
import Metadata from '../layout/Metadata/Metadata.jsx';
import { useNavigate } from 'react-router-dom';
import { matchSorter } from "match-sorter";
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaGraduationCap, FaGlobe, FaLaptop, FaChartLine, FaHandsHelping } from 'react-icons/fa';

// Format countries for dropdown
const formattedCountries = countries.map((country) => ({
  value: country.cca2,
  label: `${country.name.common} (${country.cca2})`,
  flag: `https://flagcdn.com/w40/${country.cca2.toLowerCase()}.png`,
}));

const Apply = () => {
  const programs = [
    "Online schooling", 
    "One to One tutoring", 
    "O/A levels tuitions", 
    "Grade 9 and 10 Federal Board", 
    "Coding", 
    "Abacus Mathematics",
    "Ontario Secondary School Diploma"
  ];

  const navigate = useNavigate();

  // Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState(null);
  const [program, setProgram] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [WhatsAppNo, setWhatsAppNo] = useState("");
  const [companyName, setCompanyName] = useState(""); // Student Age
  const [message, setMessage] = useState(""); // Student Grade
  const [parentName, setParentName] = useState(""); // Student Name
  const [feedbackIndex, setFeedbackIndex] = useState(0);

  const [isInsightHovering, setIsInsightHovering] = useState(false);

  const insightScrollRef = useRef();

  const dispatch = useDispatch();
  const { error: FormError, success } = useSelector((state) => state.createContactUs);
  const { loading, error, feedbacks: allStudentFeedbacks } = useSelector((state) => state.allStudent);
  const { error: FeedError, feedbacks: allFeedbacks } = useSelector((state) => state.allFeedbacks);
  const { error: cardError, cards } = useSelector((state) => state.allCards);
  const { error: partnerError } = useSelector((state) => state.allPartners);
  const { error: featureError } = useSelector((state) => state.allAffiliation);

  // Auto Scroll Hook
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

  // Feedback Auto-Rotate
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
    myForm.set("message", message);
    myForm.set("companyName", companyName);
    myForm.set("parentName", parentName);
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
      setName(""); setEmail(""); setCountry(null); setPhoneNo(""); setProgram(""); setWhatsAppNo(""); setParentName(""); setCompanyName(""); setMessage("");
      navigate("/thank-you");
    }
    dispatch(allCardAction());
    dispatch(allPartnerAction());
    dispatch(allStudentAction());
    dispatch(allFeedbackAction());
    dispatch(allFeatureAction());
  }, [error, dispatch, FormError, FeedError, cardError, partnerError, featureError, success, navigate]);

  const inputClass = "w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300 outline-none transition-all focus:bg-white/15 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-400/30 text-base backdrop-blur-sm";

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <Fragment>
          <Metadata title="Apply Now - The Learning Hub" />

          {/* mt-180px keeps content below the fixed header */}
          <div style={{ minHeight: '100vh', background: '#f8fafc', position: 'relative', overflow: 'hidden', paddingTop: '3rem', paddingBottom: '5rem', marginTop: '180px' }}>
            
            {/* Changed maxWidth to 1400px and padding to 1.5rem to match Home.jsx exactly */}
            <div style={{ position: 'relative', maxWidth: '1400px', margin: '0 auto', padding: '0 1.5rem', zIndex: 20 }}>

              {/* ================= BIG FORM SECTION WITH VIDEO BACKGROUND ================= */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                style={{
                  position: 'relative',
                  borderRadius: '2.5rem',
                  overflow: 'hidden',
                  marginBottom: '5rem',
                  boxShadow: '0 40px 80px -20px rgba(15, 23, 42, 0.45)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  minHeight: '720px',
                  background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
                }}
              >
                {/* Video Background */}
                <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                  <iframe
                    src="https://youtube.com/embed/MqJJiP_x1IE?autoplay=1&mute=1&loop=1&playlist=MqJJiP_x1IE&controls=0&showinfo=0&modestbranding=1&playsinline=1&rel=0"
                    title="Background video"
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: '177.78vh',
                      height: '56.25vw',
                      minWidth: '100%',
                      minHeight: '100%',
                      transform: 'translate(-50%, -50%)',
                      border: 0,
                      pointerEvents: 'none',
                    }}
                    allow="autoplay; encrypted-media"
                    allowFullScreen={false}
                    tabIndex={-1}
                  />
                  {/* Dark gradient overlay so the form is readable */}
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(135deg, rgba(15,23,42,0.92) 0%, rgba(30,27,75,0.88) 55%, rgba(88,28,135,0.85) 100%)',
                  }} />
                  {/* Animated glow orbs on top of the video */}
                  <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.45, 0.25] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'absolute', top: '-10%', left: '-10%', width: '500px', height: '500px', background: 'rgba(99, 102, 241, 0.35)', borderRadius: '50%', filter: 'blur(120px)', pointerEvents: 'none' }} />
                  <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }} style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '600px', height: '600px', background: 'rgba(236, 72, 153, 0.3)', borderRadius: '50%', filter: 'blur(120px)', pointerEvents: 'none' }} />
                  {/* Grid texture */}
                  <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.7, pointerEvents: 'none' }} />
                </div>

                {/* Form content above the video */}
                <div style={{ position: 'relative', zIndex: 10, padding: '4rem 4rem 3.5rem 4rem' }}>
                  <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '0.5rem 1.5rem', borderRadius: '50px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#e0e7ff', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '2px', marginBottom: '1.5rem', backdropFilter: 'blur(10px)' }}
                    >
                      <FaGraduationCap color="#fbbf24" /> ADMISSION COUNSELING
                    </motion.div>
                    <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, color: 'white', marginBottom: '0.75rem', letterSpacing: '-0.5px' }}>
                      We are here to <span style={{ background: 'linear-gradient(to right, #818cf8, #c084fc, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>help</span>
                    </h2>
                    <p style={{ color: '#cbd5e1', fontSize: '1.1rem', fontWeight: 500, margin: 0 }}>
                      Speak with an Admission Counselor — fill the form and we'll reach out within 24 hours.
                    </p>
                  </div>

                  <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                      <input type="text" placeholder="Parent Name *" required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
                      <input type="email" placeholder="Email *" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                      <input type="tel" placeholder="Phone *" required value={phoneNo} onChange={(e) => setPhoneNo(e.target.value)} className={inputClass} />
                      <input type="text" placeholder="WhatsApp Number" value={WhatsAppNo} onChange={(e) => setWhatsAppNo(e.target.value)} className={inputClass} />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                      <input type="text" placeholder="Student Name *" required value={parentName} onChange={(e) => setParentName(e.target.value)} className={inputClass} />
                      <input type="text" placeholder="Student Age" value={companyName} onChange={(e) => setCompanyName(e.target.value)} className={inputClass} />
                    </div>

                    <input type="text" placeholder="Student Grade" value={message} onChange={(e) => setMessage(e.target.value)} className={inputClass} />

                    <select value={program} onChange={(e) => setProgram(e.target.value)} required className={inputClass} style={{ appearance: 'none' }}>
                      <option value="" style={{ color: '#0f172a' }}>-- Choose Program --</option>
                      {programs.map((prog, index) => (<option key={index} value={prog} style={{ color: '#0f172a' }}>{prog}</option>))}
                    </select>

                    <Select
                      options={formattedCountries}
                      value={country}
                      onChange={(selectedOption) => setCountry(selectedOption)}
                      placeholder="Select Country"
                      isSearchable={true}
                      styles={{
                        control: (base) => ({ ...base, padding: '6px', borderRadius: '0.75rem', borderColor: 'rgba(255,255,255,0.2)', backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(6px)' }),
                        singleValue: (base) => ({ ...base, color: 'white' }),
                        input: (base) => ({ ...base, color: 'white' }),
                        placeholder: (base) => ({ ...base, color: '#d1d5db' }),
                        menu: (base) => ({ ...base, zIndex: 9999 }),
                        option: (base, state) => ({ ...base, color: '#0f172a', backgroundColor: state.isFocused ? '#eef2ff' : 'white' }),
                      }}
                      getOptionLabel={(e) => (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', color: '#0f172a' }}>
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

                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" style={{ width: '100%', padding: '1.25rem', borderRadius: '0.75rem', color: 'white', fontWeight: 'bold', fontSize: '1.1rem', background: 'linear-gradient(to right, #4f46e5, #db2777)', border: 'none', cursor: 'pointer', marginTop: '1rem', boxShadow: '0 10px 30px -5px rgba(79, 70, 229, 0.6)', letterSpacing: '1px' }}>
                      REQUEST A CALL BACK
                    </motion.button>
                  </form>
                </div>
              </motion.div>

         
              {/* ================= TESTIMONIALS & STATS (matches Home) ================= */}
              <div style={{ marginBottom: '7rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                  <h2 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#0f172a', marginBottom: '1rem' }}>What Parents Say</h2>
                  <p style={{ fontSize: '1.2rem', fontWeight: 600, color: '#475569', margin: 0 }}>Hear from our global community</p>
                </div>

                {/* Big Feedback Card */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true }} 
                  transition={{ duration: 0.6 }} 
                  style={{ 
                    position: 'relative', 
                    background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)', 
                    padding: '5rem 4rem', 
                    borderRadius: '2.5rem', 
                    boxShadow: '0 40px 80px -20px rgba(0,0,0,0.4)', 
                    overflow: 'hidden', 
                    minHeight: '380px', 
                    display: 'flex', 
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '4rem'
                  }}
                >
                  <div style={{ position: 'absolute', top: '20px', left: '40px', fontSize: '220px', color: 'rgba(255,255,255,0.03)', fontFamily: 'serif', lineHeight: 1 }}>"</div>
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
                        <p style={{ fontSize: '1.8rem', fontStyle: 'italic', color: '#f8fafc', lineHeight: 1.8, marginBottom: '3rem', fontWeight: 500 }}>
                          "{allFeedbacks[feedbackIndex].description}"
                        </p>
                        
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem' }}>
                          <div style={{ 
                            width: '80px', 
                            height: '80px', 
                            borderRadius: '50%', 
                            background: 'linear-gradient(to bottom right, #818cf8, #db2777)', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center', 
                            fontWeight: 'bold', 
                            color: 'white', 
                            fontSize: '2rem', 
                            boxShadow: '0 10px 30px -5px rgba(219, 39, 119, 0.5)' 
                          }}>
                            {allFeedbacks[feedbackIndex].name.charAt(0)}
                          </div>
                          <div style={{ textAlign: 'left' }}>
                            <h4 style={{ fontWeight: 800, color: 'white', margin: 0, fontSize: '1.5rem' }}>{allFeedbacks[feedbackIndex].name}</h4>
                            <p style={{ color: '#a5b4fc', fontSize: '1.1rem', margin: 0, fontWeight: 500, marginTop: '0.2rem' }}>{allFeedbacks[feedbackIndex].title}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Client Cards Section */}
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
                      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '6px', background: 'linear-gradient(to right, #4f46e5, #db2777)' }} />
                      <div style={{ transform: 'scale(1.15)', marginBottom: '1.5rem', width: '100%' }}>
                        <ClientCard card={card} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* ================= SCHOOL INSIGHTS (Video Carousel — matches Home) ================= */}
              <div style={{ marginBottom: '7rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                  <h2 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#0f172a', marginBottom: '1rem' }}>School Insights</h2>
                  <p style={{ fontSize: '1.2rem', fontWeight: 600, color: '#475569', margin: 0 }}>Glimpses into our vibrant learning community</p>
                </div>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <button onClick={() => scrollLeft(insightScrollRef)} style={{ position: 'absolute', left: '-25px', zIndex: 10, width: '60px', height: '60px', borderRadius: '50%', background: '#4f46e5', border: 'none', boxShadow: '0 10px 25px rgba(79, 70, 229, 0.4)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', transition: 'all 0.2s' }}>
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
                  <button onClick={() => scrollRight(insightScrollRef)} style={{ position: 'absolute', right: '-25px', zIndex: 10, width: '60px', height: '60px', borderRadius: '50%', background: '#4f46e5', border: 'none', boxShadow: '0 10px 25px rgba(79, 70, 229, 0.4)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', transition: 'all 0.2s' }}>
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

export default Apply;