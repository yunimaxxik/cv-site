import { useState, type SubmitEvent } from 'react';
import './Feedback.css';

export const Feedback = () => {
  const [status, setStatus] = useState<string>('');

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('Спасибо! Ваше сообщение отправлено.');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section
      id="feedback"
      className="feedback-section"
    >
      <div className="section-container">
        <h2 className="section-title">Обратная связь</h2>

        <form
          className="feedback-form"
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <label htmlFor="name">Ваше имя</label>
            <input
              type="text"
              id="name"
              required
              placeholder="Иван"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              required
              placeholder="example@mail.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Сообщение</label>
            <textarea
              id="message"
              rows={4}
              required
              placeholder="Ваше сообщение..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
          >
            Отправить
          </button>

          {status && <p className="form-status">{status}</p>}
        </form>
      </div>
    </section>
  );
};
