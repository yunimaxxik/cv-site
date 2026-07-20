import './Contact.css';

export const Contact = () => {
  return (
    <section
      id="contact"
      className="contact-section"
    >
      <div className="section-container">
        <h2 className="section-title">Контакты</h2>
        <div className="contact-grid">
          <div className="contact-item">
            <h4>Telegram</h4>
            <a
              href="https://t.me/yunimaxxik"
              target="_blank"
              rel="noopener noreferrer"
            >
              @yunimaxxik
            </a>
          </div>
          <div className="contact-item">
            <h4>Email</h4>
            <a href="mailto:Nicxefonn@yandex.ru">Nicxefonn@yandex.ru</a>
          </div>
          <div className="contact-item">
            <h4>GitHub</h4>
            <a
              href="https://github.com/yunimaxxik"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/yunimaxxik
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
