import Link from 'next/link';

export default function Contact() {
  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <div className="nav">
            <h1>ТехноПрофи</h1>
            <nav className="links">
              <Link href="/">Главная</Link>
              <Link href="/contact" className="active">Контакты</Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <section className="hero">
            <h2>Свяжитесь с нами</h2>
            <p>
              Мы готовы ответить на все ваши вопросы и предложить оптимальные решения. 
              Работаем по всему миру 24/7.
            </p>
          </section>

          <section className="contact-content">
            <div className="contact-grid">
              <div className="contact-info">
                <h3>Контактная информация</h3>
                
                <div className="contact-item">
                  <div className="contact-icon">📞</div>
                  <div className="contact-details">
                    <strong>Телефон:</strong>
                    <span>+7 (495) 123-45-67</span>
                    <span className="contact-note">Многоканальный</span>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon">✉️</div>
                  <div className="contact-details">
                    <strong>Email:</strong>
                    <span>info@technopro.ru</span>
                    <span className="contact-note">Техническая поддержка</span>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon">📍</div>
                  <div className="contact-details">
                    <strong>Адрес:</strong>
                    <span>Москва, Пресненская наб., 12</span>
                    <span className="contact-note">Москва-Сити, башня "Федерация"</span>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">🕒</div>
                  <div className="contact-details">
                    <strong>Часы работы:</strong>
                    <span>Пн-Пт: 9:00 - 18:00</span>
                    <span className="contact-note">Сб-Вс: по предварительной записи</span>
                  </div>
                </div>

                <div className="social-links">
                  <h4>Мы в соцсетях:</h4>
                  <div className="social-icons">
                    <a href="#" className="social-link">📘 Telegram</a>
                    <a href="#" className="social-link">💼 WhatsApp</a>
                    <a href="#" className="social-link">📱 VK</a>
                  </div>
                </div>
              </div>

              <div className="contact-form">
                <h3>Напишите нам</h3>
                <form className="form">
                  <div className="form-group">
                    <label htmlFor="name">Ваше имя</label>
                    <input 
                      type="text" 
                      id="name" 
                      placeholder="Иван Иванов"
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      placeholder="ivan@example.com"
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="phone">Телефон</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      placeholder="+7 (999) 999-99-99"
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="message">Сообщение</label>
                    <textarea 
                      id="message" 
                      placeholder="Опишите ваш вопрос или проект..."
                      rows="5"
                      className="form-textarea"
                    ></textarea>
                  </div>
                  
                  <button type="submit" className="submit-button">
                    Отправить сообщение
                  </button>
                </form>
              </div>
            </div>
          </section>

          <section className="map-section">
            <h3>Как нас найти</h3>
            <div className="map-placeholder">
              <div className="map-content">
                <div className="map-icon">🗺️</div>
                <p>Москва, Пресненская наб., 12</p>
                <p>Башня "Федерация", 45 этаж</p>
                <div className="transport-info">
                  <p>🚇 Метро: Выставочная, Деловой центр</p>
                  <p>🚗 Парковка: подземный паркинг</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="copyright">
              <p>© 2025 ТехноПрофи. Все права защищены.</p>
            </div>

          </div>
        </div>
      </footer>

    </div>
  );
}