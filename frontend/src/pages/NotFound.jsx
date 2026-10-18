import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
      <h1 className="h2" style={{ marginBottom: 14 }}>Страница не найдена</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: 24 }}>Такой страницы нет — возможно, ссылка устарела.</p>
      <Link to="/" className="btn btn-primary">На главную</Link>
    </div>
  );
}
