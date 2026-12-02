// CURSOR
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth <= 768;

if (!isMobile) {
  let ringX = 0, ringY = 0, dotX = 0, dotY = 0;

  window.addEventListener('mousemove', (e) => {
    dotX = e.clientX;
    dotY = e.clientY;
    cursorDot.style.left = dotX + 'px';
    cursorDot.style.top = dotY + 'px';
    cursorDot.style.opacity = '1';
    cursorRing.style.opacity = '0.4';
  });

  function animateRing() {
    ringX += (dotX - ringX) * 0.12;
    ringY += (dotY - ringY) * 0.12;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, .wedding-card-img-wrap, .design-gallery-item').forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
  });
} else {
  if (cursorDot) cursorDot.style.display = 'none';
  if (cursorRing) cursorRing.style.display = 'none';
}

// SCROLL REVEAL
document.querySelectorAll('[data-reveal]').forEach(el => {
  new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('revealed');
    });
  }, { threshold: 0.12 }).observe(el);
});

// DESIGN GALLERY AUTO-SLIDE
const designAssets = [
  ...Array.from({ length: 21 }, (_, i) => `assets/design${i + 1}.jpg`),
  ...Array.from({ length: 5 }, (_, i) => `assets/design${i + 22}.jpg`)
];
const track = document.getElementById('designGalleryTrack');

if (track) {
  const allImgs = [...designAssets, ...designAssets];
  track.innerHTML = allImgs.map(src =>
    `<div class="design-gallery-item"><img src="${src}" alt="" loading="lazy" /></div>`
  ).join('');

  const wrap = track.closest('.design-gallery-wrap');
  makeDraggable2(wrap);
}

function makeDraggable2(wrap) {
  let isDown = false, startX = 0, scrollLeft = 0;

  wrap.addEventListener('mousedown', (e) => {
    isDown = true;
    wrap.classList.add('dragging');
    startX = e.pageX - wrap.offsetLeft;
    scrollLeft = wrap.scrollLeft;
  });

  window.addEventListener('mouseup', () => { isDown = false; wrap.classList.remove('dragging'); });
  wrap.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    wrap.scrollLeft = scrollLeft - (e.pageX - wrap.offsetLeft - startX) * 1.5;
  });

  wrap.addEventListener('touchstart', (e) => {
    startX = e.touches[0].pageX - wrap.offsetLeft;
    scrollLeft = wrap.scrollLeft;
  }, { passive: true });

  wrap.addEventListener('touchmove', (e) => {
    wrap.scrollLeft = scrollLeft - (e.touches[0].pageX - wrap.offsetLeft - startX) * 1.5;
  }, { passive: true });
}

// WEDDING CAROUSEL DRAG
function makeDraggable(carouselId) {
  const carousel = document.getElementById(carouselId);
  const wrap = carousel?.closest('.wedding-carousel-wrap');
  if (!wrap || !carousel) return;

  let isDown = false, startX = 0, scrollLeft = 0;

  wrap.addEventListener('mousedown', (e) => {
    isDown = true;
    wrap.classList.add('dragging');
    startX = e.pageX - wrap.offsetLeft;
    scrollLeft = wrap.scrollLeft;
  });

  wrap.addEventListener('mouseleave', () => { isDown = false; wrap.classList.remove('dragging'); });
  wrap.addEventListener('mouseup', () => { isDown = false; wrap.classList.remove('dragging'); });
  wrap.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    wrap.scrollLeft = scrollLeft - (e.pageX - wrap.offsetLeft - startX) * 1.5;
  });

  wrap.addEventListener('touchstart', (e) => {
    startX = e.touches[0].pageX - wrap.offsetLeft;
    scrollLeft = wrap.scrollLeft;
  }, { passive: true });

  wrap.addEventListener('touchmove', (e) => {
    wrap.scrollLeft = scrollLeft - (e.touches[0].pageX - wrap.offsetLeft - startX) * 1.5;
  }, { passive: true });
}

makeDraggable('weddingCarousel');

// WEDDING CARD IMAGE CLICK
document.querySelectorAll('.wedding-card-img-wrap').forEach(wrap => {
  wrap.addEventListener('click', () => {
    const href = wrap.dataset.href;
    if (href && href !== '#') window.location.href = href;
  });
});