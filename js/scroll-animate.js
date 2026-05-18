(function () {
  'use strict';

  var targets = document.querySelectorAll('[data-animate]');
  if (!targets.length) return;

  // Respect prefers-reduced-motion: immediately reveal all elements
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach(function (el) {
      el.classList.add('is-visible');
    });
    return;
  }

  // IntersectionObserver: reveal once when element enters the viewport
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // animate once only
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  targets.forEach(function (el) {
    observer.observe(el);
  });

}());
