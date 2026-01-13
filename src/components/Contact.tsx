import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { cvData } from '../data/cvData';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Liên hệ</h2>
        <div className="contact-wrapper">
          <div className="contact-info">
            <h3>Thông tin liên hệ</h3>
            <p>Tôi luôn tìm kiếm những cơ hội mới. Nếu có bất kỳ câu hỏi nào trong lĩnh vực IoT/Firmware, đừng ngần ngại liên hệ!</p>

            <div className="contact-details">
              <div className="contact-item">
                <div className="icon-box"><Mail size={24} /></div>
                <div>
                  <h4>Email</h4>
                  <a href={`mailto:${cvData.personalInfo.email}`}>{cvData.personalInfo.email}</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="icon-box"><Phone size={24} /></div>
                <div>
                  <h4>Số điện thoại</h4>
                  <a href={`tel:${cvData.personalInfo.phone}`}>{cvData.personalInfo.phone}</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="icon-box"><MapPin size={24} /></div>
                <div>
                  <h4>Địa chỉ</h4>
                  <p>{cvData.personalInfo.location}</p>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label htmlFor="name">Họ tên</label>
              <input type="text" id="name" placeholder="Nhập họ tên của bạn" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="Nhập email của bạn" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Lời nhắn</label>
              <textarea id="message" rows={5} placeholder="Nhập nội dung tin nhắn" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary">
              <Send size={18} /> Gửi tin nhắn
            </button>
          </form>
        </div>
      </div>

      <style>{`
        .contact-wrapper {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 4rem;
          align-items: flex-start;
        }

        .contact-info h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }

        .contact-info p {
          color: var(--text-light);
          margin-bottom: 2rem;
        }

        .contact-details {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .icon-box {
          width: 50px;
          height: 50px;
          background: var(--bg-alt);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary);
        }

        .contact-item h4 {
          font-size: 1.1rem;
          margin-bottom: 0.25rem;
        }

        .contact-form {
          background: var(--bg-alt);
          padding: 2.5rem;
          border-radius: var(--radius);
          box-shadow: var(--shadow);
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid var(--border);
          border-radius: var(--radius);
          background: var(--bg);
          color: var(--text);
          font-family: inherit;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--primary);
        }

        @media (max-width: 768px) {
          .contact-wrapper {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};
