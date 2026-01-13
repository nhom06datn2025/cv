import React from 'react';
import { cvData } from '../data/cvData';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Kỹ năng chuyên môn</h2>
        <div className="skills-grid">
          {cvData.skills.map((skill, index) => (
            <div key={index} className="skill-item">
              <div className="skill-info">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percentage">{skill.level}%</span>
              </div>
              <div className="skill-bar-bg">
                <div
                  className="skill-bar-fill"
                  style={{ width: `${skill.level}%`, animationDelay: `${index * 0.1}s` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="education-container" style={{ marginTop: '4rem' }}>
          <h2 className="section-title">Học vấn & Chứng chỉ</h2>
          <div className="education-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', maxWidth: '900px', margin: '0 auto' }}>
            <div className="education-column">
              <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>Học vấn</h3>
              {cvData.education.map(edu => (
                <div key={edu.id} className="edu-item" style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ fontWeight: 'bold' }}>{edu.school}</h4>
                  <p>{edu.degree} ({edu.period})</p>
                  <p style={{ color: 'var(--text-light)' }}>{edu.description}</p>
                </div>
              ))}
            </div>
            <div className="certificates-column">
              <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>Chứng chỉ</h3>
              <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem' }}>
                {cvData.certificates.map((cert, i) => (
                  <li key={i} style={{ marginBottom: '0.5rem' }}>{cert}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 3rem;
          max-width: 900px;
          margin: 0 auto;
        }

        .skill-info {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.5rem;
          font-weight: 600;
        }

        .skill-bar-bg {
          height: 10px;
          background-color: var(--border);
          border-radius: 5px;
          overflow: hidden;
        }

        .skill-bar-fill {
          height: 100%;
          background-color: var(--primary);
          border-radius: 5px;
          width: 0;
          animation: fillBar 1.5s ease-out forwards;
        }

        @keyframes fillBar {
          from { width: 0; }
        }

        @media (max-width: 768px) {
          .skills-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .education-grid {
             grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
