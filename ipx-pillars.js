(function () {
  var section = document.getElementById('ipxPillars');
  if (!section) return;

  // Reveal on scroll
  var items = section.querySelectorAll('.ipx-reveal');
  if ('IntersectionObserver' in window) {
    section.classList.add('ipx-js');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('ipx-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { observer.observe(el); });
  }

  // Soft light follows the mouse or finger on each card
  section.querySelectorAll('.ipx-card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var box = card.getBoundingClientRect();
      card.style.setProperty('--x', (e.clientX - box.left) + 'px');
      card.style.setProperty('--y', (e.clientY - box.top) + 'px');
    });
  });
})();