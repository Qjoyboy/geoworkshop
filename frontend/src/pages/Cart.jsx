import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { submitOrder } from '../api/products.js';
import ImagePlaceholder from '../components/ImagePlaceholder.jsx';
import QtyStepper from '../components/QtyStepper.jsx';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import { formatPrice } from '../utils.js';

export default function Cart() {
  const { items, removeItem, setQty, count, total, clearCart } = useCart();
  const [form, setForm] = useState({ name: '', phone: '', deliveryMethod: 'pickup', address: '', comment: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | offline

  function updateField(name, value) {
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Укажите имя';
    if (!form.phone.trim()) nextErrors.phone = 'Укажите телефон';
    if (form.deliveryMethod === 'courier' && !form.address.trim()) nextErrors.address = 'Укажите адрес доставки';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('submitting');
    const result = await submitOrder({ ...form, items });
    if (result.ok) {
      setStatus('success');
      clearCart();
    } else {
      setStatus('offline');
    }
  }

  if (status === 'success') {
    return (
      <div className="container">
        <div className="order-success" style={{ margin: '40px auto', maxWidth: 480 }}>
          <h2 className="h3">Заказ оформлен</h2>
          <p>Мы свяжемся с вами по телефону {form.phone} для подтверждения.</p>
          <Link to="/catalog" className="btn btn-primary">Продолжить покупки</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <Breadcrumbs items={[{ label: 'Корзина' }]} />
      <div className="page-head" style={{ paddingTop: 0 }}>
        <h1 className="h1">Корзина</h1>
      </div>

      {items.length === 0 ? (
        <div className="cart-empty">
          <h2 className="h3">В корзине пока пусто</h2>
          <p>Выберите органайзер в каталоге — он появится здесь.</p>
          <Link to="/catalog" className="btn btn-primary">Перейти в каталог</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div>
            <table className="cart-table">
              <thead>
                <tr><th>Товар</th><th>Кол-во</th><th>Сумма</th><th></th></tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="cart-item-info">
                        <ImagePlaceholder label="фото" ratio="1/1" className="" />
                        <div>
                          <div className="cart-item-name">{item.name}</div>
                          <div className="cart-item-sku mono">{item.id}</div>
                        </div>
                      </div>
                    </td>
                    <td><QtyStepper value={item.qty} onChange={(q) => setQty(item.id, q)} /></td>
                    <td className="price">{formatPrice(item.qty * item.price)}</td>
                    <td><button type="button" className="remove-btn" onClick={() => removeItem(item.id)}>Удалить</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="order-panel">
            <h2 className="h3" style={{ marginBottom: 18 }}>Оформление заказа</h2>

            <div className="summary-row"><span>Товары</span><span className="mono">{count}</span></div>
            <div className="summary-row total"><span>Итого</span><span className="price">{formatPrice(total)}</span></div>

            {status === 'offline' && (
              <p className="error-note">
                Не удалось отправить заказ — бэкенд пока не отвечает на /api/orders. Заказ сохранён в корзине, попробуйте ещё раз позже.
              </p>
            )}

            <form onSubmit={handleSubmit} style={{ marginTop: 22 }} noValidate>
              <div className={`field${errors.name ? ' has-error' : ''}`}>
                <label htmlFor="f-name">Имя</label>
                <input id="f-name" type="text" value={form.name} onChange={(e) => updateField('name', e.target.value)} />
                {errors.name && <div className="field-error-msg">{errors.name}</div>}
              </div>

              <div className={`field${errors.phone ? ' has-error' : ''}`}>
                <label htmlFor="f-phone">Телефон</label>
                <input id="f-phone" type="tel" placeholder="+7 (___) ___-__-__" value={form.phone} onChange={(e) => updateField('phone', e.target.value)} />
                {errors.phone && <div className="field-error-msg">{errors.phone}</div>}
              </div>

              <div className="field">
                <label>Способ получения</label>
                <label className="radio-card">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={form.deliveryMethod === 'pickup'}
                    onChange={() => updateField('deliveryMethod', 'pickup')}
                  />
                  <div><span className="rc-title">Самовывоз</span><span className="rc-desc">Мастерская в Бронницах, бесплатно</span></div>
                </label>
                <label className="radio-card">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={form.deliveryMethod === 'courier'}
                    onChange={() => updateField('deliveryMethod', 'courier')}
                  />
                  <div><span className="rc-title">Транспортная компания</span><span className="rc-desc">СДЭК / Boxberry, оплата при получении</span></div>
                </label>
              </div>

              {form.deliveryMethod === 'courier' && (
                <div className={`field${errors.address ? ' has-error' : ''}`}>
                  <label htmlFor="f-address">Адрес доставки</label>
                  <input id="f-address" type="text" value={form.address} onChange={(e) => updateField('address', e.target.value)} />
                  {errors.address && <div className="field-error-msg">{errors.address}</div>}
                </div>
              )}

              <div className="field">
                <label htmlFor="f-comment">Комментарий к заказу</label>
                <textarea id="f-comment" rows={3} value={form.comment} onChange={(e) => updateField('comment', e.target.value)} />
              </div>

              <button type="submit" className="btn btn-primary btn-block" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Отправляем…' : 'Оформить заказ'}
              </button>
            </form>
          </aside>
        </div>
      )}
    </div>
  );
}
