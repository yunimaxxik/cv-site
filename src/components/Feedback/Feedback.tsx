import './Feedback.css';
const Feedback = () => {
  return (
    <section>
      <h2 className="section-title">📝 Напишите мне</h2>
      <div className="contact-form">
        <form id="feedbackForm">
          <div className="form-group">
            <input
              type="text"
              id="nameInput"
              placeholder="Ваше имя"
              required
            />
          </div>
          <div className="form-group">
            <input
              type="email"
              id="emailInput"
              placeholder="Email для ответа"
              required
            />
          </div>
          <div className="form-group">
            <textarea
              rows={4}
              id="messageInput"
              placeholder="Сообщение..."
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className="submit-btn"
          >
            Отправить
          </button>
          <div
            id="formFeedbackMsg"
            className="form-message"
          ></div>
        </form>
      </div>
    </section>
  );
};

export default Feedback;
