import { useState } from 'react';
import './Resume.css';

const Resume = () => {
  const [activeTab, setActiveTab] = useState('edu');

  const tabs = [
    {
      id: 'edu',
      label: '🎓 Образование',
      content: (
        <ul>
          <li>
            <strong>Финансовый университет при Правительстве РФ</strong> —
            Бакалавр, Прикладные информационные системы в экономике и финансах
            (2024–2029)
          </li>
          <li>
            <strong>Колледж информатики и программирования</strong> — СПО,
            Программирование в компьютерных системах (2020–2024)
          </li>
        </ul>
      )
    },
    {
      id: 'skills',
      label: '⚙️ Навыки',
      content: (
        <div>
          <span className="project-tech">JavaScript/TypeScript</span>
          <span className="project-tech">React / Next.js</span>
          <span className="project-tech">SASS / CSS / CSS Modules</span>
          <span className="project-tech">Git & CI/CD</span>
          <span className="project-tech">WebPack / Vite</span>
          <span className="project-tech">Babel</span>
          <span className="project-tech">ESLint</span>
          <span className="project-tech">Jest</span>
        </div>
      )
    }
  ];

  return (
    <section>
      <h2 className="section-title">📄 Интерактивное резюме</h2>
      <div className="resume-tabs">
        <div className="tab-buttons">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="tab-content">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`tab-pane ${activeTab === tab.id ? 'active-pane' : ''}`}
            >
              {tab.content}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Resume;
