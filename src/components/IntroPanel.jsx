import React from 'react';
import { motion } from 'framer-motion';

export default function IntroPanel() {
  return (
    <section className="panel" id="p0">
      <div className="noise"></div>
      <div className="scan" style={{ top: '22%' }}></div>
      <div className="scan" style={{ top: '78%' }}></div>
      
      {/* Sun glow pulsing */}
      <motion.div 
        className="sun-glow"
        animate={{
          scale: [0.9, 1.08, 0.9],
          opacity: [0.7, 1.0, 0.7],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Floating year watermarks drifting slowly */}
      <motion.div 
        className="intro-watermark"
        animate={{ x: [0, 15, 0], y: [0, -10, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      >
        2007
      </motion.div>
      <motion.div 
        className="intro-watermark-left"
        animate={{ x: [0, -15, 0], y: [0, 10, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      >
        2026
      </motion.div>

      <div className="pcenter" style={{ zIndex: 2 }}>
        {/* Subtitle Top */}
        <motion.p 
          className="iey"
          style={{ opacity: 1, letterSpacing: '8px', textTransform: 'uppercase', fontSize: '0.8rem', color: 'var(--teal)', marginBottom: '16px' }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Ecuador &middot; Análisis Socioeconómico &middot; INEC &amp; Ministerio del Interior
        </motion.p>

        {/* Title Stack with Gradient reveals */}
        <div className="ititle">
          <motion.span 
            className="logo-top"
            initial={{ opacity: 0, letterSpacing: '2px', y: 20 }}
            animate={{ opacity: 1, letterSpacing: '12px', y: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease: 'easeOut' }}
          >
            DETRÁS DE LAS
          </motion.span>
          <motion.span 
            className="logo-bottom"
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.3, delay: 0.7, ease: 'easeOut' }}
          >
            CIFRAS
          </motion.span>
        </div>

        {/* Slogan */}
        <motion.p 
          className="isub"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 0.65, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          Radiografía de la crisis laboral como detonante de la inseguridad en Ecuador
        </motion.p>

        {/* Years */}
        <motion.p 
          className="iperiod"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          2007 &mdash; 2026
        </motion.p>
      </div>
    </section>
  );
}
