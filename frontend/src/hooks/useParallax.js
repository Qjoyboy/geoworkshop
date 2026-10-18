import { useEffect, useRef, useState } from 'react';

/**
 * Небольшой параллакс-эффект без сторонних библиотек. Важно: transform
 * сдвигает только отрисовку элемента, а не его место в раскладке — это
 * безопасно, когда элемент стоит рядом с другими по горизонтали, но
 * вызывает наложение, если на узких экранах блоки складываются друг
 * под другом (вертикальный сдвиг утаскивает элемент на соседний блок).
 * Поэтому эффект активен только при ширине от minWidth (по умолчанию —
 * порог, на котором hero-grid ещё не схлопнулся в один столбец) и
 * автоматически выключается на более узких экранах и при
 * prefers-reduced-motion, отслеживая оба условия live через matchMedia.
 */
export default function useParallax({ speed = 0.15, max = 32, minWidth = 961 } = {}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);
  const startScrollY = useRef(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wideEnough = window.matchMedia(`(min-width: ${minWidth}px)`);

    function isActive() {
      return !reduceMotion.matches && wideEnough.matches;
    }

    let ticking = false;

    function update() {
      if (!isActive()) {
        setOffset(0);
        return;
      }
      const delta = window.scrollY - startScrollY.current;
      const raw = -delta * speed;
      setOffset(Math.max(-max, Math.min(max, raw)));
    }

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          update();
          ticking = false;
        });
        ticking = true;
      }
    }

    function onModeChange() {
      startScrollY.current = window.scrollY;
      update();
    }

    startScrollY.current = window.scrollY;
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    wideEnough.addEventListener('change', onModeChange);
    reduceMotion.addEventListener('change', onModeChange);

    return () => {
      window.removeEventListener('scroll', onScroll);
      wideEnough.removeEventListener('change', onModeChange);
      reduceMotion.removeEventListener('change', onModeChange);
    };
  }, [speed, max, minWidth]);

  return [ref, offset];
}
