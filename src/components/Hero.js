import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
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
        ease: 'easeOut',
      },
    },
  };

  const socialLinks = [
    { icon: 'fab fa-linkedin', url: 'https://www.linkedin.com/in/mostafa-sultan/', label: 'LinkedIn' },
    { icon: 'fab fa-github', url: 'https://github.com/mostafa-sultan/', label: 'GitHub' },
    { icon: 'fab fa-google-play', url: 'https://play.google.com/store/apps/developer?id=neotek&hl=ar', label: 'Google Play' },
    { icon: 'fab fa-apple', url: 'https://apps.apple.com/eg/app/qaema-accounting-system/id6544789609', label: 'App Store' },
    { icon: 'fab fa-npm', url: 'https://www.npmjs.com/~mostafa-sultan', label: 'NPM' },
    { icon: 'fab fa-youtube', url: 'https://www.youtube.com/@mostafa-sultan7', label: 'YouTube' },
  ];

  return (
    <section id="home" className="hero" style={{ width: '100%', maxWidth: '100%' }}>
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
      
      <motion.div
        className="hero-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="hero-image-wrapper" variants={itemVariants}>
          <motion.div
            className="hero-image"
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <img src="/img.jpg" alt="Mustafa Sophy Sultan" />
            <div className="image-glow"></div>
          </motion.div>
        </motion.div>

        <motion.div className="hero-content" variants={itemVariants}>
          <motion.h1
            className="hero-name"
            variants={itemVariants}
          >
            <span className="greeting">Hi, I’m</span>
            <span className="name">Mustafa Sophy Sultan</span>
          </motion.h1>
          
          <motion.div
            className="hero-title"
            variants={itemVariants}
          >
            <span className="title-text">Mobile App Developer</span>
            <span className="title-separator">&</span>
            <span className="title-text">Full Stack JavaScript Engineer</span>
          </motion.div>

          <motion.p
            className="hero-description"
            variants={itemVariants}
          >
            I’m a software engineer specialized in building web and mobile applications with JavaScript and TypeScript.
            I’ve shipped production-ready products including fintech trading platforms, EV charging station mobile apps,
            and AI-powered experiences.
            I actively contribute to the tech community through published NPM packages, apps on Google Play and the App Store,
            technical articles, and educational content on my YouTube channel.
          </motion.p>

          <motion.div
            className="hero-contact"
            variants={itemVariants}
          >
            <a href="mailto:mostafasultandev@gmail.com" className="contact-email">
              <i className="fas fa-envelope"></i>
              mostafasultandev@gmail.com
            </a>
            <a href="tel:+201066918430" className="contact-phone">
              <i className="fas fa-phone"></i>
              +201066918430
            </a>
          </motion.div>

          <motion.div
            className="hero-social"
            variants={itemVariants}
          >
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
              >
                <i className={link.icon}></i>
                <span className="tooltip">{link.label}</span>
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            className="hero-scroll"
            variants={itemVariants}
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <a href="#about" className="scroll-down">
              <i className="fas fa-chevron-down"></i>
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
