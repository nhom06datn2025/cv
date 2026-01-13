import React from 'react';
import { cvData } from '../data/cvData';

export const About: React.FC = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">Giới thiệu</h2>
        <div className="about-content">
          <p className="about-text">{cvData.personalInfo.about}</p>

          <div className="info-grid">
            <div className="info-item">
              <span className="label">Họ tên:</span>
              <span className="value">{cvData.personalInfo.name}</span>
            </div>
            <div className="info-item">
              <span className="label">Email:</span>
              <span className="value">{cvData.personalInfo.email}</span>
            </div>
            <div className="info-item">
              <span className="label">Số điện thoại:</span>
              <span className="value">{cvData.personalInfo.phone}</span>
            </div>
            <div className="info-item">
              <span className="label">Địa chỉ:</span>
              <span className="value">{cvData.personalInfo.location}</span>
            </div>
          </div>

          <div className="objectives-container card-style">
            <h3 className="section-subtitle">Mục tiêu nghề nghiệp</h3>
            <ul className="objectives-list">
              {cvData.objectives.map((obj, index) => (
                <li key={index}>{obj}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <style>{`
        .about-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .about-text {
          font-size: 1.1rem;
          text-align: center;
          margin-bottom: 3rem;
          color: var(--text-light);
        }

        .info-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
          margin-bottom: 3rem;
        }
        
        /* Reuse generic card style for both info-grid and objectives */
        .info-grid, .card-style {
          background: var(--bg-alt);
          padding: 2rem;
          border-radius: var(--radius);
          box-shadow: var(--shadow);
        }

        .info-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .label {
          font-weight: 600;
          color: var(--primary);
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .value {
          font-size: 1.1rem;
          font-weight: 500;
        }

        .section-subtitle {
           font-size: 1.5rem;
           margin-bottom: 1.5rem;
           color: var(--primary);
           text-align: center;
           font-weight: 700;
        }

        .objectives-container {
            margin-top: 2rem;
        }

        .objectives-list {
            list-style-type: none;
            padding-left: 0;
            color: var(--text-light);
            text-align: center;
        }

        .objectives-list li {
            margin-bottom: 0.75rem;
            line-height: 1.6;
            font-size: 1rem;
        }

        @media (max-width: 600px) {
          .info-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};
