import React, { Fragment } from 'react';
import { motion } from 'framer-motion';

const ClientCard = ({ card }) => {
  return (
    <Fragment>
      <motion.div
        whileHover={{ y: -10, scale: 1.02 }}
        style={{
          background: 'white',
          borderRadius: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.1)',
          border: '1px solid #f1f5f9',
          position: 'relative',
          overflow: 'hidden',
          cursor: 'default',
          height: '100%',
          minHeight: '360px' // Ensures cards stay tall and uniform
        }}
        className="group"
      >
        {/* === BIG STYLISH IMAGE SECTION === */}
        <div style={{ 
          width: '100%', 
          height: '240px', // Big image height
          position: 'relative', 
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #e0e7ff, #fce7f3)' // Fallback if image fails
        }}>
          <img 
            src={card.avatar && card.avatar.url} 
            alt={card.title} 
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover',
              transition: 'transform 0.5s ease'
            }}
            // Framer motion class for zoom on hover
            className="group-hover:scale-110" 
          />
          {/* Gradient Overlay to make image blend into card & look stylish */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, white 0%, transparent 40%)'
          }} />
        </div>

        {/* === CONTENT SECTION === */}
        <div style={{ 
          padding: '0 2rem 2rem 2rem', 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          marginTop: '-2rem', // Pull text up slightly over the image gradient
          position: 'relative',
          zIndex: 10,
          width: '100%'
        }}>
          <h2 style={{ 
            fontSize: '3rem', fontWeight: 900, margin: '0 0 0.5rem 0',
            background: 'linear-gradient(to right, #4f46e5, #db2777)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            letterSpacing: '-1px'
          }}>
            {card.value}
          </h2>
          
          <h3 style={{ 
            fontSize: '1.1rem', fontWeight: 700, color: '#475569', margin: 0,
            textTransform: 'uppercase', letterSpacing: '1px'
          }}>
            {card.name}
          </h3>
        </div>
      </motion.div>
    </Fragment>
  );
};

export default ClientCard;