import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './Experience.css';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences = [
    {
      title: 'Mobile Developer (React Native)',
      company: 'Ejada',
      period: 'Jul 2024 – Present',
      type: 'Full Time',
      description: [
        'Building and maintaining the Qaema enterprise accounting and banking mobile app for Al-Rajhi Bank.',
        'Owning core mobile features: performance tuning, bug fixing, and module enhancements for a smooth UX.',
        'Integrating third‑party APIs to streamline data flow across accounting and banking services.',
        'Handling releases to the App Store, ensuring stability and compliance with store guidelines.'
      ],
      techStack: ['React Native', 'JavaScript', 'Android', 'iOS', 'API Integration', 'Figma', 'App Store']
    },
    {
      title: 'Mobile Developer (React Native)',
      company: 'Tech Village for Marketing Solutions',
      period: 'Jun 2025 – Present',
      type: 'Part Time',
      description: [
        'Contributed to the development of a consumer‑facing eCommerce mobile application with advanced visualization features.',
        'Built scalable UI components and optimized user flows from product discovery to checkout.',
        'Collaborated with cross‑functional teams to deliver a stable MVP focused on performance and usability.'
      ],
      techStack: ['React Native', 'JavaScript', 'REST APIs', 'Android', 'iOS']
    },
    {
      title: 'Mobile Developer (React Native)',
      company: 'Dracode – SuperQuick',
      period: 'Apr 2024 – Jun 2024',
      type: 'Freelance',
      description: [
        'Developed and delivered a mobile eCommerce application for food and grocery products.',
        'Implemented core features including product listing, cart, and checkout.',
        'Worked closely with the client to ensure timely delivery and production readiness.'
      ],
      techStack: ['React Native', 'JavaScript', 'REST APIs']
    },
    {
      title: 'Mobile Developer (React Native)',
      company: 'Tjaara',
      period: 'Jan 2024 – Jul 2024',
      type: 'Full Time',
      description: [
        'Developed and maintained mobile storefronts on a no‑code eCommerce platform.',
        'Designed reusable React Native components to speed up store launches for merchants.',
        'Helped traders establish an online presence, reach more customers, and grow revenue.',
        'Delivered smooth, engaging mobile shopping experiences focused on conversion and retention.'
      ],
      techStack: ['React Native', 'JavaScript', 'Android', 'iOS', 'Figma', 'Cross‑platform']
    },
    {
      title: 'Mobile Developer (React Native)',
      company: 'FastGo',
      period: 'Feb 2024',
      type: 'Freelance',
      description: [
        'Enhanced the FastGo EV charging station mobile app through testing and performance optimization.',
        'Fixed request and booking issues to ensure a reliable end‑to‑end charging experience.',
        'Improved responsiveness and app stability for users at charging stations.'
      ],
      techStack: ['React Native', 'JavaScript', 'Android', 'iOS', 'EV Charging']
    },
    {
      title: 'Data Entry & Computer Hardware Technician',
      company: 'Egyptian Army',
      period: 'Oct 2022 – Dec 2023',
      type: 'Full Time',
      description: [
        'Maintained computer systems and networks, troubleshooting hardware and connectivity issues.',
        'Ensured data accuracy and integrity across internal systems.'
      ],
      techStack: []
    },
    {
      title: 'Full Stack JavaScript Developer',
      company: 'Finitic',
      period: 'Mar 2022 – Oct 2022',
      type: 'Full Time',
      description: [
        'Full Stack JavaScript Developer on a forex trading platform and internal CRM tools.',
        'Developed core features for order execution, permissions, and customer monitoring.',
        'Collaborated with cross‑functional teams in an agile environment to deliver production releases.',
        'Worked across React, Node.js, Express, Redux, Saga, and MongoDB.'
      ],
      techStack: ['React.js', 'Node.js', 'Express', 'Redux', 'Saga', 'MongoDB', 'Jest']
    },
    {
      title: 'Full Stack JavaScript Developer',
      company: 'Phantom Technologies',
      period: 'Feb 2021 – Aug 2021',
      type: 'Full Time',
      description: [
        'Built automated bots to extract product, price, and stock data from eCommerce websites.',
        'Implemented price comparison logic to surface the best deals for end users.',
        'Automated purchasing flows using Playwright and eCommerce APIs.',
        'Worked with large‑scale scraping, data processing, and automation pipelines.'
      ],
      techStack: ['Node.js', 'Express', 'Java', 'OkHttp', 'Web Scraping', 'MongoDB', 'Playwright', 'Automation', 'React.js', 'Redux']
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="experience" className="experience-section" ref={ref}>
      <motion.div
        className="experience-container"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-header" variants={itemVariants}>
          <h2 className="section-title">
            <span className="title-icon">
              <i className="fas fa-briefcase"></i>
            </span>
            <span className="title-text">Professional Experience</span>
          </h2>
          <div className="title-underline"></div>
        </motion.div>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="experience-item"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <div className="timeline-dot"></div>
              <div className="experience-card">
                <div className="experience-header">
                  <div>
                    <h3 className="experience-title">{exp.title}</h3>
                    <div className="experience-meta">
                      <span className="experience-company">{exp.company}</span>
                      {exp.type && (
                        <span className="experience-type">{exp.type}</span>
                      )}
                    </div>
                  </div>
                  <span className="experience-period">{exp.period}</span>
                </div>
                
                <ul className="experience-description">
                  {exp.description.map((desc, descIndex) => (
                    <li key={descIndex}>{desc}</li>
                  ))}
                </ul>
                
                {exp.techStack && exp.techStack.length > 0 && (
                  <div className="tech-stack">
                    {exp.techStack.map((tech, techIndex) => (
                      <motion.span
                        key={techIndex}
                        className="tech-badge"
                        whileHover={{ scale: 1.1 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
