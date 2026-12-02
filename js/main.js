(function () {
  // Active nav link. Compares resolved paths so it works from subfolders
  // (blog/*.html links to ../blog.html). Anything under /blog/ counts as Blog.
  var normalize = function (p) { return p.replace(/\/$/, '/index.html'); };
  var here = normalize(window.location.pathname);
  var inBlog = here.indexOf('/blog/') !== -1;
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    if (link.hash) return; // in-page anchors like #contact
    var target = normalize(link.pathname);
    if (target === here || (inBlog && /\/blog\.html$/.test(target))) {
      link.classList.add('active');
    }
  });

  // Hero carousel
  var slides = document.querySelectorAll('.hero-slide');
  if (slides.length > 1) {
    var current = 0;
    setInterval(function () {
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
    }, 5000);
  }

  // Transparent nav over dark hero sections
  var nav = document.querySelector('nav');
  var darkHero = document.querySelector('.hero-bg, .offline-hero');
  if (nav && darkHero) {
    nav.classList.add('nav-transparent');
    window.addEventListener('scroll', function () {
      if (window.scrollY > 80) {
        nav.classList.remove('nav-transparent');
      } else {
        nav.classList.add('nav-transparent');
      }
    });
  }

  // Gallery lightbox
  var box = document.getElementById('lightbox');
  var items = document.querySelectorAll('.gallery-item');
  if (box && items.length) {
    var boxImg = box.querySelector('img');
    var idx = 0;
    var show = function (i) {
      idx = (i + items.length) % items.length;
      var src = items[idx].querySelector('img');
      boxImg.src = src.src;
      boxImg.alt = src.alt;
    };
    var open = function (i) {
      show(i);
      box.hidden = false;
      document.body.style.overflow = 'hidden';
    };
    var close = function () {
      box.hidden = true;
      document.body.style.overflow = '';
    };
    items.forEach(function (el, i) {
      el.addEventListener('click', function () { open(i); });
    });
    box.querySelector('.lightbox-close').addEventListener('click', close);
    box.querySelector('.lightbox-prev').addEventListener('click', function (e) { e.stopPropagation(); show(idx - 1); });
    box.querySelector('.lightbox-next').addEventListener('click', function (e) { e.stopPropagation(); show(idx + 1); });
    box.addEventListener('click', function (e) { if (e.target === box || e.target === boxImg) close(); });
    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }
})();
