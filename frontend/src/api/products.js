// Здесь и только здесь фронтенд знает про реальный бэкенд.
// Пока API не готов (или недоступен), все функции тихо откатываются
// на демо-данные из src/data/demoProducts.js — сайт остаётся живым
// и кликабельным на любом этапе разработки бэкенда.
//
// Ожидаемый контракт API (см. README.md — «API»):
//   GET  /api/products              -> Product[]
//   GET  /api/products/:id          -> Product
//   POST /api/orders                -> { ok: true, id }
//
// Product: { id, name, type, price, oldPrice, tripods, inStock, desc,
//            specs: [[label, value], ...], imageUrl? }

import { demoProducts } from '../data/demoProducts.js';

async function tryFetch(url, options) {
  try {
    const res = await fetch(url, options);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null; // бэкенда нет / офлайн / CORS — работаем на демо-данных
  }
}

export async function fetchProducts() {
  const data = await tryFetch('/api/products');
  return data ?? demoProducts;
}

export async function fetchProduct(id) {
  const data = await tryFetch(`/api/products/${id}`);
  if (data) return data;
  return demoProducts.find((p) => p.id === id) ?? null;
}

export async function submitOrder(payload) {
  const data = await tryFetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (data) return { ok: true, ...data };
  // Бэкенда ещё нет — не выдаём заказ за успешный, честно сообщаем об этом.
  return { ok: false, offline: true };
}
