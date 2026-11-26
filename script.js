const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.topbar nav');
menuButton.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelector('#rewind').addEventListener('click', () => {
  document.querySelector('#home').scrollIntoView({ behavior: 'smooth' });
});


// Subtle pointer parallax for the liquid chrome orb.
const heroArt = document.querySelector('#hero-art');
const orbStage = document.querySelector('.orb-stage');
if (heroArt && orbStage && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  heroArt.addEventListener('pointermove', (event) => {
    const rect = heroArt.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    orbStage.style.transform = `translate3d(${x * 13}px, ${y * 13}px, 0) rotateX(${-y * 8}deg) rotateY(${x * 10}deg)`;
  });
  heroArt.addEventListener('pointerleave', () => {
    orbStage.style.transform = '';
  });
}
