(function () {
  var page = document.querySelector('.ev-page');
  function all(s) { return page.querySelectorAll(s); }

  // Moving word strip
  var words = ['Festivals', 'Retreats', 'Job Fairs', 'Conventions', 'Seminars', 'Film Screenings', 'Arts & Music', 'Outbound', 'Corporate Events','Customized Travel Experiences', 'Networking Events', 'Community Drives' ];
  var strip = words.map(function (w) { return w + ' <i>✦</i> '; }).join('');
  document.getElementById('ev-marq').innerHTML = strip + strip;

  // Bunting flags and confetti
  var colors = ['#0a493d', '#4e3c26', '#0b251e'], flags = '';
  for (var i = 0; i < 22; i++) {
    flags += '<path fill="' + colors[i % 3] + '" d="M' + (i * 55 + 8) + ' 0h40l-20 52z"/>';
  }
  document.getElementById('ev-flags').innerHTML = flags;
  for (var j = 0; j < 18; j++) {
    var dot = document.createElement('i');
    dot.style.left = Math.random() * 100 + '%';
    dot.style.animationDuration = 9 + Math.random() * 9 + 's';
    dot.style.animationDelay = -Math.random() * 14 + 's';
    document.getElementById('ev-conf').appendChild(dot);
  }

  // Scroll reveal
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    all('.ev-rev').forEach(function (el) { io.observe(el); });
  }

  // Number counters
  all('[data-n]').forEach(function (el) {
    var target = Number(el.dataset.n), n = 0;
    el.textContent = 0;
    var timer = setInterval(function () {
      el.textContent = ++n;
      if (n >= target) clearInterval(timer);
    }, 180);
  });

  // Event filter
  all('.ev-filter button').forEach(function (button) {
    button.addEventListener('click', function () {
      all('.ev-filter button').forEach(function (b) { b.classList.toggle('on', b === button); });
      all('.ev-card').forEach(function (card) {
        card.classList.toggle('hide', button.dataset.f !== 'all' && card.dataset.c !== button.dataset.f);
      });
    });
  });

  // Gallery popup
  var box = document.getElementById('ev-lb'), big = box.querySelector('img');
  all('.ev-gal img').forEach(function (img) {
    img.addEventListener('click', function () {
      big.src = img.src; big.alt = img.alt; box.classList.add('open');
    });
  });
  box.addEventListener('click', function () { box.classList.remove('open'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') box.classList.remove('open'); });

  // Smooth scrolling
  all('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.querySelector(link.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  // Blinking stars in the dark sections
  all('.ev-hero, .ev-dhaar, .ev-contact').forEach(function (section) {
    var stars = '';
    for (var s = 0; s < 22; s++) {
      stars += '<b style="left:' + Math.random() * 98 + '%;top:' + Math.random() * 96 + '%;font-size:' +
        (8 + Math.random() * 12) + 'px;animation-delay:-' + Math.random() * 3 + 's">✦</b>';
    }
    section.insertAdjacentHTML('afterbegin', '<div class="ev-stars" aria-hidden="true">' + stars + '</div>');
  });

  // Festival lights under the DHAAR bunting
  page.querySelector('.ev-bunting').insertAdjacentHTML('afterend',
    '<div class="ev-lights" aria-hidden="true">' + new Array(41).join('<i></i>') + '</div>');

  // Swipe progress bar (shows on mobile)
  all('.ev-grid, .ev-feat, .ev-gal').forEach(function (row) {
    var bar = document.createElement('div');
    bar.className = 'ev-swipe';
    bar.innerHTML = '<span></span>';
    row.after(bar);
    function update() {
      var size = row.clientWidth / row.scrollWidth;
      var max = row.scrollWidth - row.clientWidth;
      var thumb = bar.firstChild;
      bar.style.visibility = max > 5 ? 'visible' : 'hidden';
      thumb.style.width = size * 100 + '%';
      thumb.style.marginLeft = (max > 0 ? row.scrollLeft / max : 0) * (1 - size) * 100 + '%';
    }
    row.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('load', update);
    if (row.classList.contains('ev-grid')) {
      all('.ev-filter button').forEach(function (button) {
        button.addEventListener('click', function () { row.scrollLeft = 0; update(); });
      });
    }
    update();
  });
})();