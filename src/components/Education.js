import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './Education.css';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const education = [
    {
      degree: 'B.Sc. in Computer Science',
      institution: 'Faculty of Computers & Information, Menoufia University',
      period: '2018 – 2022',
      field: 'Computer Science'
    },
    {
      degree: 'Summer Training Program',
      institution: 'ITI – Menoufia Branch',
      period: 'Aug 2020 – Sep 2020',
      description:
        'Completed 120+ hours of intensive training in JavaScript, PHP, Laravel, HTML, and CSS.'
    }
  ];

  const volunteering = [
    {
      title: 'Development Team in Compiler Community',
      description: 'Student Activity in my College. Working to help students improve their skills and learn technologies.'
    },
    {
      title: 'Handmade team Alef Community',
      description: 'Student Activity in my College. Make fun events and trips and help desk for students.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="education" className="education-section" ref={ref}>
      <motion.div
        className="education-container"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-header" variants={itemVariants}>
          <h2 className="section-title">
            <span className="title-icon">
              <i className="fas fa-graduation-cap"></i>
            </span>
            <span className="title-text">Education</span>
          </h2>
          <div className="title-underline"></div>
        </motion.div>

        <div className="education-grid">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              className="education-card"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="education-icon">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <h3 className="education-degree">{edu.degree}</h3>
              <p className="education-institution">{edu.institution}</p>
              {edu.field && <p className="education-field">{edu.field}</p>}
              <p className="education-period">{edu.period}</p>
              {edu.description && (
                <p className="education-description">{edu.description}</p>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div className="volunteering-section" variants={itemVariants}>
          <h3 className="volunteering-title">
            <i className="fas fa-hands-helping"></i> Community & Volunteering
          </h3>
          <div className="volunteering-grid">
            {volunteering.map((vol, index) => (
              <motion.div
                key={index}
                className="volunteering-card"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <h4 className="volunteering-card-title">{vol.title}</h4>
                <p className="volunteering-card-description">{vol.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Education;
