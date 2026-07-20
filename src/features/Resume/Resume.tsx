import { useState } from 'react';
import { RESUME_DATA } from '../../data/portfolioData';
import './Resume.css';

type Tab = 'skills' | 'education' | 'experience';

export const Resume = () => {
  const [activeTab, setActiveTab] = useState<Tab>('skills');

  return (
    <section
      id="resume"
      className="resume-section"
    >
      <div className="section-container">
        <h2 className="section-title">Интерактивное резюме</h2>

        <div className="resume-tabs">
          <button
            className={`tab-btn ${activeTab === 'skills' ? 'active' : ''}`}
            onClick={() => setActiveTab('skills')}
          >
            Навыки
          </button>
          <button
            className={`tab-btn ${activeTab === 'education' ? 'active' : ''}`}
            onClick={() => setActiveTab('education')}
          >
            Образование
          </button>
          <button
            className={`tab-btn ${activeTab === 'experience' ? 'active' : ''}`}
            onClick={() => setActiveTab('experience')}
          >
            Опыт
          </button>
        </div>

        <div className="resume-content">
          {activeTab === 'skills' && (
            <div className="skills-grid">
              {RESUME_DATA.skills.map((skill) => (
                <div
                  key={skill}
                  className="skill-card"
                >
                  {skill}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'education' && (
            <div className="timeline">
              {RESUME_DATA.education.map((item, i) => (
                <div
                  key={i}
                  className="timeline-item"
                >
                  <span className="timeline-period">{item.period}</span>
                  <h3>{item.degree}</h3>
                  <p>{item.institution}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'experience' && (
            <div className="timeline">
              {RESUME_DATA.experience.map((item, i) => (
                <div
                  key={i}
                  className="timeline-item"
                >
                  <span className="timeline-period">{item.period}</span>
                  <h3>
                    {item.position} — {item.company}
                  </h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
