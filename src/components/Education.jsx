import React from 'react';
import { GraduationCap, BookOpen, School } from 'lucide-react';

const Education = () => {
  const educationList = [
    {
      year: "2025 - Present",
      degree: "Master of Computer Applications (MCA)",
      school: "Mahakal Institute of Technology (MIT), Ujjain",
      university: "RGPV University",
      desc: "Pursuing postgraduate studies specializing in advanced computer applications, algorithm designs, system architectures, and software engineering methodologies.",
      icon: <GraduationCap size={24} />
    },
    {
      year: "2021 - 2024",
      degree: "Bachelor of Science (B.Sc.)",
      school: "Devi Ahilya Vishwavidyalaya (DAVV), Indore",
      university: "DAVV University",
      desc: "Graduated with foundations in computing science, mathematics, and logical frameworks. Gained solid foundational knowledge in object-oriented programming principles.",
      icon: <BookOpen size={24} />
    },
    {
      year: "2019 - 2020",
      degree: "Higher Secondary Certificate (12th)",
      school: "MP Board of Secondary Education",
      university: "State Board",
      desc: "Completed secondary education specializing in Science (Physics, Chemistry, Mathematics) with core foundations in logic and analytic problem solving.",
      icon: <School size={24} />
    }
  ];

  return (
    <section id="education">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Academic Background</span>
          <h2 className="section-title">Education</h2>
        </div>

        <div className="education-grid">
          {educationList.map((edu, index) => (
            <div key={index} className="education-card glass-card">
              <div className="education-icon">{edu.icon}</div>
              <div className="education-info">
                <span className="education-year">{edu.year}</span>
                <h3 className="education-degree">{edu.degree}</h3>
                <h4 className="education-school">{edu.school}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>{edu.university}</p>
                <p className="education-desc" style={{ marginTop: '0.5rem' }}>{edu.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
