(() => {
  const header = document.getElementById('siteHeader');
  const navToggle = document.querySelector('.nav-toggle');
  const navMobile = document.getElementById('navMobile');
  const stickyCta = document.querySelector('.sticky-cta');
  const hoursTable = document.querySelector('.hours-table');

  // Mobile nav
  if (navToggle && navMobile) {
    navToggle.addEventListener('click', () => {
      const open = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!open));
      if (open) {
        navMobile.setAttribute('hidden', '');
      } else {
        navMobile.removeAttribute('hidden');
      }
    });
    navMobile.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navMobile.setAttribute('hidden', '');
      });
    });
  }

  // Header + sticky CTA scroll states
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 12);
    if (stickyCta) stickyCta.classList.toggle('is-visible', y > 480);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Highlight today's row in hours table
  if (hoursTable) {
    const today = new Date().getDay(); // 0 = Sun ... 6 = Sat
    const row = hoursTable.querySelector(`tr[data-day="${today}"]`);
    if (row) row.classList.add('is-today');
  }
})();
