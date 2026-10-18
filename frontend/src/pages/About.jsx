import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs.jsx';

export default function About() {
  return (
    <div className="container">
      <Breadcrumbs items={[{ label: 'О нас' }]} />

      <div className="page-head" style={{ paddingTop: 0 }}>
        <p className="section-tag">Мастерская GeoWorkShop</p>
        <h1 className="h1">Делаем порядок частью работы геодезиста</h1>
      </div>

      <div className="about-split" style={{ marginBottom: 'var(--gap-section)' }}>
        <div className="img-placeholder" style={{ '--ph-ratio': '4/5' }}><span>фото мастерской</span></div>
        <div className="about-copy">
          <p>Геодезическая мастерская GeoWorkShop — специализированное производство вспомогательных органайзеров для геодезического оборудования и аксессуаров.</p>
          <p>Мы делаем устройства, которые упорядочивают рабочее пространство и обеспечивают быстрый доступ к инструментам — это напрямую влияет на скорость и удобство работы в поле.</p>
          <p><strong>Наша цель</strong> — упростить рабочий процесс геодезистов, предложив им качественные и функциональные органайзеры для хранения инструментов.</p>

          <div className="stat-row">
            <div><span className="v">3</span><span className="l">модели в линейке</span></div>
            <div><span className="v">100%</span><span className="l">собственное производство</span></div>
            <div><span className="v">РФ</span><span className="l">география доставки</span></div>
          </div>
        </div>
      </div>

      <div className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <div>
            <p className="section-tag">Подход</p>
            <h2 className="h2">Как мы проектируем органайзеры</h2>
          </div>
        </div>
        <div className="step-list">
          <div className="step-row">
            <span className="step-num mono">01</span>
            <div><h3>Изучаем комплект оборудования</h3><p>Отталкиваемся от реальных штативов, вех и реек, которые геодезист берёт на объект.</p></div>
          </div>
          <div className="step-row">
            <span className="step-num mono">02</span>
            <div><h3>Проектируем крепления</h3><p>Каждый отсек и крепление рассчитаны под конкретный тип и количество оборудования.</p></div>
          </div>
          <div className="step-row">
            <span className="step-num mono">03</span>
            <div><h3>Производим и тестируем</h3><p>Собираем на собственном производстве и проверяем каждое изделие перед отправкой.</p></div>
          </div>
        </div>
      </div>

      <div className="section" style={{ paddingTop: 0 }}>
        <div className="cta-band">
          <div>
            <h2 className="h3" style={{ marginBottom: 8 }}>Есть вопрос по подбору органайзера?</h2>
            <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>Напишите или позвоните — поможем подобрать модель под ваш комплект.</p>
          </div>
          <Link to="/contacts" className="btn btn-primary">Связаться с нами</Link>
        </div>
      </div>
    </div>
  );
}
