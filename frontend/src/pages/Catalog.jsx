import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../api/products.js';
import ProductCard from '../components/ProductCard.jsx';
import Breadcrumbs from '../components/Breadcrumbs.jsx';

const TRIPOD_OPTIONS = [2, 3, 4, 5];
const TYPE_OPTIONS = ['Угловой', 'Поворотный'];

export default function Catalog() {
  const [products, setProducts] = useState(null);
  const [params, setParams] = useSearchParams();

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  const priceMin = params.get('price_min') || '';
  const priceMax = params.get('price_max') || '';
  const tripods = params.getAll('tripods').map(Number);
  const types = params.getAll('type');
  const sort = params.get('sort') || 'popular';

  function updateParam(name, value) {
    const next = new URLSearchParams(params);
    if (value === '' || value == null) next.delete(name);
    else next.set(name, value);
    setParams(next, { replace: true });
  }

  function toggleMulti(name, value, currentList) {
    const next = new URLSearchParams(params);
    next.delete(name);
    const asStr = String(value);
    const updated = currentList.map(String).includes(asStr)
      ? currentList.map(String).filter((v) => v !== asStr)
      : [...currentList.map(String), asStr];
    updated.forEach((v) => next.append(name, v));
    setParams(next, { replace: true });
  }

  const filtered = useMemo(() => {
    if (!products) return [];
    let result = products.filter((p) => {
      if (priceMin && p.price < Number(priceMin)) return false;
      if (priceMax && p.price > Number(priceMax)) return false;
      if (tripods.length && !tripods.includes(p.tripods)) return false;
      if (types.length && !types.includes(p.type)) return false;
      return true;
    });
    if (sort === 'price_asc') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, priceMin, priceMax, tripods.join(','), types.join(','), sort]);

  return (
    <div className="container">
      <Breadcrumbs items={[{ label: 'Каталог' }]} />
      <div className="page-head" style={{ paddingTop: 0 }}>
        <h1 className="h1">Каталог</h1>
      </div>

      <div className="catalog-layout">
        <aside className="filters">
          <div className="filter-group">
            <h4>Цена, ₽</h4>
            <div className="filter-range">
              <input
                type="number"
                placeholder="от"
                value={priceMin}
                onChange={(e) => updateParam('price_min', e.target.value)}
              />
              <span>—</span>
              <input
                type="number"
                placeholder="до"
                value={priceMax}
                onChange={(e) => updateParam('price_max', e.target.value)}
              />
            </div>
          </div>

          <div className="filter-group">
            <h4>Количество штативов</h4>
            {TRIPOD_OPTIONS.map((n) => (
              <label className="checkbox-row" key={n}>
                <input
                  type="checkbox"
                  checked={tripods.includes(n)}
                  onChange={() => toggleMulti('tripods', n, tripods)}
                />
                {n} штатива
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h4>Тип органайзера</h4>
            {TYPE_OPTIONS.map((t) => (
              <label className="checkbox-row" key={t}>
                <input
                  type="checkbox"
                  checked={types.includes(t)}
                  onChange={() => toggleMulti('type', t, types)}
                />
                {t}
              </label>
            ))}
          </div>

          {(priceMin || priceMax || tripods.length > 0 || types.length > 0) && (
            <button type="button" className="btn btn-ghost" onClick={() => setParams({}, { replace: true })}>
              Сбросить фильтры
            </button>
          )}
        </aside>

        <div className="catalog-results">
          <div className="catalog-toolbar">
            <span className="result-count mono">
              {products === null ? '…' : `${filtered.length} товаров`}
            </span>
            <select className="sort-select" value={sort} onChange={(e) => updateParam('sort', e.target.value)}>
              <option value="popular">По популярности</option>
              <option value="price_asc">Сначала дешевле</option>
              <option value="price_desc">Сначала дороже</option>
            </select>
          </div>

          {products === null ? (
            <p className="loading-note">Загружаем товары…</p>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <p>По заданным фильтрам ничего не найдено.</p>
            </div>
          ) : (
            <div className="catalog-grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
