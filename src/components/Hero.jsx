import React, { useState, useEffect } from 'react';
import { ArrowRight, Send, Cloud } from 'lucide-react';

const Hero = () => {
  const titles = [
    "MERN-Stack Developer",
    "Full-Stack Developer",
    "Cloud & AWS Enthusiast"
  ];
  
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const activeTitle = titles[titleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(prev => prev.substring(0, prev.length - 1));
      }, typingSpeed);
    } else {
      timer = setTimeout(() => {
        setCurrentText(activeTitle.substring(0, currentText.length + 1));
      }, typingSpeed);
    }

    // Determine state transition
    if (!isDeleting && currentText === activeTitle) {
      // Pause at full text
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setTitleIndex(prev => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-sec">
      {/* Background glowing decorations */}
      <div className="blob-container">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <span className="hero-tag">
              <Cloud size={16} /> Ready to Build Scalable Apps
            </span>
            <h1 className="hero-name">
              Hi, I'm <br />
              <span className="text-gradient">Anand Sharma</span>
            </h1>
            <div className="hero-role-wrapper">
              <span>{currentText}</span>
              <span style={{ 
                borderLeft: '2px solid var(--accent-color)', 
                marginLeft: '3px',
                animation: 'pulse-glow 0.8s infinite'
              }}>&nbsp;</span>
            </div>
            <p className="hero-bio">
              Full-Stack Developer with 1 year of professional experience, 8 months of internship at Zeeweesoft, and hands-on cloud experience. I specialize in writing clean, maintainable code using React.js, Node.js, Express.js, MongoDB, MySQL, and deploying applications on AWS and VPS.
            </p>
            <div className="hero-buttons">
              <button 
                onClick={() => scrollToSection('projects')} 
                className="btn btn-primary"
              >
                View My Work <ArrowRight size={18} />
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="btn btn-secondary"
              >
                Let's Talk <Send size={16} />
              </button>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-num text-gradient">1+</span>
                <span className="stat-label">Years Exp</span>
              </div>
              <div className="stat-item">
                <span className="stat-num text-gradient">8+</span>
                <span className="stat-label">Months Intern</span>
              </div>
              <div className="stat-item">
                <span className="stat-num text-gradient">3+</span>
                <span className="stat-label">Production Projects</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-backdrop"></div>
            <div className="visual-box">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="visual-logo">
                <defs>
                  <linearGradient id="hero-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="50%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                  <filter id="hero-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>
                {/* Terminal Outline */}
                <rect width="80" height="60" x="10" y="20" rx="6" fill="#0b0f19" stroke="url(#hero-logo-grad)" strokeWidth="2" filter="url(#hero-glow)" />
                {/* Terminal Header */}
                <line x1="10" y1="32" x2="90" y2="32" stroke="url(#hero-logo-grad)" strokeWidth="1" opacity="0.3" />
                <circle cx="16" cy="26" r="1.5" fill="#ef4444" />
                <circle cx="21" cy="26" r="1.5" fill="#eab308" />
                <circle cx="26" cy="26" r="1.5" fill="#22c55e" />
                {/* Terminal Content Mock Code Lines */}
                <path d="M18,40 L35,40" stroke="url(#hero-logo-grad)" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
                <path d="M38,40 L50,40" stroke="#f8fafc" strokeWidth="2" strokeLinecap="round" />
                <path d="M24,48 L37,48" stroke="url(#hero-logo-grad)" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
                <path d="M40,48 L72,48" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" />
                <path d="M24,56 L32,56" stroke="url(#hero-logo-grad)" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
                <path d="M35,56 L65,56" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" />
                <path d="M18,64 L24,64" stroke="url(#hero-logo-grad)" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
