
// main.js - handles mobile menu and scroll reveal
document.addEventListener('DOMContentLoaded', function(){
  // Active nav highlight
  const links = document.querySelectorAll('nav a');
  links.forEach(a=>{
    if(location.pathname.endsWith(a.getAttribute('href')) || (location.pathname.endsWith('/') && a.getAttribute('href')=='index.html')){
      a.classList.add('active');
    }
  });

  // Mobile menu toggle
  const btn = document.getElementById('menuBtn');
  const nav = document.getElementById('navLinks');
  if(btn){
    btn.addEventListener('click', ()=>{
      nav.classList.toggle('open');
    });
  }

  // Intersection Observer for reveal animations
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, {threshold:0.15});

  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
});
