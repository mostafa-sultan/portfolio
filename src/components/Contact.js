import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import './Contact.css';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [state, handleSubmit] = useForm('xpqajgrq');

  const contactInfo = [
    {
      icon: 'fas fa-envelope',
      label: 'Email',
      value: 'mostafasultandev@gmail.com',
      link: 'mailto:mostafasultandev@gmail.com'
    },
    {
      icon: 'fas fa-phone',
      label: 'Phone',
      value: '+201066918430',
      link: 'tel:+201066918430'
    },
    {
      icon: 'fas fa-map-marker-alt',
      label: 'Location',
      value: 'Cairo, Egypt',
      link: null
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
    <section id="contact" className="contact-section" ref={ref}>
      <motion.div
        className="contact-container"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-header" variants={itemVariants}>
          <h2 className="section-title">
            <span className="title-icon">
              <i className="fas fa-envelope"></i>
            </span>
            <span className="title-text">Get in Touch</span>
          </h2>
          <div className="title-underline"></div>
        </motion.div>

        <div className="contact-content">
          <motion.div className="contact-info" variants={itemVariants}>
            <h3 className="contact-info-title">Contact Details</h3>
            <p className="contact-info-description">
              Have an idea, project, or role in mind? Feel free to reach out — I&apos;d love to hear from you.
            </p>
            
            <div className="contact-info-list">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  className="contact-info-item"
                  whileHover={{ scale: 1.05, x: 10 }}
                >
                  <div className="contact-info-icon">
                    <i className={info.icon}></i>
                  </div>
                  <div className="contact-info-content">
                    <span className="contact-info-label">{info.label}</span>
                    {info.link ? (
                      <a href={info.link} className="contact-info-value">
                        {info.value}
                      </a>
                    ) : (
                      <span className="contact-info-value">{info.value}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {state.succeeded ? (
            <motion.div
              className="contact-success"
              variants={itemVariants}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="success-icon">
                <i className="fas fa-check-circle"></i>
              </div>
              <h3 className="success-title">Thank You!</h3>
              <p className="success-message">
                Your message has been sent successfully. I&apos;ll get back to you as soon as possible.
              </p>
            </motion.div>
          ) : (
            <motion.form
              className="contact-form"
              variants={itemVariants}
              onSubmit={handleSubmit}
            >
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Your full name"
                  disabled={state.submitting}
                />
                <ValidationError
                  prefix="Name"
                  field="name"
                  errors={state.errors}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="your.email@example.com"
                  disabled={state.submitting}
                />
                <ValidationError
                  prefix="Email"
                  field="email"
                  errors={state.errors}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="6"
                  placeholder="Write your message here..."
                  disabled={state.submitting}
                ></textarea>
                <ValidationError
                  prefix="Message"
                  field="message"
                  errors={state.errors}
                />
              </div>

              <motion.button
                type="submit"
                className="submit-button"
                disabled={state.submitting}
                whileHover={state.submitting ? {} : { scale: 1.05 }}
                whileTap={state.submitting ? {} : { scale: 0.95 }}
              >
                <span>
                  {state.submitting ? 'Sending...' : 'Send Message'}
                </span>
                <i className={`fas ${state.submitting ? 'fa-spinner fa-spin' : 'fa-paper-plane'}`}></i>
              </motion.button>
            </motion.form>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
