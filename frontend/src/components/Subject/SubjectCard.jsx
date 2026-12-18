import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

const SubjectCard = ({ subject }) => {
  return (
    <Fragment>
      <Link to={`/subject/${subject._id}`} style={{ textDecoration: 'none' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ y: -10, boxShadow: '0 30px 60px -15px rgba(79, 70, 229, 0.25)' }}
          style={{
            position: 'relative',
            background: 'white',
            borderRadius: '2rem',
            overflow: 'hidden',
            boxShadow: '0 20px 50px -12px rgba(0,0,0,0.1)',
            border: '1px solid #e2e8f0',
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            transition: 'box-shadow 0.3s ease'
          }}
          className="group"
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

          {/* Image */}
          <div style={{
            height: '280px',
            overflow: 'hidden',
            position: 'relative',
            background: '#f8fafc'
          }}>
            <img
              src={subject.images[0]?.url}
              alt={subject.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.5s ease'
              }}
              className="group-hover:scale-110"
            />
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(15,23,42,0.55) 0%, transparent 50%)'
            }} />
          </div>

          {/* Content */}
          <div style={{
            padding: '2.25rem',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <h3 style={{
              fontSize: '1.75rem',
              fontWeight: 800,
              color: '#0f172a',
              margin: 0,
              lineHeight: 1.3,
              letterSpacing: '-0.5px'
            }}>
              {subject.name}
            </h3>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              color: '#4f46e5',
              fontWeight: 700,
              fontSize: '1.1rem',
              padding: '0.6rem 1.2rem',
              borderRadius: '50px',
              background: '#eef2ff',
              alignSelf: 'flex-start',
              marginTop: '1.5rem'
            }}>
              View Subject <FaArrowRight size={14} />
            </div>
          </div>
        </motion.div>
      </Link>
    </Fragment>
  );
};

export default SubjectCard;