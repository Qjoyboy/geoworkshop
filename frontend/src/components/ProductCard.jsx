import { Link } from 'react-router-dom';
import ImagePlaceholder from './ImagePlaceholder.jsx';
import { formatPrice } from '../utils.js';

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="bracket-card product-card">
      <ImagePlaceholder label="фото товара" ratio="4/3" imageUrl={product.imageUrl} alt={product.name} />
      <div className="product-card-body">
        <div className="product-card-title">{product.name}</div>
        <p className="product-card-desc">{product.desc}</p>
        <div className="product-card-specs">
          <span>{product.tripods} штатива</span>
          <span>·</span>
          <span>{product.type}</span>
        </div>
        <div className="product-card-footer">
          <span>
            {product.oldPrice && <span className="price-old">{formatPrice(product.oldPrice)}</span>}
            <span className="price">{formatPrice(product.price)}</span>
          </span>
          <span className="btn-ghost" style={{ fontSize: 13 }}>Подробнее</span>
        </div>
      </div>
    </Link>
  );
}
