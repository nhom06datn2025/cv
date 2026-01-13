import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import { cvData } from '../data/cvData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <h2 className="section-title">Kinh nghiệm làm việc</h2>
        <div className="timeline">
          {cvData.experience.map((item) => (
            <div key={item.id} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3 className="role">{item.role}</h3>
                  <div className="company-info">
                    <span className="company"><Briefcase size={16} /> {item.company}</span>
                    <span className="period"><Calendar size={16} /> {item.period}</span>
                  </div>
                </div>
                {/* @ts-ignore */}
                <ul className="description-list">
                  {/* @ts-ignore */}
                  {Array.isArray(item.description) ? (
                    item.description.map((desc, index) => (
                      <li key={index}>{desc}</li>
                    ))
                  ) : (
                    <li>{item.description}</li>
                  )}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .experience-section {
          background-color: var(--bg-alt);
        }

        .timeline {
          max-width: 800px;
          margin: 0 auto;
          position: relative;
          padding-left: 30px;
        }

        .timeline::before {
          content: '';
          position: absolute;
          left: 30px;
          top: 0;
          transform: translateX(-50%);
          width: 2px;
          height: 100%;
          background-color: var(--border);
        }

        .timeline-item {
          margin-bottom: 3rem;
          position: relative;
          width: 100%;
          padding-left: 3rem;
        }

        .timeline-dot {
          position: absolute;
          width: 20px;
          height: 20px;
          background-color: var(--primary);
          border-radius: 50%;
          top: 0;
          border: 4px solid var(--bg);
          z-index: 10;
          left: 30px;
          transform: translateX(-50%);
        }

        .timeline-content {
          background: var(--bg);
          padding: 1.5rem;
          border-radius: var(--radius);
          box-shadow: var(--shadow);
          transition: transform 0.3s;
          text-align: left;
        }

        .timeline-content:hover {
          transform: translateY(-5px);
        }

        .timeline-header {
          margin-bottom: 1rem;
        }

        .company-info {
          display: flex;
          gap: 1rem;
          color: var(--text-light);
          font-size: 0.9rem;
          margin-top: 0.5rem;
          align-items: center;
          justify-content: flex-start;
        }

        .role {
          font-size: 1.25rem;
          font-weight: 700;
        }

        @media (max-width: 768px) {
           .timeline {
              padding-left: 0;
           }
           .timeline::before {
             left: 20px;
           }
           .timeline-dot {
             left: 20px;
           }
           .timeline-item {
             padding-left: 50px;
           }
        }

        .description-list {
            list-style-type: disc;
            padding-left: 1.5rem;
            margin-top: 0.5rem;
        }

        .description-list li {
            margin-bottom: 0.25rem;
            line-height: 1.5;
        }
      `}</style>
    </section>
  );
};
