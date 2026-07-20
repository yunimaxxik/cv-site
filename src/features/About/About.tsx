import './About.css';

export const About = () => {
  return (
    <section
      id="about"
      className="about-section"
    >
      <div className="section-container">
        <h2 className="section-title">О себе</h2>
        <div className="about-card">
          <p>
            Привет! Я занимаюсь веб-разработкой, фокусируясь на Frontend-стеке
            (React, TypeScript, JavaScript). Уделяю большое внимание чистоте
            кода, производительности и удобству пользователей (UX/UI).
          </p>
          <p style={{ marginTop: '1rem' }}>
            Постоянно изучаю новые технологии, пишу пет-проекты и
            экспериментирую с инструментами сборки и тестирования.
          </p>
        </div>
      </div>
    </section>
  );
};
