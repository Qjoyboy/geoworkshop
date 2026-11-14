export default function QtyStepper({ value, onChange, min = 1 }) {
  return (
    <div className="qty-stepper">
      <button type="button" onClick={() => onChange(Math.max(min, value - 1))} aria-label="Уменьшить количество">−</button>
      <input
        type="number"
        value={value}
        min={min}
        onChange={(e) => onChange(Math.max(min, parseInt(e.target.value, 10) || min))}
        aria-label="Количество"
      />
      <button type="button" onClick={() => onChange(value + 1)} aria-label="Увеличить количество">+</button>
    </div>
  );
}
