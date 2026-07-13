import React from 'react';
import { motion } from 'framer-motion';

export default function Credits() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section className="panel" id="p6">
      <div className="noise"></div>
      <div className="scan" style={{ top: '14%' }}></div>
      <div className="scan" style={{ top: '86%' }}></div>
      
      <div className="pcenter">
        <motion.div 
          style={{ textAlign: 'center', maxWidth: '740px' }}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.p className="cr-inst" variants={itemVariants}>Unidad Académica</motion.p>
          <motion.h2 className="cr-fac" variants={itemVariants}>Facultad de Ciencias de la Vida y Tecnología</motion.h2>
          <motion.p className="cr-car" variants={itemVariants}>Carrera de Software</motion.p>
          
          <motion.div className="cr-div" variants={itemVariants}></motion.div>
          
          <motion.h3 className="cr-subj" variants={itemVariants}>Visualización de Datos</motion.h3>
          
          <motion.p className="cr-tl" variants={itemVariants}>Docente</motion.p>
          <motion.p className="cr-teacher" variants={itemVariants}>Anthony Legarda</motion.p>
          
          <motion.p className="cr-ml" variants={itemVariants}>Integrantes</motion.p>
          <motion.div className="cr-members" variants={itemVariants}>
            <div className="cr-member">Carlos Valencia</div>
            <div className="cr-member">Joao Moreira</div>
            <div className="cr-member">Steven Magallanes</div>
            <div className="cr-member">David Jaramillo</div>
          </motion.div>
          
          <motion.p className="cr-sem" variants={itemVariants}>6TO SEMESTRE</motion.p>
        </motion.div>
      </div>
    </section>
  );
}
