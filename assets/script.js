// Back-to-top + active link highlight on scroll
(function(){
  const btn = document.getElementById('backToTop');
  const showAt = 240;
  window.addEventListener('scroll', () => {
    if (window.scrollY > showAt) btn.classList.add('show'); else btn.classList.remove('show');
  });
  btn.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));

  // Active link highlight in header + sidebar
  const sections = ['more','zagadjenje','utjecaj','doprinos'].map(id => document.getElementById(id));
  const links = Array.from(document.querySelectorAll('.top-nav a'));
  const sideLinks = Array.from(document.querySelectorAll('.sidebar a'));

  function setActive(id){
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#'+id));
    sideLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#'+id));
  }

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
  }, { rootMargin: '-30% 0px -60% 0px', threshold: 0.05 });

  sections.forEach(s => s && obs.observe(s));
})();