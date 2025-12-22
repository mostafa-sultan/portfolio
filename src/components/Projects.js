import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './Projects.css';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      title: 'Qaema',
      subtitle: 'Enterprise Accounting & Banking Platform',
      description:
        'Enterprise‑grade accounting and banking solution that streamlines financial operations for SMEs and enterprises, with mobile access for accounting, invoicing, and banking workflows.',
      techStack: ['React Native', 'Redux', 'Java Spring', 'SQL'],
      links: [
        { name: 'App Store', url: 'https://apps.apple.com/eg/app/qaema-accounting-system/id6544789609', icon: 'fab fa-apple' }
      ],
      demo: 'https://player.vimeo.com/video/1148577615?badge=0&autopause=0&player_id=0&app_id=58479'
    },
    {
      title: 'Athathi',
      subtitle: 'AI‑Powered Furniture Visualization',
      description:
        'AI‑driven furniture visualization and eCommerce experience that lets users preview furniture in their spaces and seamlessly purchase from within the app.',
      techStack: ['React Native', 'Node.js', 'MongoDB', 'Computer Vision'],
      demo: 'https://player.vimeo.com/video/1148577518?badge=0&autopause=0&player_id=0&app_id=58479'
    },
    {
      title: 'FastGo',
      subtitle: 'EV Charging Station Mobile App',
      description:
        'Electric vehicle charging station mobile platform that helps drivers discover stations, start charging sessions, and track usage across Turkey&apos;s FastGo network.',
      techStack: ['React Native', 'Redux', 'Node.js', 'MongoDB'],
      links: [
        { name: 'Google Play', url: 'https://play.google.com/store/apps/details?id=tr.com.fastgo.app', icon: 'fab fa-google-play' }
      ]
    },
    {
      title: 'SuperQuick',
      subtitle: 'Hyperlocal Delivery Experience',
      description:
        'Mobile experience for fast, hyperlocal delivery, focused on smooth ordering flows and real‑time tracking.',
      techStack: ['React Native', 'Node.js', 'REST API'],
      demo: 'https://player.vimeo.com/video/1148577232?badge=0&autopause=0&player_id=0&app_id=58479'
    },
    {
      title: 'Alzheimer AI Assistant',
      subtitle: '1st Place Graduation Project',
      description:
        'Smart‑glasses assistant that recognizes people around Alzheimer patients using AI and announces who is in front of them, helping with daily interactions.',
      techStack: ['React Native', 'Redux', 'Node.js', 'MongoDB', 'TensorFlow.js']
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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="projects" className="projects-section" ref={ref}>
      <motion.div
        className="projects-container"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-header" variants={itemVariants}>
          <h2 className="section-title">
            <span className="title-icon">
              <i className="fas fa-project-diagram"></i>
            </span>
            <span className="title-text">Key Projects</span>
          </h2>
          <div className="title-underline"></div>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <div className="project-header">
                <div>
                  <h3 className="project-title">{project.title}</h3>
                  {project.subtitle && (
                    <p className="project-subtitle">{project.subtitle}</p>
                  )}
                </div>
                <div className="project-number">{String(index + 1).padStart(2, '0')}</div>
              </div>
              
              <p className="project-description">{project.description}</p>

              {project.demo && (
                <div className="project-demo">
                  <div className="project-demo-frame">
                    <iframe
                      src={project.demo}
                      title={`${project.title} demo`}
                      frameBorder="0"
                      allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              )}
              
              <div className="project-tech-stack">
                {project.techStack.map((tech, techIndex) => (
                  <motion.span
                    key={techIndex}
                    className="tech-tag"
                    whileHover={{ scale: 1.1 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
              
              {project.links && project.links.length > 0 && (
                <div className="project-links">
                  {project.links.map((link, linkIndex) => (
                    <motion.a
                      key={linkIndex}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <i className={link.icon}></i>
                      <span>{link.name}</span>
                    </motion.a>
                  ))}
                </div>
              )}
              
              <div className="project-glow"></div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
