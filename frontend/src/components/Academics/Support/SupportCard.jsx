import React, { Fragment } from 'react';
import { motion } from 'framer-motion';

const SupportCard = ({ partner, index }) => {
  const isEven = index % 2 === 0;

  return (
    <Fragment>
      <motion.div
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
              src={partner.avatar.url}
              alt={partner.title}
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
          <h2 style={{
            fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
            fontWeight: 900,
            color: '#0f172a',
            marginBottom: '1.25rem',
            lineHeight: 1.2,
            letterSpacing: '-0.5px'
          }}>
            {partner.title}
          </h2>
          <p style={{
            color: '#475569',
            fontSize: '1.25rem',
            lineHeight: 1.8,
            margin: 0
          }}>
            {partner.description}
          </p>
        </div>
      </motion.div>
    </Fragment>
  );
};

export default SupportCard;