import React from 'react';
import { motion } from 'framer-motion';
import './ProgramsSection.css';

const ProgramsSection = () => {
  const programs = [
    {
      icon: '👥',
      title: 'Individual Counseling',
      description: 'One-on-one personalized support with certified quit smoking specialists. Get a customized plan tailored to your specific needs and lifestyle.',
      features: ['Personalized quit plan', '24/7 support', 'Progress tracking', 'Relapse prevention']
    },
    {
      icon: '🤝',
      title: 'Group Support Programs',
      description: 'Join our supportive community of people on the same journey. Share experiences, get motivation, and celebrate successes together.',
      features: ['Peer support', 'Weekly meetings', 'Success stories', 'Motivation boost']
    },
    {
      icon: '📱',
      title: 'Digital Tools & Apps',
      description: 'Access our comprehensive suite of digital tools including quit trackers, health calculators, and educational resources.',
      features: ['Quit date tracker', 'Health calculators', 'Educational content', 'Progress monitoring']
    },
    {
      icon: '🏢',
      title: 'Workplace Programs',
      description: 'Comprehensive smoking cessation programs designed for businesses. Improve employee health and reduce healthcare costs.',
      features: ['Corporate wellness', 'Health assessments', 'Incentive programs', 'ROI tracking']
    }
  ];

  return (
    <section className="programs-section" id="programs">
      <div className="programs-container">
        <motion.div 
          className="programs-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Our Programs</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            Choose the program that best fits your needs and start your journey to a smoke-free life today.
          </p>
        </motion.div>

        <div className="programs-grid">
          {programs.map((program, index) => (
            <motion.div 
              key={index}
              className="program-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -10,
                boxShadow: "0 25px 50px rgba(76, 175, 80, 0.2)"
              }}
            >
              <div className="program-icon">{program.icon}</div>
              <h3 className="program-title">{program.title}</h3>
              <p className="program-description">{program.description}</p>
              
              <div className="program-features">
                <h4>What's Included:</h4>
                <ul>
                  {program.features.map((feature, featureIndex) => (
                    <motion.li 
                      key={featureIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.8 + index * 0.2 + featureIndex * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <span className="feature-icon">✓</span>
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>

              <motion.button 
                className="program-cta"
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: "#4CAF50"
                }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
                <span className="cta-arrow">→</span>
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="programs-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3>Ready to Start Your Journey?</h3>
          <p>Join thousands of people who have successfully quit smoking with our proven programs.</p>
          <motion.button 
            className="main-cta"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 15px 35px rgba(76, 175, 80, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started Today
            <span className="cta-icon">🚀</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramsSection; 