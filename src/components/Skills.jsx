import React from 'react';
import { Code2, Server, Database, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Code2 size={24} />,
      skills: [
        { name: "React.js", level: 90 },
        { name: "JavaScript (ES6+)", level: 85 },
        { name: "HTML5 & CSS3", level: 90 },
        { name: "Responsive & Reusable UI", level: 92 }
      ]
    },
    {
      title: "Backend Development",
      icon: <Server size={24} />,
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 85 },
        { name: "REST APIs", level: 90 },
        { name: "Secure Authentication (JWT)", level: 88 }
      ]
    },
    {
      title: "Databases & Storage",
      icon: <Database size={24} />,
      skills: [
        { name: "MongoDB", level: 80 },
        { name: "MySQL", level: 80 },
        { name: "Query Optimization", level: 82 },
        { name: "Data Modeling", level: 85 }
      ]
    },
    {
      title: "Tools & Deployments",
      icon: <Wrench size={24} />,
      skills: [
        { name: "AWS EC2 & RDS", level: 78 },
        { name: "VPS Deployment", level: 80 },
        { name: "GitHub & Postman", level: 88 },
        { name: "Docker & Core Java", level: 70 }
      ]
    }
  ];

  return (
    <section id="skills" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Technical Competence</span>
          <h2 className="section-title">Core Skills</h2>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, catIndex) => (
            <div key={catIndex} className="skills-card glass-card">
              <div className="skills-card-header">
                <div className="skills-card-icon">{category.icon}</div>
                <h3 className="skills-card-title">{category.title}</h3>
              </div>
              <div className="skill-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="skill-progress-bar">
                      <div 
                        className="skill-progress" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="glass-card" style={{ marginTop: '3rem', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', textAlign: 'center', background: 'linear-gradient(135deg, rgba(var(--accent-rgb), 0.05), rgba(236, 72, 153, 0.05))' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800 }}>
            Modern Tech Stack & Best Practices
          </h3>
          <p style={{ maxWidth: '750px', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            I build modern web apps using the MERN stack (MongoDB, Express, React, Node.js). I focus on mobile-first designs, clean folder structures, robust schema validation, secure APIs, and automated deployment scripts using Git and AWS servers.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
