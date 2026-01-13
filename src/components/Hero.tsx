import React from 'react';
import { Download, Mail } from 'lucide-react';
import { cvData } from '../data/cvData';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="hero section">
      <div className="container hero-content">
        <div className="hero-text">
          <span className="greeting">Xin chào, tôi là</span>
          <h1 className="name">{cvData.personalInfo.name}</h1>
          <h2 className="role">{cvData.personalInfo.role}</h2>
          <p className="location">{cvData.personalInfo.location}</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              <Mail size={18} /> Liên hệ
            </a>
            <button className="btn btn-outline">
              <Download size={18} /> Tải CV
            </button>
          </div>
        </div>
        <div className="hero-image">
          {/* @ts-ignore */}
          {cvData.personalInfo.avatar ? (
            // @ts-ignore
            <img src={cvData.personalInfo.avatar} alt={cvData.personalInfo.name} className="avatar-image" />
          ) : (
            <div className="avatar-placeholder">
              {cvData.personalInfo.name.charAt(0)}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .hero {
          min-height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.95) 100%), url('/assets/hero-bg.png');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          color: white; /* Force white text on dark bg */
        }

        .hero-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4rem;
        }

        .hero-text {
          flex: 1;
        }

        .greeting {
          font-size: 1.25rem;
          color: var(--primary);
          font-weight: 600;
          margin-bottom: 0.5rem;
          display: block;
        }

        .name {
          font-size: 4rem;
          line-height: 1.1;
          margin-bottom: 1rem;
          background: linear-gradient(to right, var(--primary), var(--primary-dark));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .role {
          font-size: 2rem;
          color: var(--text-light);
          margin-bottom: 1rem;
          font-weight: 500;
        }

        .location {
          margin-bottom: 2rem;
          font-size: 1.1rem;
        }

        .hero-actions {
          display: flex;
          gap: 1rem;
        }

        .hero-image {
          flex: 1;
          display: flex;
          justify-content: center;
        }

        .avatar-image {
          width: 300px;
          height: 300px;
          object-fit: cover;
          border-radius: 50%;
          border: 8px solid var(--bg);
          box-shadow: var(--shadow);
          animation: float 6s ease-in-out infinite;
        }

        .avatar-placeholder {
          width: 300px;
          height: 300px;
          background: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 8rem;
          color: white;
          border: 8px solid var(--bg);
          box-shadow: var(--shadow);
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }

        @media (max-width: 768px) {
          .hero-content {
            flex-direction: column-reverse;
            text-align: center;
            gap: 2rem;
          }
          
          .hero-actions {
            justify-content: center;
          }

          .name {
            font-size: 2.5rem;
          }
          
          .avatar-placeholder {
            width: 200px;
            height: 200px;
            font-size: 5rem;
          }
        }
      `}</style>
    </section>
  );
};
