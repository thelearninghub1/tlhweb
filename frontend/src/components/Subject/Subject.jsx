import React, { Fragment, useEffect, useState } from 'react';
import Pagination from 'react-js-pagination';
import SubjectCard from './SubjectCard.jsx';
import { useSelector, useDispatch } from 'react-redux';
import { allProjectsAction, clearErrors } from '../../actions/subjectActions';
import { toast } from 'react-toastify';
import Loader from '../layout/Loader/Loader.jsx';
import Metadata from '../layout/Metadata/Metadata.jsx';
import { motion } from 'framer-motion';
import { FaBookOpen } from 'react-icons/fa';
import logo from '../../assets/logo.png';

const Subject = () => {
  const dispatch = useDispatch();
  const { loading, error, subjects, resultPerPage, subjectsCount } = useSelector((state) => state.allSub);

  const [currentPage, setCurrentPage] = useState(1);
  const [grade, setGrade] = useState('');

  const categories = [
    'Foundation Stage 1', 'Foundation Stage 2', 'Foundation Stage 3',
    'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6',
    'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11',
  ];

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearErrors());
    }
    if (grade) {
      dispatch(allProjectsAction(currentPage, grade));
    }
  }, [error, dispatch, currentPage, grade]);

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <Fragment>
          <Metadata title={`Subject Summary - The Learning Hub`} />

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

              <motion.div animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'absolute', top: '20%', left: '10%', opacity: 0.1 }} className="text-white hidden md:block">
                <FaBookOpen size={110} />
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
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ display: 'inline-block', padding: '0.45rem 1.4rem', borderRadius: '50px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#e0e7ff', fontSize: '0.95rem', fontWeight: 600, letterSpacing: '1.5px', marginBottom: '1rem', backdropFilter: 'blur(10px)' }}>
                  CURRICULUM OVERVIEW
                </motion.div>

                <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)', fontWeight: 900, color: 'white', lineHeight: 1.15, marginBottom: '0.9rem', whiteSpace: 'nowrap' }}>
                  Subject <span style={{ background: 'linear-gradient(to right, #818cf8, #c084fc, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Summary
                  </span>
                </motion.h1>

                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} style={{ fontSize: '1.2rem', color: '#cbd5e1', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}>
                  Select a grade level below to explore the comprehensive curriculum and subjects offered.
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

              {/* Filter Buttons */}
              <div style={{
                display: 'flex',
                overflowX: 'auto',
                gap: '0.75rem',
                paddingBottom: '1rem',
                scrollbarWidth: 'none',
                marginBottom: '3rem',
                background: 'white',
                padding: '1.5rem',
                borderRadius: '1.75rem',
                boxShadow: '0 15px 40px -10px rgba(0,0,0,0.08)',
                border: '1px solid #e2e8f0'
              }} className="hide-scrollbar">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setGrade(cat);
                      setCurrentPage(1);
                    }}
                    style={{
                      padding: '0.9rem 1.6rem',
                      borderRadius: '50px',
                      whiteSpace: 'nowrap',
                      fontWeight: 700,
                      fontSize: '1rem',
                      cursor: 'pointer',
                      border: 'none',
                      transition: 'all 0.2s',
                      background: grade === cat ? 'linear-gradient(to right, #4f46e5, #db2777)' : '#f1f5f9',
                      color: grade === cat ? 'white' : '#475569',
                      boxShadow: grade === cat ? '0 10px 20px -5px rgba(79, 70, 229, 0.5)' : 'none'
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Subjects Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
                {grade && subjects && subjects.length > 0 ? (
                  subjects.map((subject) => (
                    <SubjectCard subject={subject} key={subject._id} />
                  ))
                ) : !grade ? (
                  <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 0', color: '#64748b' }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Please select a grade to view subjects.</h3>
                  </div>
                ) : (
                  <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 0', color: '#64748b' }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 600 }}>No subjects found for this grade.</h3>
                  </div>
                )}
              </div>

              {/* Pagination */}
              {grade && subjects && subjects.length > 0 && subjectsCount > resultPerPage && (
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <Pagination
                    activePage={currentPage}
                    onChange={(e) => setCurrentPage(e)}
                    itemsCountPerPage={resultPerPage}
                    totalItemsCount={subjectsCount}
                    nextPageText={'Next'}
                    firstPageText={'1st'}
                    lastPageText={'Last'}
                    prevPageText={'Prev'}
                    itemClass="pagination-item"
                    linkClass="pagination-link"
                    activeClass="pagination-active"
                    activeLinkClass="pagination-active-link"
                  />
                </div>
              )}

            </div>
          </div>
        </Fragment>
      )}
    </Fragment>
  );
};

export default Subject;