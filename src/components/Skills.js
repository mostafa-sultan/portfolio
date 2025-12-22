import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './Skills.css';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skills = [
    { name: 'JavaScript', level: 90 },
    { name: 'NodeJS', level: 85 },
    { name: 'ReactJS', level: 85 },
    { name: 'React Native', level: 90 },
    { name: 'Express JS', level: 85 },
    { name: 'Data Structures & Algorithms', level: 80 },
    { name: 'Problem Solving', level: 85 },
    { name: 'MongoDB', level: 80 },
    { name: 'MySQL', level: 75 },
    { name: 'RESTful API', level: 85 },
    { name: 'Android SDK', level: 75 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const progressVariants = {
    hidden: { width: 0 },
    visible: (level) => ({
      width: `${level}%`,
      transition: {
        duration: 1.5,
        ease: 'easeOut',
        delay: 0.3,
      },
    }),
  };

  return (
    <section id="skills" className="skills-section" ref={ref}>
      <motion.div
        className="skills-container"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-header" variants={itemVariants}>
          <h2 className="section-title">
            <span className="title-icon">
              <i className="fas fa-code"></i>
            </span>
            <span className="title-text">Technical Skills</span>
          </h2>
          <div className="title-underline"></div>
        </motion.div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="skill-item"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="skill-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percentage">{skill.level}%</span>
              </div>
              <div className="skill-progress-wrapper">
                <motion.div
                  className="skill-progress-bar"
                  variants={progressVariants}
                  custom={skill.level}
                  style={{
                    background: `linear-gradient(90deg, var(--primary-color), var(--secondary-color))`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
