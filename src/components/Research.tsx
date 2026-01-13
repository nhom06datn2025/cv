import React, { useState } from 'react';
import { Microscope, X } from 'lucide-react';
import { cvData } from '../data/cvData';

export const Research: React.FC = () => {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    // @ts-ignore
    if (!cvData.research || cvData.research.length === 0) return null;

    return (
        <section id="research" className="section research-section">
            <div className="container">
                <h2 className="section-title">Nghiên cứu khoa học</h2>
                <div className="research-grid">
                    {/* @ts-ignore */}
                    {cvData.research.map((item) => (
                        <div key={item.id} className="research-card">
                            {/* @ts-ignore */}
                            {item.image ? (
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="research-image clickable-image"
                                    onClick={() => setSelectedImage(item.image)}
                                />
                            ) : (
                                <div className="icon-wrapper">
                                    <Microscope size={32} />
                                </div>
                            )}
                            <div className="research-content">
                                <h3 className="research-title">{item.title}</h3>
                                <div className="research-meta">
                                    <span className="role">{item.role}</span>
                                    <span className="period">{item.period}</span>
                                </div>
                                <p className="research-desc">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selectedImage && (
                <div className="lightbox-overlay" onClick={() => setSelectedImage(null)}>
                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-button" onClick={() => setSelectedImage(null)}>
                            <X size={24} />
                        </button>
                        <img src={selectedImage} alt="Research Detail" className="lightbox-image" />
                    </div>
                </div>
            )}

            <style>{`
        .research-section {
            background-color: var(--bg);
        }

        .research-grid {
            max-width: 900px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            gap: 2rem;
        }

        .research-card {
            display: flex;
            gap: 2rem;
            padding: 2rem;
            background: var(--bg-alt);
            border-radius: var(--radius);
            box-shadow: var(--shadow);
            align-items: flex-start;
            transition: transform 0.3s;
        }

        .research-card:hover {
            transform: translateY(-5px);
        }

        .icon-wrapper {
            background: var(--primary);
            color: white;
            padding: 1rem;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }

        .research-image {
            width: 120px;
            height: 120px;
            object-fit: cover;
            border-radius: var(--radius);
            flex-shrink: 0;
        }

        .research-content {
            flex: 1;
        }

        .research-title {
            font-size: 1.25rem;
            color: var(--primary);
            margin-bottom: 0.5rem;
        }

        .research-meta {
            display: flex;
            gap: 1rem;
            font-size: 0.9rem;
            color: var(--text-light);
            margin-bottom: 1rem;
            font-weight: 600;
        }

        .research-desc {
            line-height: 1.6;
        }

        @media (max-width: 600px) {
            .research-card {
                flex-direction: column;
                gap: 1rem;
                text-align: center;
                align-items: center;
            }
            .research-meta {
                justify-content: center;
            }
        }

        .lightbox-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.85);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        }

        .lightbox-content {
            max-width: 90%;
            max-height: 90%;
            border-radius: var(--radius);
            box-shadow: 0 0 20px rgba(0, 0, 0, 0.5);
            animation: zoomIn 0.3s ease;
        }

        .lightbox-image {
            width: 100%;
            height: auto;
            max-height: 90vh;
            object-fit: contain;
            display: block;
            border-radius: var(--radius);
        }

        .close-button {
            position: absolute;
            top: 20px;
            right: 20px;
            background: rgba(255, 255, 255, 0.1);
            border: none;
            color: white;
            padding: 10px;
            border-radius: 50%;
            cursor: pointer;
            transition: background 0.2s;
        }

        .close-button:hover {
            background: rgba(255, 255, 255, 0.3);
        }

        .clickable-image {
            cursor: zoom-in;
            transition: transform 0.2s;
        }

        .clickable-image:hover {
            transform: scale(1.05);
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes zoomIn {
            from { transform: scale(0.9); }
            to { transform: scale(1); }
        }
      `}</style>
        </section>
    );
};
