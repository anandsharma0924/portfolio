import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer-sec">
      <div className="container footer-wrapper">
        <div className="footer-left">
          <span>Anand Sharma</span>
        </div>
        
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Anand Sharma. All Rights Reserved. Built with React &amp; CSS. | <a href="https://github.com/anandsharma0924" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.3s' }} onMouseOver={(e) => e.target.style.color = 'var(--accent-color)'} onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>GitHub</a>
        </p>

        <button 
          onClick={scrollToTop} 
          className="btn-icon" 
          title="Scroll to Top"
          aria-label="Scroll to Top"
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
