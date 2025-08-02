import React from 'react';
import { motion } from 'framer-motion';
import './MissionSection.css';

const MissionSection = () => {
  const stats = [
    { number: '15,420+', label: 'People Helped', icon: '👥' },
    { number: '94%', label: 'Success Rate', icon: '📈' },
    { number: '15+', label: 'Years Experience', icon: '⏰' },
    { number: '50+', label: 'Communities Served', icon: '🌍' }
  ];

  return (
    <section className="mission-section" id="mission">
      <div className="mission-container">
        {/* Mission Statement */}
        <motion.div 
          className="mission-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="mission-header">
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Our Mission
            </motion.h2>
            <div className="title-underline"></div>
          </div>

          <div className="mission-grid">
            <motion.div 
              className="mission-card"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="mission-icon">🎯</div>
              <h3>Mission Statement</h3>
              <p>
                To empower individuals with the knowledge, support, and resources they need 
                to break free from smoking addiction and embrace a healthier, smoke-free lifestyle. 
                We believe everyone deserves the opportunity to live their best life.
              </p>
            </motion.div>

            <motion.div 
              className="vision-card"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="vision-icon">🔮</div>
              <h3>Our Vision</h3>
              <p>
                A world where smoking is no longer a barrier to health and happiness. 
                We envision communities where clean air, healthy lungs, and vibrant lives 
                are the norm, not the exception.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div 
          className="stats-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="stats-title">Our Impact</h3>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                className="stat-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(76, 175, 80, 0.2)"
                }}
              >
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MissionSection; 