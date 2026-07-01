import './Contact.css';

const Contact = () => {
  return (
    <section>
      <h2 className="section-title">Контакты</h2>
      <div className="contacts-grid">
        <a
          href="mailto:nicxefonn@yandex.ru"
          className="contact-item"
        >
          Yandex Mail
        </a>
        <a
          href="https://t.me/yunimaxxik"
          className="contact-item"
          target="_blank"
        >
          Telegram
        </a>
        <a
          href="https://vk.ru/yunimaxxik"
          className="contact-item"
          target="_blank"
        >
          VK
        </a>
        <a
          href="https://github.com/yunimaxxik"
          className="contact-item"
          target="_blank"
        >
          GitHub / yunimaxxik
        </a>
      </div>
    </section>
  );
};

export default Contact;
