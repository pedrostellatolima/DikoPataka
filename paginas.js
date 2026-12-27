/* Comportamento das páginas internas: menu, entrada dos blocos e contagem de
   cliques no WhatsApp. A home tem o próprio script embutido no index.html. */
(function () {
  'use strict';

  document.addEventListener('click', function (e) {
    const link = e.target.closest('a[href*="wa.me"]');
    if (!link || !navigator.sendBeacon) return;
    const onde = link.classList.contains('wa-float') ? 'flutuante'
               : (link.closest('section') || {}).id || 'pagina';
    const pagina = location.pathname.replace(/\//g, '');
    try { navigator.sendBeacon('/whatsapp?de=' + encodeURIComponent(pagina + '-' + onde)); } catch (_) {}
  }, { capture: true });

  document.getElementById('ano').textContent = new Date().getFullYear();

  const hdr = document.getElementById('hdr');
  const onScroll = () => hdr.classList.toggle('sc', scrollY > 50);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const burger = document.getElementById('burgerBtn');
  const menu = document.getElementById('mobMenu');
  const abrir = o => {
    burger.classList.toggle('open', o);
    burger.setAttribute('aria-expanded', o);
    menu.classList.toggle('open', o);
    document.body.style.overflow = o ? 'hidden' : '';
  };
  burger.addEventListener('click', () => abrir(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) abrir(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') abrir(false); });

  const obs = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
  }, { threshold: .08 });
  document.querySelectorAll('.rv,.rv-l,.rv-r').forEach(el => obs.observe(el));
})();
