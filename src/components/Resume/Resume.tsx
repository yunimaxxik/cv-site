const Resume = () => {
  return (
    <section>
      <h2 className="section-title">📄 Интерактивное резюме</h2>
      <div className="resume-tabs">
        <div className="tab-buttons">
          <button
            className="tab-btn active"
            data-tab="exp"
          >
            💼 Опыт работы
          </button>
          <button
            className="tab-btn"
            data-tab="edu"
          >
            🎓 Образование
          </button>
          <button
            className="tab-btn"
            data-tab="skills"
          >
            ⚙️ Навыки
          </button>
        </div>
        <div className="tab-content">
          <div
            className="tab-pane active-pane"
            id="exp"
          >
            <ul>
              <li>
                <strong>Senior Frontend Developer, TechCorp</strong> (2022–н.в.)
                — Разработка SPA на React, внедрение TypeScript, оптимизация
                производительности.
              </li>
              <li>
                <strong>Fullstack-разработчик, WebStudio</strong> (2020–2022) —
                Создание REST API (Node.js, Express), интеграция с PostgreSQL,
                разработка клиентской части на Vue.
              </li>
              <li>
                <strong>Junior Web Developer, Freelance</strong> (2018–2020) —
                Верстка и создание сайтов на заказ, поддержка проектов.
              </li>
            </ul>
          </div>
          <div
            className="tab-pane"
            id="edu"
          >
            <ul>
              <li>
                <strong>СПбПУ Петра Великого</strong> — Магистр, Информационные
                системы (2020–2022)
              </li>
              <li>
                <strong>ИТМО</strong> — Бакалавр, Программная инженерия
                (2016–2020)
              </li>
              <li>
                Сертификаты: React Advanced (2023), Node.js Design Patterns
                (2022)
              </li>
            </ul>
          </div>
          <div
            className="tab-pane"
            id="skills"
          >
            <div>
              <span className="project-tech">JavaScript/TypeScript</span>
              <span className="project-tech">React / Next.js</span>
              <span className="project-tech">Vue / Pinia</span>
              <span className="project-tech">Node.js / Express</span>
              <span className="project-tech">Python / FastAPI</span>
              <span className="project-tech">Tailwind / CSS-in-JS</span>
              <span className="project-tech">Git & CI/CD</span>
              <span className="project-tech">PWA & Web Vitals</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
