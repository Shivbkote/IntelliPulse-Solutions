(function () {
  const section = document.getElementById('ipxPurpose');
  if (!section || !('IntersectionObserver' in window)) return;

  const items = section.querySelectorAll(
    '.ipx-purpose-sidebar, .ipx-purpose-heading-area, .ipx-purpose-copy, .ipx-purpose-bottom'
  );
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'none';
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  items.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(18px)';
    item.style.transition = 'opacity .7s ease, transform .7s ease';
    observer.observe(item);
  });
})();