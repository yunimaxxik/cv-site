const Contact = () => {
  return (
    <section>
      <h2 className="section-title">📫 Контакты</h2>
      <div className="contacts-grid">
        <a
          href="mailto:alexey@example.com"
          className="contact-item"
        >
          ✉️ alexey@example.com
        </a>
        <a
          href="tel:+79211234567"
          className="contact-item"
        >
          📞 +7 (921) 123-45-67
        </a>
        <a
          href="#"
          className="contact-item"
          target="_blank"
        >
          💼 Telegram
        </a>
        <a
          href="#"
          className="contact-item"
          target="_blank"
        >
          🐙 GitHub / alex-smirnov
        </a>
        <a
          href="#"
          className="contact-item"
          target="_blank"
        >
          🔗 LinkedIn
        </a>
      </div>
    </section>
  );
};

export default Contact;
