import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Github, Linkedin, Mail } from 'lucide-react';
import { cvData } from '../data/cvData';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
    }
  }, []);

  useEffect(() => {
    if (isDark) {
      document.body.style.backgroundColor = 'var(--bg)';
      document.body.style.color = 'var(--text)';
      document.documentElement.classList.add('dark-mode');
    } else {
      document.body.style.backgroundColor = 'var(--bg)';
      document.body.style.color = 'var(--text)';
      document.documentElement.classList.remove('dark-mode');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className={`app-container ${isDark ? 'dark' : 'light'}`}>
      <header className="header">
        <div className="container header-content">
          <h1 className="logo">{cvData.personalInfo.name}</h1>

          <nav className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <a href="#hero" onClick={() => setIsMenuOpen(false)}>Trang chủ</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>Giới thiệu</a>
            <a href="#experience" onClick={() => setIsMenuOpen(false)}>Kinh nghiệm</a>
            <a href="#projects" onClick={() => setIsMenuOpen(false)}>Dự án</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>Liên hệ</a>
          </nav>

          <div className="header-actions">
            <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle Theme">
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={toggleMenu} className="menu-toggle" aria-label="Toggle Menu">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        {children}
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <p>&copy; {new Date().getFullYear()} {cvData.personalInfo.name}. All rights reserved.</p>
          <div className="social-links">
            <a href={cvData.personalInfo.socials.github} target="_blank" rel="noopener noreferrer"><Github size={20} /></a>
            <a href={cvData.personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={20} /></a>
            <a href={`mailto:${cvData.personalInfo.email}`}><Mail size={20} /></a>
          </div>
        </div>
      </footer>

      <style>{`
        .header {
          position: sticky;
          top: 0;
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--border);
          z-index: 1000;
        }
        @media (prefers-color-scheme: dark) {
           .header { background: rgba(15, 23, 42, 0.8); }
        }
        
        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 70px;
        }

        .logo {
          font-weight: 700;
          font-size: 1.5rem;
          color: var(--primary);
        }

        .nav-links {
          display: flex;
          gap: 2rem;
        }
        
        .nav-links a {
          font-weight: 500;
          transition: color 0.2s;
        }
        
        .nav-links a:hover {
          color: var(--primary);
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .menu-toggle {
          display: none;
        }

        .footer {
          background: var(--bg-alt);
          padding: 2rem 0;
          margin-top: 4rem;
          border-top: 1px solid var(--border);
        }

        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .social-links {
          display: flex;
          gap: 1rem;
        }

        @media (max-width: 768px) {
          .menu-toggle { display: block; }
          .nav-links {
            position: fixed;
            top: 70px;
            left: 0;
            width: 100%;
            height: calc(100vh - 70px);
            background: var(--bg);
            flex-direction: column;
            align-items: center;
            justify-content: center;
            transform: translateX(100%);
            transition: transform 0.3s ease;
          }
          .nav-links.active {
            transform: translateX(0);
          }
          .footer-content {
            flex-direction: column;
            gap: 1rem;
          }
        }
      `}</style>
    </div>
  );
};
