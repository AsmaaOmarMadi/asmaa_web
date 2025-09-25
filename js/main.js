// main.js - toggle mobile nav and header shrink on scroll
(function () {
  const header = document.getElementById('header');
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.getElementById('primary-menu');

  // toggle mobile menu
  toggle.addEventListener('click', function () {
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    menu.classList.toggle('is-open');
  });

  // keyboard support for nav toggle
  toggle.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.click();
    }
  });

  // shrink header on scroll
  const SCROLL_THRESHOLD = 50;
  window.addEventListener('scroll', function () {
    if (window.scrollY > SCROLL_THRESHOLD) {
      header.classList.add('is--scrolled');
    } else {
      header.classList.remove('is--scrolled');
    }
  });

  // ensure links are keyboard friendly (focus outline)
  document.addEventListener('keyup', function (e) {
    if (e.key === 'Tab') document.body.classList.add('show-focus');
  });
})();
