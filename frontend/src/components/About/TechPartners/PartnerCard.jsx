import React from "react";
import { motion } from "framer-motion";

const PartnerCard = ({ partner }) => {
  return (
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
        padding: '3rem 2.5rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        boxShadow: '0 20px 50px -12px rgba(0, 0, 0, 0.12)',
        border: '1px solid #e2e8f0',
        cursor: 'default',
        height: '100%',
        overflow: 'hidden'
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
        background: 'linear-gradient(to right, #4f46e5, #db2777)'
      }} />

      {/* Soft glow behind logo */}
      <div style={{
        position: 'absolute',
        top: '1.5rem',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '260px',
        height: '260px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      {/* Logo Container */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '200px',
          height: '200px',
          borderRadius: '1.5rem',
          background: 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '2rem',
          padding: '1.75rem',
          border: '1px solid #e2e8f0',
          boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.03), 0 10px 25px -10px rgba(79,70,229,0.25)',
          transition: 'transform 0.4s ease'
        }}
        className="group-hover:scale-105"
      >
        <img
          src={partner.avatar?.url || "/placeholder.png"}
          alt={partner.name}
          style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
        />
      </div>

      {/* Content */}
      <h2
        style={{
          position: 'relative',
          zIndex: 2,
          fontSize: '1.875rem',
          fontWeight: 800,
          color: '#0f172a',
          marginBottom: '1rem',
          marginTop: 0,
          lineHeight: 1.25,
          letterSpacing: '-0.5px'
        }}
      >
        {partner.name}
      </h2>

      <p
        style={{
          position: 'relative',
          zIndex: 2,
          fontSize: '1.3rem',
          color: '#64748b',
          lineHeight: 1.7,
          margin: 0,
          display: '-webkit-box',
          WebkitLineClamp: 4,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}
      >
        {partner.description}
      </p>
    </motion.div>
  );
};

export default PartnerCard;