import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../api/products.js';
import { bestsellerIds } from '../data/demoProducts.js';
import ProductCard from '../components/ProductCard.jsx';
import useParallax from '../hooks/useParallax.js';

export default function Home() {
  const [products, setProducts] = useState(null);
  const [heroMediaRef, heroOffset] = useParallax({ speed: 0.18, max: 32 });

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  const bestsellers = products
    ? bestsellerIds.map((id) => products.find((p) => p.id === id)).filter(Boolean)
    : [];

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="section-tag">Мастерская GeoWorkShop</p>
            <h1 className="h1">Порядок на объекте начинается<br />с органайзера</h1>
            <p className="lede">
              Собственное производство органайзеров для хранения и транспортировки штативов, вех
              и нивелирных реек. Никакого перекладывания оборудования друг на друге.
            </p>
            <div className="hero-actions">
              <Link to="/catalog" className="btn btn-primary">Смотреть каталог</Link>
              <Link to="/about" className="btn btn-outline">О мастерской</Link>
            </div>
          </div>

          <div
            className="hero-media"
            ref={heroMediaRef}
            style={{ transform: `translate3d(0, ${heroOffset}px, 0)` }}
          >
            <div className="img-placeholder" style={{ '--ph-ratio': '5/4' }}>
              <span>фото: органайзер на объекте</span>
            </div>
            <div className="spec-callout">
              <div><span className="v">5</span><span className="l">штативов</span></div>
              <div><span className="v">5</span><span className="l">вех</span></div>
              <div><span className="v">5/8"</span><span className="l">крепление</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="section-tag">Каталог</p>
              <h2 className="h2">Бестселлеры</h2>
            </div>
            <Link to="/catalog" className="btn btn-ghost">Весь каталог →</Link>
          </div>

          {!products ? (
            <p className="loading-note">Загружаем товары…</p>
          ) : (
            <div className="product-grid">
              {bestsellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <p className="section-tag">Друзья мастерской</p>
          <h2 className="h2" style={{ marginBottom: 24 }}>Распаковка и обзор</h2>
          <div className="video-block">
            <div className="img-placeholder"><span>превью видео</span></div>
            <div className="video-play" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M6 4l11 6-11 6V4z" fill="currentColor" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="section-tag">Зачем это нужно</p>
              <h2 className="h2">Наличие органайзера — это</h2>
            </div>
          </div>
          <div className="advantages">
            <div className="advantage">
              <svg className="advantage-icon" viewBox="0 0 36 36" fill="none">
                <rect x="6" y="6" width="24" height="24" rx="1" stroke="currentColor" strokeWidth="1.5" />
                <path d="M6 15h24M15 6v24" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <h3>Удобство</h3>
              <p>Наши устройства освобождают рабочее пространство на объекте и в машине.</p>
            </div>
            <div className="advantage">
              <svg className="advantage-icon" viewBox="0 0 36 36" fill="none">
                <circle cx="18" cy="18" r="12" stroke="currentColor" strokeWidth="1.5" />
                <path d="M18 11v7l5 3" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <h3>Функциональность</h3>
              <p>Всё под рукой — забудьте о перекладывании и складировании оборудования друг на друге.</p>
            </div>
            <div className="advantage">
              <svg className="advantage-icon" viewBox="0 0 36 36" fill="none">
                <path d="M18 5l12 5v8c0 8-5 12-12 13-7-1-12-5-12-13v-8l12-5z" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <h3>Безопасность</h3>
              <p>Наши системы хранения обеспечивают безопасность вашего оборудования при перевозке.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container about-split">
          <div className="img-placeholder" style={{ '--ph-ratio': '4/5' }}><span>фото мастерской</span></div>
          <div className="about-copy">
            <p className="section-tag">О компании</p>
            <h2 className="h2" style={{ marginBottom: 18 }}>Геодезическая мастерская<br />GeoWorkShop</h2>
            <p>Современное специализированное производство вспомогательных органайзеров для геодезического оборудования и аксессуаров.</p>
            <p>Ориентируемся на удобство и эффективность работы геодезистов: наши устройства позволяют упорядочить рабочее пространство и обеспечить быстрый доступ к инструментам.</p>
            <Link to="/about" className="btn btn-outline">Подробнее о мастерской</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band">
            <div>
              <h2 className="h3" style={{ marginBottom: 8 }}>Готовы навести порядок в оборудовании?</h2>
              <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>Подберём органайзер под ваш комплект штативов и вех.</p>
            </div>
            <Link to="/catalog" className="btn btn-primary">Перейти в каталог</Link>
          </div>
        </div>
      </section>
    </>
  );
}
