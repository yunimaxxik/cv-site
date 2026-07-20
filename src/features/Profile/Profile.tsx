import './Profile.css';

export const Profile = () => {
  return (
    <section
      id="profile"
      className="profile-section"
    >
      <div className="profile-container">
        <div className="profile-avatar">
          <img
            src="https://via.placeholder.com/180"
            alt="Фото профиля"
            loading="lazy"
          />
        </div>
        <div className="profile-info">
          <h1 className="profile-name">Никита Глазков</h1>
          <p className="profile-title">Junior Frontend Developer</p>
          <p className="profile-subtitle">
            Создаю быстрые, адаптивные и удобные веб-приложения на React &
            TypeScript.
          </p>
          <div className="profile-actions">
            <a
              href="#contact"
              className="btn btn-primary"
            >
              Связаться
            </a>
            <a
              href="#projects"
              className="btn btn-secondary"
            >
              Мои проекты
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
