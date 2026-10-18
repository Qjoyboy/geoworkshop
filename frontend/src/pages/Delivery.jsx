import Breadcrumbs from '../components/Breadcrumbs.jsx';

export default function Delivery() {
  return (
    <div className="container">
      <Breadcrumbs items={[{ label: 'Доставка' }]} />
      <div className="page-head" style={{ paddingTop: 0 }}>
        <h1 className="h1">Доставка и оплата</h1>
      </div>

      <div className="section" style={{ paddingTop: 0 }}>
        <p className="section-tag">Способы получения</p>
        <div className="info-card-grid">
          <div className="info-card">
            <h3>Самовывоз</h3>
            <p>Из мастерской: Московская обл., г. Бронницы, Производственный пр-д, 8А, стр. 3. Бесплатно, по предварительной договорённости о времени.</p>
          </div>
          <div className="info-card">
            <h3>Транспортная компания</h3>
            <p>Отправляем СДЭК и Boxberry по всей России. Стоимость и сроки рассчитываются при оформлении заказа в зависимости от города.</p>
          </div>
          <div className="info-card">
            <h3>Курьер по Москве и МО</h3>
            <p>Доставка до двери в пределах Москвы и области. Срок — 1–3 рабочих дня.</p>
          </div>
          <div className="info-card">
            <h3>Оплата</h3>
            <p>Безналичный расчёт для юр. и физ. лиц, а также оплата при получении для отправлений транспортными компаниями.</p>
          </div>
        </div>
      </div>

      <div className="section" style={{ paddingTop: 0 }}>
        <p className="section-tag">Как оформить заказ</p>
        <div className="step-list" style={{ maxWidth: '74ch' }}>
          <div className="step-row">
            <span className="step-num mono">01</span>
            <div><h3>Выберите органайзер</h3><p>Подберите модель в каталоге под ваш комплект штативов, вех и реек.</p></div>
          </div>
          <div className="step-row">
            <span className="step-num mono">02</span>
            <div><h3>Оформите заказ в корзине</h3><p>Укажите контакты и удобный способ получения — самовывоз или доставку.</p></div>
          </div>
          <div className="step-row">
            <span className="step-num mono">03</span>
            <div><h3>Мы свяжемся с вами</h3><p>Подтвердим заказ, стоимость и срок доставки по телефону или почте.</p></div>
          </div>
        </div>
      </div>

      <div className="section" style={{ paddingTop: 0 }}>
        <p className="section-tag">Обмен и возврат</p>
        <div className="prose">
          <p>Если органайзер не подошёл — свяжитесь с нами в течение 14 дней с момента получения. Товар должен сохранять товарный вид, без следов эксплуатации.</p>
          <p>Расходы на обратную пересылку при возврате несёт покупатель, если иное не связано с браком или ошибкой при отправке заказа.</p>
        </div>
      </div>
    </div>
  );
}
