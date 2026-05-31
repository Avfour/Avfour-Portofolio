// Custom cursor
const cursor = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  cursorRing.style.left = e.clientX + 'px';
  cursorRing.style.top = e.clientY + 'px';
});

const hoverTargets = document.querySelectorAll('a, .product-image-wrap, button');
hoverTargets.forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
});

// Scroll reveal
const revealEls = document.querySelectorAll('[data-reveal]');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));

// Image click → open preview
document.getElementById('premiumImgWrap').addEventListener('click', () => {
  window.location.href = 'https://avfour.github.io/Premium-1-Aurelia/';
});

document.getElementById('standardImgWrap').addEventListener('click', () => {
  window.location.href = 'https://avfour.github.io/Standart-1-Aurelia/';
});