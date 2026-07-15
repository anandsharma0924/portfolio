import React, { useState } from 'react';
import { ExternalLink, Layers } from 'lucide-react';
import shreeSaiImg from '../assets/shree_sai_property.png';
import shardaImg from '../assets/sharda_solution.png';
import tickviaImg from '../assets/tickvia.png';
import sanatanTourImg from '../assets/sanatan_tour.png';

const Github = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      title: "Shree Sai Kushwah Property",
      url: "https://shreesaikpd.com",
      githubUrl: "https://github.com/anandsharma0924",
      role: "Full-Stack Developer",
      desc: "Designed and developed a comprehensive property listing, searching, and inquiry portal. Features include a dynamic search filter, visual admin dashboard for properties, query submissions, and secure content management systems.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "AWS EC2"],
      category: "fullstack",
      image: shreeSaiImg
    },
    {
      title: "Sharda Solution",
      url: "https://shardasolutions.com",
      githubUrl: "https://github.com/anandsharma0924",
      role: "Full-Stack Developer",
      desc: "Developed the corporate interface and query routing backend for Sharda Solutions. Focused on client testimonials, responsive layout systems, customized enquiry forms, and backend dashboard reporting metrics.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "CSS Modules", "VPS Hosting"],
      category: "fullstack",
      image: shardaImg
    },
    {
      title: "Tickvia",
      url: "https://tickvia.com",
      githubUrl: "https://github.com/anandsharma0924",
      role: "Frontend Developer",
      desc: "Built highly interactive event ticketing and booking pages using React.js. Created fluid responsive widgets, calendar grids, client booking checkout pages, and connected endpoints to secure ticket APIs.",
      tags: ["React.js", "JavaScript (ES6+)", "REST APIs", "CSS Grid/Flexbox", "Responsive Design"],
      category: "frontend",
      image: tickviaImg
    },
    {
      title: "Sanatan Tour",
      url: "https://sanatan-tour.com",
      githubUrl: "https://github.com/anandsharma0924",
      role: "Full-Stack Developer",
      desc: "Developed a spiritual pilgrimage and regional holiday booking system with package customization, hotel booking categorization (2-star to 4-star), and enquiry routing forms.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Nodemailer", "Responsive Layout"],
      category: "fullstack",
      image: sanatanTourImg
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">My Creative Works</span>
          <h2 className="section-title">Featured Projects</h2>
        </div>

        {/* Filter Buttons */}
        <div className="projects-filter">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Projects
          </button>
          <button 
            className={`filter-btn ${filter === 'fullstack' ? 'active' : ''}`}
            onClick={() => setFilter('fullstack')}
          >
            Full-Stack (MERN)
          </button>
          <button 
            className={`filter-btn ${filter === 'frontend' ? 'active' : ''}`}
            onClick={() => setFilter('frontend')}
          >
            Frontend & UI
          </button>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div key={index} className="project-card glass-card">
              <div className="project-preview">
                <img 
                  src={project.image} 
                  alt={`${project.title} Mockup`} 
                  className="project-preview-img"
                />
                <span className="project-role-badge" style={{ position: 'absolute', bottom: '12px', left: '12px', zIndex: 10 }}>
                  {project.role}
                </span>
              </div>
              
              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                <div className="project-tags">
                  {project.tags.map((tag, tIndex) => (
                    <span key={tIndex} className="tag">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="project-footer">
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Layers size={12} /> {project.category === 'fullstack' ? 'Full-Stack' : 'Frontend'}
                </span>
                
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="project-link"
                    style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                  >
                    <Github size={15} /> Code
                  </a>
                  <a 
                    href={project.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="project-link"
                    style={{ fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                  >
                    Live <ExternalLink size={15} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
