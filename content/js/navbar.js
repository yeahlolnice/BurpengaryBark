document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('mobileNav');

  if (!toggle || !nav) {
    console.warn('Navbar toggle or nav list not found');
    return;
  }

  function setOpen(isOpen) {
    nav.classList.toggle('open', isOpen);
    toggle.textContent = isOpen ? '✕' : '☰';
    toggle.setAttribute('aria-expanded', String(isOpen));
  }

  // Ensure closed on load (mobile)
  setOpen(false);

  toggle.addEventListener('click', function () {
    setOpen(!nav.classList.contains('open'));
  });

  // Close menu when a link is clicked
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      setOpen(false);
    });
  });

  // Optional: reset when resizing back to desktop
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
      nav.classList.remove('open');
      toggle.textContent = '☰';
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
});
