import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './About.css';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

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
    <section id="about" className="about-section" ref={ref}>
      <motion.div
        className="about-container"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-header" variants={itemVariants}>
          <h2 className="section-title">
            <span className="title-icon">
              <i className="fas fa-user"></i>
            </span>
            <span className="title-text">About</span>
          </h2>
          <div className="title-underline"></div>
        </motion.div>

        <motion.div className="about-content" variants={itemVariants}>
          <div className="about-text">
            <p>
              I&apos;m a Full Stack JavaScript and Mobile Developer focused on building clean, scalable products that
              solve real business problems — from enterprise accounting systems to EV charging station apps and AI‑driven
              experiences.
            </p>
            <p>
              I&apos;ve worked across the full stack — React, React Native, Node.js, and cloud services — delivering
              production features, integrations, and performance optimizations in agile teams.
            </p>
            <p>
              Beyond client work, I contribute to the community through published NPM packages, apps on Google Play and
              the App Store, technical writing, and creating educational content on YouTube.
            </p>
          </div>

          <div className="about-stats">
            <motion.div
              className="stat-card"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="stat-icon">
                <i className="fas fa-mobile-alt"></i>
              </div>
              <div className="stat-number">React Native</div>
              <div className="stat-label">Mobile Development</div>
            </motion.div>

            <motion.div
              className="stat-card"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="stat-icon">
                <i className="fas fa-code"></i>
              </div>
              <div className="stat-number">Full Stack</div>
              <div className="stat-label">JavaScript & Node.js</div>
            </motion.div>

            <motion.div
              className="stat-card"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="stat-icon">
                <i className="fas fa-rocket"></i>
              </div>
              <div className="stat-number">Production</div>
              <div className="stat-label">Apps on Stores</div>
            </motion.div>

            <motion.div
              className="stat-card"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="stat-icon">
                <i className="fas fa-lightbulb"></i>
              </div>
              <div className="stat-number">Innovation</div>
              <div className="stat-label">AI & Fintech</div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
