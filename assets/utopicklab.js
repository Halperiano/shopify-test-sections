/* ============================================================
   UTOPICK LAB — Interacciones
   Hero: fade cada 5 seg | Productos: desliza cada 6 seg
   ============================================================ */
(function () {

  /* ── HERO SLIDER (fade / difuminación) ─────────────────── */
  const hero = document.querySelector('[data-ul-hero]');
  if (hero) {
    const slides = hero.querySelectorAll('.ul-hero__slide');
    const dots   = hero.querySelectorAll('.ul-hero__dots button');
    let current  = 0;
    let timer;

    const goTo = (n) => {
      slides[current].classList.remove('is-active');
      dots[current]  && dots[current].classList.remove('is-active');
      current = (n + slides.length) % slides.length;
      slides[current].classList.add('is-active');
      dots[current]  && dots[current].classList.add('is-active');
    };

    const start = () => { timer = setInterval(() => goTo(current + 1), 5000); };
    const stop  = () => clearInterval(timer);
    const reset = () => { stop(); start(); };

    const prev = hero.querySelector('.ul-hero__arrow.prev');
    const next = hero.querySelector('.ul-hero__arrow.next');
    prev && prev.addEventListener('click', () => { goTo(current - 1); reset(); });
    next && next.addEventListener('click', () => { goTo(current + 1); reset(); });
    dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); reset(); }));

    /* pause on hover */
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', start);

    start();
  }

  /* ── PRODUCTS SLIDER (auto + manual) ───────────────────── */
  const prod = document.querySelector('[data-ul-products]');
  if (prod) {
    const track    = prod.querySelector('.ul-products__track');
    const items    = prod.querySelectorAll('.ul-product');
    const prevBtn  = prod.querySelector('.ul-products__nav .prev');
    const nextBtn  = prod.querySelector('.ul-products__nav .next');
    const bar      = prod.querySelector('.ul-products__progress-bar');
    let idx = 0;
    let autoTimer, barTimer;

    const perView = () => {
      const w = window.innerWidth;
      return w < 600 ? 1 : w < 900 ? 2 : 3;
    };
    const maxIdx = () => Math.max(0, items.length - perView());

    const update = () => {
      if (!items.length) return;
      const step = items[0].getBoundingClientRect().width + 24; /* gap 1.5rem */
      track.style.transform = `translateX(-${idx * step}px)`;
      if (prevBtn) prevBtn.disabled = idx === 0;
      if (nextBtn) nextBtn.disabled = idx >= maxIdx();
    };

    /* progress bar animation */
    const resetBar = () => {
      if (!bar) return;
      bar.style.transition = 'none';
      bar.style.width = '0%';
      /* force reflow */
      bar.offsetWidth; // eslint-disable-line no-unused-expressions
      bar.style.transition = 'width 6s linear';
      bar.style.width = '100%';
    };

    const startAuto = () => {
      resetBar();
      autoTimer = setInterval(() => {
        idx = idx >= maxIdx() ? 0 : idx + 1;
        update();
        resetBar();
      }, 6000);
    };
    const stopAuto = () => {
      clearInterval(autoTimer);
      if (bar) { bar.style.transition = 'none'; bar.style.width = '0%'; }
    };
    const resetAuto = () => { stopAuto(); startAuto(); };

    prevBtn && prevBtn.addEventListener('click', () => {
      idx = Math.max(0, idx - 1);
      update();
      resetAuto();
    });
    nextBtn && nextBtn.addEventListener('click', () => {
      idx = Math.min(maxIdx(), idx + 1);
      update();
      resetAuto();
    });

    /* pause on hover */
    prod.addEventListener('mouseenter', stopAuto);
    prod.addEventListener('mouseleave', () => { if (idx <= maxIdx()) startAuto(); });

    window.addEventListener('resize', () => {
      idx = Math.min(idx, maxIdx());
      update();
    });

    update();
    startAuto();
  }

})();
