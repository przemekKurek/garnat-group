(function () {
  'use strict';
  const header = document.querySelector('.site-header');
  const menu = header.querySelector('.mobile-menu');
  const trigger = menu.querySelector('summary');

  function updateHeader() {
    header.classList.toggle('scrolled', window.scrollY > 24);
  }
  header.classList.add('pinned');
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      trigger.focus();
    }
  });
  document.addEventListener('click', function (event) {
    if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
  });
  document.addEventListener('focusin', function (event) {
    if (!menu.contains(event.target)) menu.open = false;
  });
})();
