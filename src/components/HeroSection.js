import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './HeroSection.css';

const HeroSection = () => {
  const [count, setCount] = useState(0);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.3]);

  // Animated counter effect
  useEffect(() => {
    const targetCount = 15420;
    const duration = 2000;
    const increment = targetCount / (duration / 16);
    let currentCount = 0;

    const timer = setInterval(() => {
      currentCount += increment;
      if (currentCount >= targetCount) {
        setCount(targetCount);
        clearInterval(timer);
      } else {
        setCount(Math.floor(currentCount));
      }
    }, 16);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-section" id="home">
      {/* Animated background elements */}
      <div className="hero-background">
        {/* Floating shapes */}
        <div className="floating-shapes">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className={`floating-shape shape-${i + 1}`}
              initial={{ 
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                rotate: 0
              }}
              animate={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                rotate: 360
              }}
              transition={{
                duration: Math.random() * 20 + 20,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>
      </div>

      {/* Main content container */}
      <div className="hero-container">
        {/* Trust Badge */}
        <motion.div 
          className="hero-badge"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          🌟 Trusted by 15,000+ People
        </motion.div>

        {/* Journey Timeline */}
        <motion.div 
          className="journey-timeline"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="timeline-container">
            <div className="timeline-item">
              <div className="timeline-icon">🚬</div>
              <div className="timeline-content">
                <h3>Day 1</h3>
                <p>Start Your Journey</p>
              </div>
            </div>
            
            <div className="timeline-connector"></div>
            
            <div className="timeline-item">
              <div className="timeline-icon">💪</div>
              <div className="timeline-content">
                <h3>Week 1</h3>
                <p>Build Strength</p>
              </div>
            </div>
            
            <div className="timeline-connector"></div>
            
            <div className="timeline-item">
              <div className="timeline-icon">🌱</div>
              <div className="timeline-content">
                <h3>Month 1</h3>
                <p>New Habits</p>
              </div>
            </div>
            
            <div className="timeline-connector"></div>
            
            <div className="timeline-item">
              <div className="timeline-icon">🏆</div>
              <div className="timeline-content">
                <h3>Freedom</h3>
                <p>Smoke-Free Life</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Hero Text Content */}
        <div className="hero-text-content">
          <motion.h1 
            className="hero-headline"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Break Free from
            <span className="highlight"> Smoking</span>
            <br />
            <span className="sub-highlight">Start Your Journey Today</span>
          </motion.h1>
          
          <motion.p 
            className="hero-subtitle"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            Join thousands who have successfully quit smoking and reclaimed their health. 
            Our proven methods and supportive community will guide you every step of the way.
          </motion.p>

          {/* Statistics Counter */}
          <motion.div 
            className="stats-counter"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <div className="stat-item">
              <motion.div 
                className="stat-number"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
              >
                {count.toLocaleString()}+
              </motion.div>
              <div className="stat-label">People Helped</div>
            </div>
            
            <div className="stat-item">
              <motion.div 
                className="stat-number"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 1.4 }}
              >
                94%
              </motion.div>
              <div className="stat-label">Success Rate</div>
            </div>
            
            <div className="stat-item">
              <motion.div 
                className="stat-number"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 1.6 }}
              >
                15+
              </motion.div>
              <div className="stat-label">Years Experience</div>
            </div>
          </motion.div>

          {/* Call to Action Buttons */}
          <motion.div 
            className="cta-buttons"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <motion.button 
              className="cta-primary"
              whileHover={{ 
                scale: 1.05, 
                boxShadow: "0 15px 35px rgba(76, 175, 80, 0.4)",
                y: -3
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Get Help Now</span>
              <span className="cta-icon">→</span>
            </motion.button>
            
            <motion.button 
              className="cta-secondary"
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "rgba(76, 175, 80, 0.1)",
                borderColor: "#4CAF50"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Join Our Community</span>
              <span className="cta-icon">👥</span>
            </motion.button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div 
            className="trust-indicators"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
          >
            <div className="trust-item">
              <span className="trust-icon">🔒</span>
              <span>100% Confidential</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon">💚</span>
              <span>Free Support</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon">⭐</span>
              <span>Proven Methods</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="scroll-arrow">↓</div>
        <span>Scroll to learn more</span>
      </motion.div>
    </section>
  );
};

export default HeroSection; 