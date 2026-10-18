import Breadcrumbs from '../components/Breadcrumbs.jsx';

export default function Contacts() {
  return (
    <div className="container">
      <Breadcrumbs items={[{ label: 'Контакты' }]} />
      <div className="page-head" style={{ paddingTop: 0 }}>
        <h1 className="h1">Контакты</h1>
      </div>

      <div className="contact-layout" style={{ paddingBottom: 'var(--gap-section)' }}>
        <div>
          <p className="lede" style={{ margin: 0 }}>
            Свяжитесь с нами удобным способом — поможем подобрать органайзер или ответим на вопросы по заказу.
          </p>

          <div className="contact-list">
            <div className="contact-item">
              <div className="l mono">Телефон</div>
              <div className="v"><a href="tel:+79164276666">8 (916) 427-66-66</a></div>
            </div>
            <div className="contact-item">
              <div className="l mono">Email</div>
              <div className="v"><a href="mailto:info@geoworkshop.ru">info@geoworkshop.ru</a></div>
            </div>
            <div className="contact-item">
              <div className="l mono">Адрес мастерской</div>
              <div className="v">Московская обл., г. Бронницы, Производственный пр-д, 8А, стр. 3</div>
            </div>
            <div className="contact-item">
              <div className="l mono">Режим работы</div>
              <div className="v">Пн—Пт: 09:00—19:00<br />Сб—Вс: выходные</div>
            </div>
          </div>

          <div style={{ marginTop: 32, display: 'flex', gap: 12 }}>
            <a href="tel:+79164276666" className="btn btn-primary">Позвонить</a>
            <a href="mailto:info@geoworkshop.ru" className="btn btn-outline">Написать на почту</a>
          </div>
        </div>

        <div className="img-placeholder map-placeholder">
          <span>карта: г. Бронницы</span>
        </div>
      </div>
    </div>
  );
}
