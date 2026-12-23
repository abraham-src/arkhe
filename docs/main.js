// Menú en celular
const btn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const open = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', String(!open));
  btn.setAttribute('aria-label', open ? 'Abrir menú' : 'Cerrar menú');
  menu.classList.toggle('open', !open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-label', 'Abrir menú');
  menu.classList.remove('open');
}));

// Formulario: arma el mensaje y abre WhatsApp (no se guarda nada)
document.getElementById('wa-form').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const lines = [
    'Hola Arkhé, vengo de su página y me interesa un diagnóstico.',
    `Nombre: ${d.get('nombre').trim()}`,
    `Negocio o empresa: ${d.get('empresa').trim()}`,
    `Me gustaría resolver: ${d.get('servicio')}`
  ];
  const det = d.get('detalle').trim();
  if (det) lines.push(`Detalle: ${det}`);
  window.open('https://wa.me/525561186521?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
});

document.getElementById('y').textContent = new Date().getFullYear();

// Aparición al hacer scroll
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const targets = document.querySelectorAll(
  '.sec .kicker, .sec h2, .sec .sub, .sec .muted, .split > div > .btn, .demo, .dcard, .aud > div, .also, .checks li, .steps li, .form, .contact li'
);
targets.forEach(el => {
  el.classList.add('reveal');
  const i = Array.prototype.indexOf.call(el.parentElement.children, el);
  el.style.setProperty('--d', (i % 6) * 0.08 + 's');
});
if (reduce || !('IntersectionObserver' in window)) {
  targets.forEach(el => el.classList.add('in'));
} else {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  targets.forEach(el => io.observe(el));
}

// Sombra del menú al bajar
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
