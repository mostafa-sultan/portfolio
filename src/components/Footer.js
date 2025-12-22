import React from 'react';
import { motion } from 'framer-motion';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: 'fab fa-linkedin', url: 'https://www.linkedin.com/in/mostafa-sultan/', label: 'LinkedIn' },
    { icon: 'fab fa-github', url: 'https://github.com/mostafa-sultan/', label: 'GitHub' },
    { icon: 'fab fa-google-play', url: 'https://play.google.com/store/apps/developer?id=neotek&hl=ar', label: 'Google Play' },
    { icon: 'fab fa-apple', url: 'https://apps.apple.com/eg/app/qaema-accounting-system/id6544789609', label: 'App Store' },
    { icon: 'fab fa-npm', url: 'https://www.npmjs.com/~mostafa-sultan', label: 'NPM' },
    { icon: 'fab fa-youtube', url: 'https://www.youtube.com/@mostafa-sultan7', label: 'YouTube' },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <motion.div
          className="footer-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="footer-brand">
            <h3 className="footer-name">Mustafa Sophy Sultan</h3>
            <p className="footer-tagline">Mobile Developer & Full Stack JavaScript Developer</p>
          </div>

          <div className="footer-social">
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                aria-label={link.label}
              >
                <i className={link.icon}></i>
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="footer-copyright">
            © {currentYear} Mustafa Sophy Sultan. جميع الحقوق محفوظة.
          </p>
          <p className="footer-made">
            صُنع بـ <i className="fas fa-heart"></i> باستخدام React
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
