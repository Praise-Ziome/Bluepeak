// Smooth in-page navigation and "Back to top"
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    var id = link.getAttribute('href');
    var target = id === '#top' ? document.body : document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var y = id === '#top' ? 0 : target.getBoundingClientRect().top + window.scrollY - 24;
    window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    if (history.replaceState) history.replaceState(null, '', id === '#top' ? location.pathname : id);
  });
});

// Hide broken portfolio images so the gradient placeholder shows
document.querySelectorAll('.thumb img').forEach(function (img) {
  img.addEventListener('error', function () { img.style.display = 'none'; });
});

// Contact form: opens the visitor's email app with the message filled in
var form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var body = d.get('message') + '\n\nFrom: ' + d.get('name') + ' (' + d.get('email') + ')';
    location.href = 'mailto:infobluepeaksolutions@proton.me?subject=' + encodeURIComponent('Website enquiry from ' + d.get('name')) + '&body=' + encodeURIComponent(body);
  });
}

// Mobile menu
(function () {
  var nav = document.getElementById('site-nav');
  var btn = nav && nav.querySelector('.menu-btn');
  if (!btn) return;
  function setOpen(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  btn.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
  nav.querySelectorAll('.nav-links a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) setOpen(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 760) setOpen(false); });
})();
