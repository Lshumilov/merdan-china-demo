const form = document.querySelector('#supply-form');
const preview = document.querySelector('#message-preview');
const prepared = document.querySelector('#prepared-message');
const telegram = document.querySelector('#telegram-link');
const status = document.querySelector('#copy-status');
let message = '';

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const product = form.elements.product.value.trim();
  const city = form.elements.city.value.trim();
  if (!product || !city) {
    const empty = !product ? form.elements.product : form.elements.city;
    empty.setCustomValidity('Заполните это поле.');
    empty.reportValidity();
    return;
  }
  const quantity = form.elements.quantity.value.trim() || 'Уточню в переписке';
  message = `Здравствуйте, Мердан! Хочу обсудить закупку и доставку из Китая.\n\nТовар: ${product}\nКоличество: ${quantity}\nКуда доставить: ${city}\n\nПодскажите условия и какие данные нужны для расчёта.`;
  prepared.textContent = message;
  telegram.href = `https://t.me/KMerdanQ?text=${encodeURIComponent(message)}`;
  preview.hidden = false;
  status.textContent = '';
  preview.focus({ preventScroll: true });
  preview.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'nearest' });
});
form.addEventListener('input', (event) => {
  if ('setCustomValidity' in event.target) event.target.setCustomValidity('');
  if (!preview.hidden) {
    preview.hidden = true;
    message = '';
    telegram.href = 'https://t.me/KMerdanQ';
    status.textContent = '';
  }
});
document.querySelector('#copy-message').addEventListener('click', async () => {
  if (!message) return;
  try {
    await navigator.clipboard.writeText(message);
    status.textContent = 'Текст скопирован. Пришлите его Мердану в Telegram.';
  } catch {
    status.textContent = 'Выделите текст сообщения и скопируйте его вручную.';
    const range = document.createRange();
    range.selectNodeContents(prepared);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }
});

// The original Vibe engine owns scene progress. Our parcel follows --v-p.
const hero = document.querySelector('.hero');
const scene = document.querySelector('.hero-art');
const route = document.querySelector('.route-travel');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const routeAct = document.querySelector('.route-act');
const shipmentPath = document.querySelector('#shipment-path');
const shipmentParcel = document.querySelector('#travelling-parcel');
const stops = [...document.querySelectorAll('.route-stops li')];
if (window.Vibe) {
  if (matchMedia('(max-width:800px)').matches) routeAct.dataset.vSpan = '2.2';
  Vibe.mount(document.querySelector('main'));
  document.querySelector('main').classList.add('is-motion-ready');
  Vibe.remeasure();
}
let scheduled = false;
function updateScene() {
  scheduled = false;
  if (motion.matches) {
    scene.style.removeProperty('--parcel-shift');
    route.style.strokeDashoffset = '0';
    return;
  }
  const heroProgress = parseFloat(getComputedStyle(hero).getPropertyValue('--v-p')) || 0;
  const progress = Math.min(1, Math.max(0, (heroProgress - .45) * 2));
  scene.style.setProperty('--parcel-shift', `${Math.round(progress * -38)}px`);
  route.style.strokeDashoffset = `${-Math.round(progress * 570)}`;
  const bounds = routeAct.getBoundingClientRect();
  if (bounds.bottom > 0 && bounds.top < innerHeight) {
    const p = parseFloat(getComputedStyle(routeAct).getPropertyValue('--v-p')) || 0;
    const point = shipmentPath.getPointAtLength(shipmentPath.getTotalLength() * p);
    shipmentParcel.setAttribute('transform', `translate(${point.x} ${point.y})`);
    const stage = p < .25 ? 0 : p < .5 ? 1 : p < .75 ? 2 : 3;
    stops.forEach((stop, i) => stop.classList.toggle('is-current', i === stage));
  }
}
addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(updateScene); } }, { passive: true });
motion.addEventListener('change', updateScene);
updateScene();
