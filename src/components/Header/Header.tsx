import { useThemeContext } from '../../hooks/useThemeContext';
import './Header.css';

export const Header = () => {
  const { theme, toggleTheme } = useThemeContext();

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <span>&lt;Dev /&gt;</span>
        </div>

        <nav className="nav">
          <a href="#about">О себе</a>
          <a href="#projects">Проекты</a>
          <a href="#resume">Резюме</a>
          <a href="#contact">Контакты</a>
        </nav>

        {/* Адаптивный переключатель (День / Ночь) */}
        <button
          className={`theme-landscape-switch ${theme}`}
          onClick={toggleTheme}
          aria-label="Переключить тему"
          type="button"
        >
          {/* Дневной фон (Светлая тема) */}
          <div className="bg-day">
            {/* Солнышко слева со свечением */}
            <div className="sun-glow" />
            <div className="sun-icon" />

            {/* Песчаные дюны/горы */}
            <div className="mountains-day">
              <svg
                viewBox="0 0 100 40"
                preserveAspectRatio="none"
              >
                <polygon
                  points="0,40 25,18 55,40"
                  fill="#e8a848"
                />
                <polygon
                  points="20,40 50,12 85,40"
                  fill="#c9822b"
                />
                <polygon
                  points="50,40 75,22 100,40"
                  fill="#df9838"
                />
              </svg>
            </div>
          </div>

          {/* Ночной фон (Темная тема) */}
          <div className="bg-night">
            <svg
              className="crescent-moon"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12.3 2a10 10 0 0 0 9.2 12.3 8.5 8.5 0 1 1-9.2-12.3z" />
            </svg>
            <span className="star star-1">★</span>
            <span className="star star-2">★</span>
            <span className="star star-3">★</span>
            <span className="star star-4">★</span>

            <div className="mountains-night">
              <svg
                viewBox="0 0 100 40"
                preserveAspectRatio="none"
              >
                <polygon
                  points="0,40 25,15 50,40"
                  fill="#2d4253"
                />
                <polygon
                  points="30,40 60,10 90,40"
                  fill="#1b2a37"
                />
                <polygon
                  points="55,40 80,18 100,40"
                  fill="#243342"
                />
              </svg>
            </div>
          </div>

          {/* Движущийся круг (Ползунок) */}
          <span className={`switch-thumb ${theme}`} />
        </button>
      </div>
    </header>
  );
};
