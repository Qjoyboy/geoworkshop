// Плейсхолдер вместо фото товара/секции. Как только появится реальная
// картинка — передай imageUrl, и компонент сам покажет <img>.
export default function ImagePlaceholder({ label = 'фото', ratio = '4/3', imageUrl, alt = '', className = '' }) {
  if (imageUrl) {
    return <img src={imageUrl} alt={alt} className={className} style={{ aspectRatio: ratio, objectFit: 'cover' }} />;
  }
  return (
    <div className={`img-placeholder ${className}`} style={{ '--ph-ratio': ratio }}>
      <span>{label}</span>
    </div>
  );
}
