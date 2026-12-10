(function () {
  const header = document.getElementById('ipxHeader');
  const nav = document.getElementById('ipxNav');
  const burger = document.getElementById('ipxMenuBtn');
  const overlay = document.getElementById('ipxOverlay');
  if (!header || !nav || !burger || !overlay) return;

  const mobile = window.matchMedia('(max-width: 980px)');
  const links = nav.querySelectorAll('a');

  function setMenu(open) {
    header.classList.toggle('ipx-open', open);
    overlay.classList.toggle('ipx-show', open);
    document.body.classList.toggle('ipx-lock', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  const isOpen = () => header.classList.contains('ipx-open');

  burger.addEventListener('click', () => setMenu(!isOpen()));
  overlay.addEventListener('click', () => setMenu(false));
  links.forEach(link => link.addEventListener('click', () => setMenu(false)));

  // Tapping the empty area of the menu closes it
  nav.addEventListener('click', e => { if (e.target === nav) setMenu(false); });

  document.addEventListener('keydown', e => {
    if (!isOpen()) return;

    if (e.key === 'Escape') {
      setMenu(false);
      burger.focus();
      return;
    }

    // Keep Tab inside the open menu
    if (e.key === 'Tab') {
      const items = [header.querySelector('.ipx-brand'), burger, ...links];
      const index = items.indexOf(document.activeElement);
      const step = e.shiftKey ? -1 : 1;
      e.preventDefault();
      items[(index + step + items.length) % items.length].focus();
    }
  });

  // Close the menu if the screen becomes desktop size
  mobile.addEventListener('change', e => { if (!e.matches) setMenu(false); });

  // Close it when returning with the browser Back button
  window.addEventListener('pageshow', () => setMenu(false));

  // Highlight the current page automatically
  const current = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '');
  const match = [...links].find(a => a.getAttribute('href').replace(/\.html$/, '') === current);
  if (match) {
    links.forEach(a => {
      a.classList.toggle('ipx-current', a === match);
      if (a === match) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  // Slightly more solid bar after scrolling
  const onScroll = () => header.classList.toggle('ipx-scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();