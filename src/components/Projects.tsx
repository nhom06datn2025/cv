import React from 'react';
import { ExternalLink, Youtube, FileText } from 'lucide-react';
import { cvData } from '../data/cvData';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">Dự án tiêu biểu</h2>
        <div className="projects-grid">
          {cvData.projects.map((project) => (
            <div key={project.id} className="project-card">
              {project.image && <img src={project.image} alt={project.title} className="project-image" />}
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="tech-stack">
                  {project.tech.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  {/* @ts-ignore */}
                  {project.videoUrl && (
                    <a href={project.videoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                      <Youtube size={16} /> Video
                    </a>
                  )}
                  {/* @ts-ignore */}
                  {project.docsUrl && (
                    <a href={project.docsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                      <FileText size={16} /> Báo cáo
                    </a>
                  )}
                  <a href={project.link} className="btn btn-outline btn-sm">
                    <ExternalLink size={16} /> Chi tiết
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .projects-section {
          background-color: var(--bg-alt);
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .project-card {
          background: var(--bg);
          border-radius: var(--radius);
          box-shadow: var(--shadow);
          overflow: hidden;
          transition: transform 0.3s;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .project-image {
          width: 100%;
          height: 200px;
          object-fit: cover;
          border-bottom: 1px solid var(--border);
        }

        .project-card:hover {
          transform: translateY(-5px);
        }

        .project-content {
          padding: 2rem;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .project-title {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: var(--primary);
        }

        .project-description {
          color: var(--text-light);
          margin-bottom: 1.5rem;
          flex: 1;
        }

        .tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .tech-tag {
          font-size: 0.8rem;
          padding: 0.25rem 0.75rem;
          background-color: var(--bg-alt);
          border-radius: 20px;
          border: 1px solid var(--border);
          font-weight: 500;
        }

        .project-links {
          display: flex;
          gap: 1rem;
        }

        .btn-sm {
          padding: 0.5rem 1rem;
          font-size: 0.9rem;
        }
      `}</style>
    </section>
  );
};
