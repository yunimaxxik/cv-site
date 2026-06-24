import './Profile.css';
const Profile = () => {
  return (
    <section>
      <div className="profile">
        <div className="profile-photo">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="Фото разработчика"
            loading="eager"
            width="180"
            height="180"
          />
        </div>
        <div className="profile-info">
          <h1>Никита Глазков</h1>
          <div className="tagline">Frontend разработчик</div>
          <p className="desc">
            Создаю современные, адаптивные веб-интерфейсы. Ищу позицию стажёра
            или junior frontend-разработчика. Готов осваивать React и
            современные инструменты. Ответственный, внимательный к деталям, умею
            работать в команде и самостоятельно изучать новое.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Profile;
