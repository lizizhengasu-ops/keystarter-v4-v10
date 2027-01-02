import { useEffect } from 'react';

export default function AnimInit() {
  useEffect(() => {
    /* R2 reveal: IntersectionObserver, transform/opacity only, once.
       Elements start visible in CSS; JS adds .ks-reveal-init only when IO
       exists and motion is allowed, so no-JS / reduced-motion never hides
       content and CLS stays 0 (no layout properties animated). */
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && typeof IntersectionObserver !== "undefined") {
      /* R4: only elements below the fold start hidden (in-view content
         never flashes or blanks), rootMargin pre-reveals before entry,
         and a short failsafe reveals everything regardless of IO. */
      const els = Array.from(document.querySelectorAll("[data-reveal]"))
        .filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);
      els.forEach((el, i) => {
        (el as HTMLElement).style.transitionDelay = String(Math.min(i % 4, 3) * 60) + "ms";
        el.classList.add("ks-reveal-init");
      });
      const io = new IntersectionObserver((es) => {
        es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("ks-revealed"); io.unobserve(e.target); } });
      }, { rootMargin: "0px 0px 12% 0px" });
      els.forEach((el) => io.observe(el));
      const t = window.setTimeout(() => els.forEach((el) => el.classList.add("ks-revealed")), 4000);
      return () => { io.disconnect(); window.clearTimeout(t); };
    }
  }, []);
  useEffect(() => {
    /* R6 spotlight: one delegated pointermove writes --mx/--my on the
       hovered .ks-spotlight card only (no setState, rAF-throttled).
       Hover devices only; CSS hides the effect elsewhere. */
    if (!window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0; let ev: PointerEvent | null = null;
    const onMove = (e: PointerEvent) => {
      ev = e;
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        if (!ev) return;
        const card = (ev.target as HTMLElement | null)?.closest?.(".ks-spotlight") as HTMLElement | null;
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (ev.clientX - r.left) + "px");
        card.style.setProperty("--my", (ev.clientY - r.top) + "px");
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); if (raf) cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    const ANIM_SELECTORS = ['.hero-title', '.hero-subtitle', '.hero-cta', '.hero-link-large', '.float-in', '.scale-in', '.section-title', '.card-item', '.stagger-item', '.hero-image', '.parallax-up', '.parallax-slow', '.stagger-cards', '.content-block', '.section-in', '.img-zoom', '.fade-up', '.divider', '.text-reveal'];
    if (!ANIM_SELECTORS.some((s) => document.querySelector(s))) return;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
    const has = (sel: string) => !!document.querySelector(sel);
    
    // Hero entrance
    if (has('.hero-title')) gsap.from('.hero-title', {y:80,opacity:0,duration:1.5,ease:'expo.out',delay:0.15});
    if (has('.hero-subtitle')) gsap.from('.hero-subtitle', {y:40,opacity:0,duration:1.2,ease:'expo.out',delay:0.4});
    if (has('.hero-cta')) gsap.from('.hero-cta', {y:30,opacity:0,duration:1,ease:'power3.out',delay:0.7,scale:0.96});
    if (has('.hero-link-large')) gsap.from('.hero-link-large', {y:10,opacity:0,duration:0.6,ease:'power2.out',delay:0.9});
    
    // Scroll reveal animations
    if (has('.float-in')) gsap.from('.float-in', {y:60,opacity:0,duration:0.9,stagger:0.08,ease:'back.out(1.2)',scrollTrigger:{trigger:'.float-in',start:'top 85%'}});
    if (has('.scale-in')) gsap.from('.scale-in', {scale:0.98,opacity:0,duration:0.8,ease:'power3.out',scrollTrigger:{trigger:'.scale-in',start:'top 85%'}});
    if (has('.section-title')) gsap.from('.section-title', {y:20,opacity:0,duration:0.6,ease:'power2.out',scrollTrigger:{trigger:'.section-title',start:'top 90%'}});
    
    // Card grid entrance with stagger
    if (has('.card-item')) {
      gsap.set('.card-item', {opacity:0,y:30});
      gsap.to('.card-item', {opacity:1,y:0,stagger:0.1,duration:0.7,ease:'power3.out',scrollTrigger:{trigger:'.card-grid',start:'top 85%'}});
    }
    
    // Stagger items with delay
    if (has('.stagger-item')) {
      gsap.set('.stagger-item', {opacity:0,y:20});
      gsap.to('.stagger-item', {opacity:1,y:0,stagger:0.08,duration:0.6,ease:'power2.out',scrollTrigger:{trigger:'.stagger-grid',start:'top 85%'}});
    }
    
    // Parallax scroll effects
    if (has('.hero-image')) gsap.from('.hero-image', {scale:1.08,opacity:0,duration:1.5,ease:'power1.out',scrollTrigger:{trigger:'.hero-image',start:'top 60%',end:'bottom top',scrub:1.2}});
    if (has('.parallax-up')) gsap.from('.parallax-up', {y:80,opacity:0,duration:0.8,ease:'power2.out',scrollTrigger:{trigger:'.parallax-up',start:'top 85%',end:'bottom 60%',scrub:1}});
    if (has('.parallax-slow')) gsap.to('.parallax-slow', {y:-50,ease:'none',scrollTrigger:{trigger:'.parallax-slow',start:'top bottom',end:'bottom top',scrub:2}});
    
    // Card stagger with back.out
    if (has('.stagger-cards')) gsap.from('.stagger-cards', {y:30,opacity:0,stagger:0.05,duration:0.65,ease:'back.out(1.2)',scrollTrigger:{trigger:'.stagger-cards',start:'top 85%'}});
    
    // Content block with stagger
    if (has('.content-block')) gsap.from('.content-block', {y:30,opacity:0,duration:0.6,stagger:0.08,ease:'power2.out',scrollTrigger:{trigger:'.content-block',start:'top 85%'}});
    
    // Section entrance scale
    if (has('.section-in')) gsap.from('.section-in', {y:40,opacity:0,scale:0.99,duration:0.7,ease:'power2.out',scrollTrigger:{trigger:'.section-in',start:'top 88%',end:'bottom 30%',scrub:0.5}});
    
    // Image zoom on scroll
    if (has('.img-zoom')) gsap.from('.img-zoom', {scale:1.1,opacity:0.8,duration:0.8,ease:'power1.out',scrollTrigger:{trigger:'.img-zoom',start:'top 80%'}});
    
    // Quick fade up utility
    if (has('.fade-up')) gsap.from('.fade-up', {y:20,opacity:0,duration:0.5,stagger:0.04,ease:'power2.out',scrollTrigger:{trigger:'.fade-up',start:'top 85%'}});
    
    // Section divider glow
    if (has('.divider')) gsap.from('.divider', {scaleX:0,opacity:0,duration:0.6,ease:'power2.inOut',scrollTrigger:{trigger:'.divider',start:'top 90%'}});
    
    // Text reveal
    if (has('.text-reveal')) gsap.from('.text-reveal', {y:10,opacity:0,duration:0.4,stagger:0.03,ease:'power1.out',scrollTrigger:{trigger:'.text-reveal',start:'top 85%'}});
    
    // Nav entrance
    
    setTimeout(() => ScrollTrigger.refresh(), 200);
    })();
    return () => { cancelled = true; };
  }, []);
  return null;
}
