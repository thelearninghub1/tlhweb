import React, { Fragment, useState } from 'react';
import { Dialog, DialogContent } from '@mui/material';
import { motion } from 'framer-motion';

const TeacherCard = ({ member }) => {
  const [open, setOpen] = useState(false);

  const submitReviewToggle = () => {
    setOpen(!open);
  };

  const avatarUrl = member?.avatar?.url;
  const initial = member?.name ? member.name.charAt(0) : "?";

  return (
    <Fragment>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 30 },
          show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
        }}
        whileHover={{ y: -10, scale: 1.02 }}
        style={{
          position: 'relative',
          background: 'white',
          borderRadius: '2rem',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 20px 50px -12px rgba(0, 0, 0, 0.12)',
          border: '1px solid #e2e8f0',
          height: '100%',
          cursor: 'default'
        }}
        className="transition-shadow hover:shadow-2xl group"
      >
        {/* Decorative top gradient bar */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '6px',
          background: 'linear-gradient(to right, #4f46e5, #db2777)',
          zIndex: 3
        }} />

        {/* Profile Image / Fallback */}
        <div style={{
          height: '400px',
          width: '100%',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}>
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={member.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.5s ease'
              }}
              className="group-hover:scale-105"
            />
          ) : (
            <div style={{ width: '160px', height: '160px', borderRadius: '50%', background: '#e0e7ff', color: '#4f46e5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem', fontWeight: 'bold' }}>
              {initial}
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flex: 1, alignItems: 'center', textAlign: 'center', borderTop: '1px solid #f1f5f9' }}>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.5rem 0', letterSpacing: '-0.5px' }}>
            {member?.name || "Unknown Teacher"}
          </h3>
          <p style={{ fontSize: '1.2rem', color: '#6366f1', fontWeight: 600, margin: '0 0 1.75rem 0' }}>
            {member?.title || "Educator"}
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={submitReviewToggle}
            style={{
              marginTop: 'auto',
              width: '100%',
              padding: '1rem',
              borderRadius: '0.875rem',
              background: 'linear-gradient(to right, #4f46e5, #db2777)',
              color: 'white',
              fontWeight: 700,
              fontSize: '1.1rem',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 10px 20px -5px rgba(79, 70, 229, 0.4)',
              transition: 'all 0.2s'
            }}
          >
            About Me
          </motion.button>
        </div>
      </motion.div>

      {/* Modern Modal */}
      <Dialog
        open={open}
        onClose={submitReviewToggle}
        maxWidth="sm"
        fullWidth
        sx={{ zIndex: 9999 }}
        PaperProps={{
          style: {
            borderRadius: '1.5rem',
            padding: 0,
            overflow: 'hidden',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            marginTop: '145px',
            maxHeight: 'calc(100vh - 170px)'
          }
        }}
      >
        <DialogContent style={{ padding: 0 }}>
          <div style={{ position: 'relative' }}>
            {/* Modal Header with Gradient */}
            <div style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)', padding: '3rem 2rem 2rem 2rem', textAlign: 'center' }}>
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={member.name}
                  style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', border: '4px solid rgba(255,255,255,0.2)', margin: '0 auto 1rem auto' }}
                />
              ) : (
                <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: '#4f46e5', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: 'bold', margin: '0 auto 1rem auto', border: '4px solid rgba(255,255,255,0.2)' }}>
                  {initial}
                </div>
              )}
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'white', margin: 0 }}>{member?.name || "Unknown Teacher"}</h2>
              <p style={{ color: '#a5b4fc', fontSize: '1.05rem', fontWeight: 600, marginTop: '0.35rem' }}>{member?.title || "Educator"}</p>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '2rem', maxHeight: '50vh', overflowY: 'auto' }}>
              <p style={{ color: '#475569', lineHeight: 1.8, fontSize: '1.15rem', whiteSpace: 'pre-line' }}>
                {member?.description || "No description available."}
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Fragment>
  );
};

export default TeacherCard;