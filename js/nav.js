(function () {
  'use strict';

  var header    = document.querySelector('.site-nav');
  var hamburger = document.querySelector('.nav-hamburger');
  var drawer    = document.querySelector('.nav-drawer');
  var overlay   = document.querySelector('.nav-overlay');

  if (!header || !hamburger || !drawer || !overlay) return;

  // ---- Scroll: add .is-scrolled class ----
  // Pages with data-nav="solid" always show the solid navbar regardless of scroll
  var isSolid = header.dataset.nav === 'solid';

  function onScroll() {
    if (isSolid) return;
    header.classList.toggle('is-scrolled', window.scrollY > 60);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run immediately (page may already be scrolled on load)

  // ---- Active link detection ----
  var currentFile = window.location.pathname.split('/').pop() || 'index.html';
  // If path is empty or '/', treat as index.html
  if (currentFile === '' || currentFile === '/') currentFile = 'index.html';

  document.querySelectorAll('.nav-links a, .nav-drawer a').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentFile) {
      link.classList.add('is-active');
    } else {
      link.classList.remove('is-active');
    }
  });

  // ---- Drawer open / close ----
  function openDrawer() {
    document.body.classList.add('nav-open');
    hamburger.setAttribute('aria-expanded', 'true');
    drawer.removeAttribute('aria-hidden');
    // Move focus to the first focusable link inside the drawer
    var firstLink = drawer.querySelector('a');
    if (firstLink) firstLink.focus();
  }

  function closeDrawer() {
    document.body.classList.remove('nav-open');
    hamburger.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    hamburger.focus(); // return focus to trigger element
  }

  hamburger.addEventListener('click', function () {
    if (document.body.classList.contains('nav-open')) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  // Close on overlay click
  overlay.addEventListener('click', closeDrawer);

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
      closeDrawer();
    }
  });

  // Close drawer when a link inside it is clicked (navigation)
  drawer.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      closeDrawer();
    });
  });

}());
