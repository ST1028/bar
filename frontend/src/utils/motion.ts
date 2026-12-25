// This visual confirmation must never delay a cart update or intercept a tap.
export function flyToCart(source: HTMLElement) {
  const bag = document.querySelector('.bistro-nav button svg');
  if (!bag || !source.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const start = source.getBoundingClientRect();
  const end = bag.getBoundingClientRect();
  const x = start.left + start.width / 2;
  const y = start.top + start.height / 2;
  const dx = end.left + end.width / 2 - x;
  const dy = end.top + end.height / 2 - y;
  const dot = document.createElement('span');
  dot.className = 'cart-flight';
  dot.setAttribute('aria-hidden', 'true');
  dot.style.left = x + 'px';
  dot.style.top = y + 'px';
  document.body.appendChild(dot);
  const flight = dot.animate([
    { transform: 'translate(-50%, -50%) scale(.7)' },
    { transform: 'translate(' + (dx * .45 - 10) + 'px,' + (dy * .18 - 54) + 'px) scale(1.05)', offset: .42 },
    { transform: 'translate(' + (dx - 10) + 'px,' + (dy - 10) + 'px) scale(.38)', opacity: .7 },
  ], { duration: 430, easing: 'cubic-bezier(.25,.6,.44,1)' });
  flight.onfinish = flight.oncancel = () => dot.remove();
}
