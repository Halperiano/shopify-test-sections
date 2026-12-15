/* ============================================
   UTOPICK LAB · Interacciones
   ============================================ */
(function(){
  // ---- HERO SLIDER ----
  const hero = document.querySelector('[data-ul-hero]');
  if(hero){
    const slides = hero.querySelectorAll('.ul-hero__slide');
    const dots   = hero.querySelectorAll('.ul-hero__dots button');
    let i = 0, timer;
    const go = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s,idx)=>s.classList.toggle('is-active', idx===i));
      dots.forEach((d,idx)=>d.classList.toggle('is-active', idx===i));
    };
    const start = () => { timer = setInterval(()=>go(i+1), 5500); };
    const stop  = () => clearInterval(timer);
    hero.querySelector('.prev')?.addEventListener('click',()=>{go(i-1);stop();start();});
    hero.querySelector('.next')?.addEventListener('click',()=>{go(i+1);stop();start();});
    dots.forEach((d,idx)=>d.addEventListener('click',()=>{go(idx);stop();start();}));
    start();
  }

  // ---- PRODUCTS SLIDER ----
  const prod = document.querySelector('[data-ul-products]');
  if(prod){
    const track = prod.querySelector('.ul-products__track');
    const items = prod.querySelectorAll('.ul-product');
    const prev  = prod.querySelector('.prev');
    const next  = prod.querySelector('.next');
    let index = 0;
    const perView = () => window.innerWidth < 600 ? 1 : window.innerWidth < 900 ? 2 : 3;
    const max = () => Math.max(0, items.length - perView());
    const update = () => {
      const step = items[0].getBoundingClientRect().width + 24; // gap 1.5rem
      track.style.transform = `translateX(-${index*step}px)`;
      prev.disabled = index===0;
      next.disabled = index>=max();
    };
    prev.addEventListener('click',()=>{index=Math.max(0,index-1);update();});
    next.addEventListener('click',()=>{index=Math.min(max(),index+1);update();});
    window.addEventListener('resize',()=>{index=Math.min(index,max());update();});
    update();
  }
})();
