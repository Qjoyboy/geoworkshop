import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="logo-slot">
              <span className="logo-mark" aria-hidden="true">GWS</span>
              GeoWorkShop
            </span>
            <p>Органайзеры для хранения и транспортировки геодезического оборудования. Собственное производство.</p>
          </div>

          <div className="footer-col">
            <h4>Навигация</h4>
            <ul>
              <li><Link to="/catalog">Каталог</Link></li>
              <li><Link to="/about">О нас</Link></li>
              <li><Link to="/delivery">Доставка и оплата</Link></li>
              <li><Link to="/contacts">Контакты</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Информация</h4>
            <ul>
              <li><Link to="/delivery">Обмен и возврат</Link></li>
              <li><Link to="/terms">Оферта</Link></li>
              <li><Link to="/privacy">Политика конфиденциальности</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Контакты</h4>
            <ul>
              <li><a href="tel:+79164276666">8 (916) 427-66-66</a></li>
              <li><a href="mailto:info@geoworkshop.ru">info@geoworkshop.ru</a></li>
              <li><address>Московская обл., г. Бронницы, Производственный пр-д, 8А, стр. 3</address></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>GeoWorkShop {new Date().getFullYear()} ©</span>
          <span>Разработка сайта — в процессе</span>
        </div>
      </div>
    </footer>
  );
}
