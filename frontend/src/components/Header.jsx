import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

const NAV_ITEMS = [
  { to: '/', label: 'Главная', end: true },
  { to: '/catalog', label: 'Каталог' },
  { to: '/about', label: 'О нас' },
  { to: '/delivery', label: 'Доставка' },
  { to: '/contacts', label: 'Контакты' },
];

export default function Header() {
  const { count } = useCart();
  const [navOpen, setNavOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-row">
        <Link to="/" className="logo-slot" onClick={() => setNavOpen(false)}>
          {/* Место под логотип: замени .logo-mark на <img src="/logo.svg" alt="GeoWorkShop" className="logo-mark" /> */}
          <span className="logo-mark" aria-hidden="true">GWS</span>
          GeoWorkShop
        </Link>

        <nav className={`nav-main${navOpen ? ' is-open' : ''}`} id="nav-main">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} onClick={() => setNavOpen(false)}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <span className="header-phone mono">8 (916) 427-66-66</span>
          <Link to="/cart" className="cart-link">
            Корзина
            <span className="cart-count">{count}</span>
          </Link>
          <button
            className="nav-toggle"
            aria-expanded={navOpen}
            aria-controls="nav-main"
            aria-label="Открыть меню"
            onClick={() => setNavOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M1 4h16M1 9h16M1 14h16" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
