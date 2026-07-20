import './Footer.css';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-info">
          <p className="footer-logo">&lt;Noxis /&gt;</p>
          <p className="footer-description">
            Сайт-визитка Frontend-разработчика. Разработано с использованием
            React & TypeScript.
          </p>
        </div>

        <div className="footer-links">
          <h4>Навигация</h4>
          <ul>
            <li>
              <a href="#about">О себе</a>
            </li>
            <li>
              <a href="#projects">Проекты</a>
            </li>
            <li>
              <a href="#resume">Резюме</a>
            </li>
            <li>
              <a href="#contact">Контакты</a>
            </li>
          </ul>
        </div>

        <div className="footer-socials">
          <h4>Соцсети</h4>
          <div className="social-links">
            <a
              href="https://github.com/yunimaxxik"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://t.me/yunimaxxik"
              target="_blank"
              rel="noopener noreferrer"
            >
              Telegram
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Все права защищены.</p>
      </div>
    </footer>
  );
};
