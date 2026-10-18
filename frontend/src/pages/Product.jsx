import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchProduct } from '../api/products.js';
import { useCart } from '../context/CartContext.jsx';
import ImagePlaceholder from '../components/ImagePlaceholder.jsx';
import QtyStepper from '../components/QtyStepper.jsx';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import { formatPrice } from '../utils.js';

export default function Product() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(undefined); // undefined = загрузка, null = не найден
  const [qty, setQty] = useState(1);
  const [activeThumb, setActiveThumb] = useState(0);
  const [tab, setTab] = useState('desc');

  useEffect(() => {
    setProduct(undefined);
    setQty(1);
    setActiveThumb(0);
    setTab('desc');
    fetchProduct(id).then((p) => setProduct(p ?? null));
  }, [id]);

  if (product === undefined) {
    return <div className="container"><p className="loading-note">Загружаем товар…</p></div>;
  }
  if (product === null) {
    return (
      <div className="container">
        <p className="error-note">Товар не найден.</p>
        <Link to="/catalog" className="btn btn-outline">Вернуться в каталог</Link>
      </div>
    );
  }

  // Реальные фото из ProductImage, если бэкенд их прислал — иначе остаёмся
  // на плейсхолдерах, как было раньше (ничего не ломаем для товаров без фото).
  // Обложка (imageUrl) всегда идёт первым слайдом, доп. фото из ProductImage — following
  const gallery = [
    ...(product.imageUrl ? [product.imageUrl] : []),
    ...(product.images || []),
  ];
  const hasGallery = gallery.length > 0;

  function goToPrev() {
    setActiveThumb((i) => (i - 1 + gallery.length) % gallery.length);
  }
  function goToNext() {
    setActiveThumb((i) => (i + 1) % gallery.length);
  }
  function handleMainImageClick(e) {
    if (gallery.length <= 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    if (clickX < rect.width / 2) {
      goToPrev();
    } else {
      goToNext();
    }
  }

  return (
    <div className="container">
      <Breadcrumbs items={[{ label: 'Каталог', to: '/catalog' }, { label: product.name }]} />

      <div className="product-layout">
        <div className="product-gallery-main">
          {hasGallery ? (
            <div
              className={`gallery-main-photo${gallery.length > 1 ? ' is-clickable' : ''}`}
              onClick={handleMainImageClick}
            >
              <img src={gallery[activeThumb] ?? gallery[0]} alt={product.name} />
              {gallery.length > 1 && (
                <>
                  <span className="gallery-nav-hint gallery-nav-prev" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.6" /></svg>
                  </span>
                  <span className="gallery-nav-hint gallery-nav-next" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" /></svg>
                  </span>
                </>
              )}
            </div>
          ) : (
            <ImagePlaceholder label={`фото ${activeThumb + 1}`} ratio="1/1" imageUrl={product.imageUrl} alt={product.name} />
          )}

          <div className="product-thumbs">
            {hasGallery
              ? gallery.map((url, i) => (
                  <img
                    key={url}
                    src={url}
                    alt={`${product.name} — фото ${i + 1}`}
                    className={`gallery-thumb${activeThumb === i ? ' is-active' : ''}`}
                    onClick={() => setActiveThumb(i)}
                  />
                ))
              : Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className={`img-placeholder${activeThumb === i ? ' is-active' : ''}`}
                    onClick={() => setActiveThumb(i)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && setActiveThumb(i)}
                  >
                    <span>фото {i + 1}</span>
                  </div>
                ))}
          </div>
        </div>

        <div className="product-info">
          <h1 className="h1" style={{ fontSize: 30, marginBottom: 10 }}>{product.name}</h1>
          <p className="product-sku mono">Артикул: {product.id.toUpperCase()}</p>

          <div className="product-price-row">
            {product.oldPrice && <span className="price-old">{formatPrice(product.oldPrice)}</span>}
            <span className="price">{formatPrice(product.price)}</span>
          </div>

          <div className="stock-note">
            <span className="stock-dot" style={{ background: product.inStock ? undefined : 'var(--color-text-faint)' }} />
            {product.inStock ? 'В наличии' : 'Под заказ'}
          </div>

          <div className="add-to-cart-row">
            <QtyStepper value={qty} onChange={setQty} />
            <button type="button" className="btn btn-primary btn-block" onClick={() => addItem(product, qty)}>
              В корзину
            </button>
          </div>

          <table className="spec-table">
            <tbody>
              {product.specs.map(([label, value]) => (
                <tr key={label}><td>{label}</td><td>{value}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="product-tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'desc'} onClick={() => setTab('desc')}>Описание</button>
        <button role="tab" aria-selected={tab === 'delivery'} onClick={() => setTab('delivery')}>Доставка</button>
      </div>

      {tab === 'desc' && (
        <div className="prose">
          <p>{product.desc}</p>
          <p>Органайзер собирается на собственном производстве мастерской: каждое изделие проходит проверку перед отправкой.</p>
        </div>
      )}
      {tab === 'delivery' && (
        <div className="prose">
          <p>
            Отправляем транспортными компаниями по всей России. Самовывоз — из мастерской в Бронницах.
            Подробности на странице «<Link to="/delivery" style={{ color: 'var(--color-yellow)' }}>Доставка</Link>».
          </p>
        </div>
      )}
    </div>
  );
}
