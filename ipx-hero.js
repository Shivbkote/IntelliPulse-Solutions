(function () {
  const hero = document.getElementById('ipxHero');
  if (!hero) return;
  const header = document.getElementById('ipxHeader');
  const GAP = 18; // space between navbar and hero, in px

  // Set the top space from the real navbar height
  function setSpace() {
    if (!header) return;
    const heroTop = hero.getBoundingClientRect().top + window.scrollY;
    const navBottom = header.offsetTop + header.offsetHeight;
    hero.style.paddingTop = Math.max(GAP, navBottom + GAP - heroTop) + 'px';
  }
  setSpace();
  window.addEventListener('resize', setSpace);
  window.addEventListener('load', setSpace);

  // Pause the floating artwork when the hero is off screen
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      hero.classList.toggle('ipx-paused', !entry.isIntersecting);
    }).observe(hero);
  }
})();