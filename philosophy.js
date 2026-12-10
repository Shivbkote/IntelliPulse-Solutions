(function () {
  var section = document.getElementById('philosophy');
  if (!section || !('IntersectionObserver' in window)) return;

  section.classList.add('ph-js');

  // Play the entrance when the section scrolls into view
  var observer = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) {
      section.classList.add('ph-in');
      observer.disconnect();
    }
  }, { threshold: 0.15 });

  observer.observe(section);
})();