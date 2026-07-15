import React from 'react';
import { Brain, ShieldCheck, Search, Award, FileText } from 'lucide-react';

const About = () => {
  const softSkills = [
    {
      icon: <Brain size={20} />,
      title: "Critical Thinking",
      desc: "Analyzing complex challenges, identifying potential bottlenecks, and designing robust programmatic architectures."
    },
    {
      icon: <ShieldCheck size={20} />,
      title: "Work Ethics",
      desc: "Committed to delivering clean, scalable code on time, taking accountability, and participating in collaborative team reviews."
    },
    {
      icon: <Search size={20} />,
      title: "Attention to Detail",
      desc: "Ensuring pixel-perfect responsive layouts, securing endpoints with role-based access, and optimizing SQL/NoSQL queries."
    }
  ];

  const certifications = [
    {
      title: "Internship Completion Certificate",
      issuer: "Zeeweesoft, Indore",
      desc: "Successfully completed 8 months of intensive hands-on experience building responsive layouts and React components.",
      icon: <FileText size={22} />,
      tag: "React.js"
    },
    {
      title: "Basic Java Certificate",
      issuer: "HackerRank Certification",
      desc: "Demonstrated programming logic proficiency and knowledge of core Java principles including OOP and data structures.",
      icon: <Award size={22} />,
      tag: "Java (Core)"
    }
  ];

  return (
    <section id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Get To Know Me</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-grid">
          <div className="about-left">
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 800, marginBottom: '1rem' }}>
              Passionate MERN-Stack Developer Based in Indore, India
            </h3>
            <p className="about-text">
              I am a Full-Stack Developer with over a year of corporate industry experience coupled with an additional 8-month intensive internship. My development philosophy revolves around writing clean, modular, and maintainable code. I focus on creating responsive frontends and secure, highly optimized backends.
            </p>
            <p className="about-text" style={{ marginTop: '0.75rem' }}>
              I enjoy bridging the gap between design and functionality. I deploy and manage databases on AWS RDS and set up scalable node applications on AWS EC2 or VPS servers. Currently, I'm pursuing my Master of Computer Applications (MCA) to further deepen my theoretical computer science foundations.
            </p>
            
            <div className="soft-skills-container">
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginTop: '1rem' }}>
                Soft Skills
              </h4>
              {softSkills.map((skill, index) => (
                <div key={index} className="soft-skill-card glass-card">
                  <div className="soft-skill-icon">{skill.icon}</div>
                  <div className="soft-skill-info">
                    <h4>{skill.title}</h4>
                    <p>{skill.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-right">
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 800, marginBottom: '1.5rem' }}>
              Certifications & Credentials
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {certifications.map((cert, index) => (
                <div key={index} className="credential-card glass-card">
                  <span className="credential-badge">{cert.tag}</span>
                  <div className="credential-content">
                    <div className="credential-icon">{cert.icon}</div>
                    <div className="credential-info">
                      <h3>{cert.title}</h3>
                      <p style={{ fontWeight: 600, color: 'var(--accent-color)', fontSize: '0.9rem' }}>{cert.issuer}</p>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{cert.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem', background: 'linear-gradient(135deg, rgba(var(--accent-rgb), 0.03), rgba(236, 72, 153, 0.03))' }}>
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700 }}>
                What I Value in Development
              </h4>
              <ul style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--accent-color)' }}>✓</span> Modular & Reusable Component Architecture
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--accent-color)' }}>✓</span> Scalable REST APIs with Secure Role-Based Auth
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--accent-color)' }}>✓</span> Database Query Optimization & Indexing
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--accent-color)' }}>✓</span> Cloud Deployment & CI/CD Best Practices
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
