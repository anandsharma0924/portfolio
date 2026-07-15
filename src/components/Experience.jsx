import React from 'react';
import { Calendar, Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "MERN-Stack Developer",
      company: "INSTAMD Pvt. Ltd.",
      location: "Indore",
      period: "July 2025 – March 2026",
      desc: [
        "InstaMD is a product-based company providing digital solutions for the pharmaceutical industry.",
        "Developed full-stack features, dashboard interfaces, and tools using React, Node.js, Express, PHP, and SQL databases.",
        "Designed platform dashboards enabling pharma sales teams to monitor and manage sales, customers, and field activities efficiently."
      ]
    },
    {
      role: "Full-Stack Developer",
      company: "ACORE IT HUB Pvt. Ltd.",
      location: "Indore",
      period: "Oct 2024 – June 2025",
      desc: [
        "Worked on building and maintaining scalable, high-performance web applications using the MERN stack.",
        "Developed secure, role-based REST APIs with custom authorization middlewares and session management.",
        "Improved backend query efficiency and speed by 35% through optimized DB indexing and clean schema validation patterns.",
        "Deployed Node.js backend servers on AWS EC2 instances and managed relational/NoSQL databases on AWS RDS.",
        "Built responsive, modular, and highly reusable React UI components ensuring cross-browser compatibility and mobile responsiveness.",
        "Participated in active agile sprints, collaborative codebase review sessions, and tech alignment discussions."
      ]
    },
    {
      role: "React.js Intern",
      company: "Zeeweesoft",
      location: "Indore",
      period: "March 2023 – September 2023",
      desc: [
        "Designed and implemented interactive, fluid web layouts using React.js, HTML5, and CSS3.",
        "Refactored styling code sheets into CSS Modules, improving stylesheet modularity and overall UI reusability.",
        "Worked alongside senior engineers to resolve design discrepancies and ensure fluid UI transitions."
      ]
    }
  ];

  return (
    <section id="experience">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Professional Path</span>
          <h2 className="section-title">Work Experience</h2>
        </div>

        <div className="experience-container">
          <div className="experience-timeline-line"></div>
          
          {experiences.map((exp, index) => (
            <div key={index} className="experience-item">
              <div className="experience-dot"></div>
              
              <div className="experience-card glass-card">
                <div className="experience-meta">
                  <div>
                    <h3 className="experience-role">
                      {exp.role} 
                      <span className="experience-company">@ {exp.company}</span>
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 500, marginTop: '0.25rem' }}>
                      {exp.location}, India
                    </p>
                  </div>
                  <span className="experience-date">
                    <Calendar size={14} /> {exp.period}
                  </span>
                </div>
                
                <div className="experience-desc">
                  {exp.desc.map((bullet, bIndex) => (
                    <p key={bIndex}>
                      <span className="desc-bullet"><Briefcase size={14} /></span>
                      <span>{bullet}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
