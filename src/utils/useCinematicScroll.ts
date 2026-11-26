import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useCinematicScroll(isReady: boolean = true) {
  useEffect(() => {
    if (!isReady) return;
    // Respect prefers-reduced-motion and Calm Mobile Performance (< 768px)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || window.innerWidth < 768) return;

    const ctx = gsap.context(() => {
      // 0. Hero Masked Editorial Opening Timeline (Fast & authoritative: ~0.75s)
      const heroTitle = document.querySelector('.hero-masked-title');
      const heroStaggerItems = document.querySelectorAll('.hero-stagger-item');
      const heroWatermark = document.querySelector('.hero-watermark');

      if (heroTitle || heroStaggerItems.length > 0) {
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        if (heroTitle) {
          heroTl.fromTo(
            heroTitle,
            { clipPath: 'inset(0 0 100% 0)', y: 18 },
            { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 0.68, clearProps: 'clipPath,transform' }
          );
        }

        if (heroStaggerItems.length > 0) {
          heroTl.fromTo(
            heroStaggerItems,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.07,
              clearProps: 'transform,opacity',
            },
            heroTitle ? '-=0.45' : 0
          );
        }
      }

      if (heroWatermark) {
        gsap.to(heroWatermark, {
          yPercent: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: heroWatermark.parentElement || document.body,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 1. Hero Background Parallax
      const heroBg = document.querySelector('.hero-bg-parallax');
      if (heroBg) {
        gsap.to(heroBg, {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: heroBg.parentElement || document.body,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 2. Cinematic Section Scroll Reveals (Fade in & Slide up on scroll, clearProps so nothing stays hidden)
      const revealElements = document.querySelectorAll('.cinematic-scroll-reveal');
      revealElements.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // 3. Staggered Leaders Cards Scroll Entrance
      const leaderCards = document.querySelectorAll('.leader-card-stagger');
      if (leaderCards.length > 0) {
        gsap.fromTo(
          leaderCards,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: leaderCards[0].parentElement || leaderCards[0],
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // 4. Staggered Campaign Cards Scroll Entrance
      const campaignCards = document.querySelectorAll('.campaign-card-stagger');
      if (campaignCards.length > 0) {
        gsap.fromTo(
          campaignCards,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: campaignCards[0].parentElement || campaignCards[0],
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // 5. Archival Parallax Background Layers in other sections
      const parallaxLayers = document.querySelectorAll('.archival-parallax-bg');
      parallaxLayers.forEach((layer) => {
        gsap.to(layer, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: layer.parentElement || layer,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      // 6. Number Counter Animation for Hero Stats
      const statElements = document.querySelectorAll('.stat-counter');
      statElements.forEach((statEl) => {
        const targetVal = statEl.getAttribute('data-target');
        if (targetVal) {
          const num = parseInt(targetVal, 10);
          if (!isNaN(num)) {
            const obj = { val: 0 };
            gsap.to(obj, {
              val: num,
              duration: 1.35,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: statEl,
                start: 'top 98%',
                toggleActions: 'play none none none',
              },
              onUpdate: () => {
                const prefix = statEl.getAttribute('data-prefix') || '';
                const suffix = statEl.getAttribute('data-suffix') || '';
                const formatted = Math.floor(obj.val).toString().padStart(targetVal.length > 1 ? 2 : 1, '0');
                statEl.textContent = `${prefix}${formatted}${suffix}`;
              },
            });
          }
        }
      });
    });

    const handleRefresh = () => ScrollTrigger.refresh();
    const timer = setTimeout(handleRefresh, 220);
    window.addEventListener('load', handleRefresh);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', handleRefresh);
      ctx.revert();
    };
  }, [isReady]);
}
