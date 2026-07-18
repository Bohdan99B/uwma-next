'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

import { motion } from '@/config/motion';

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const animatedElements = new WeakSet<Element>();

const entranceKeyframes: Record<string, Keyframe[]> = {
  'fade-in': [{ opacity: 0 }, { opacity: 1 }],
  'from-left': [
    { opacity: 0, transform: 'translate3d(-24px, 0, 0)' },
    { opacity: 1, transform: 'translate3d(0, 0, 0)' },
  ],
  'from-right': [
    { opacity: 0, transform: 'translate3d(24px, 0, 0)' },
    { opacity: 1, transform: 'translate3d(0, 0, 0)' },
  ],
  scale: [
    { opacity: 0, transform: 'scale(.98)' },
    { opacity: 1, transform: 'scale(1)' },
  ],
  image: [
    { opacity: 0, transform: 'scale(.98)' },
    { opacity: 1, transform: 'scale(1)' },
  ],
  heading: [
    { opacity: 0, filter: 'blur(5px)', transform: 'translate3d(0, 16px, 0)' },
    { opacity: 1, filter: 'blur(0)', transform: 'translate3d(0, 0, 0)' },
  ],
  'fade-up': [
    { opacity: 0, transform: 'translate3d(0, 24px, 0)' },
    { opacity: 1, transform: 'translate3d(0, 0, 0)' },
  ],
};

function playEntrance(element: HTMLElement, delay = 0, variant = 'fade-up') {
  const animation = element.animate(entranceKeyframes[variant] ?? entranceKeyframes['fade-up'], {
    duration: variant === 'image' ? motion.duration.slow : motion.duration.medium,
    delay,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    fill: 'both',
  });
  animation.onfinish = () => animation.cancel();
}

export function MotionRuntime() {
  const pathname = usePathname();
  const progressRef = useRef<HTMLSpanElement>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const showBackToTopRef = useRef(false);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const observed = document.querySelectorAll<HTMLElement>('[data-motion], [data-stagger]');
    const main = document.querySelector<HTMLElement>('[data-page-shell]');

    if (!reduced) {
      const routeAnimation = main?.animate(
        [
          { opacity: 0.72, transform: 'translateY(8px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        {
          duration: motion.duration.normal,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        },
      );
      if (routeAnimation) routeAnimation.onfinish = () => routeAnimation.cancel();
    }

    if (reduced || !('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        if (!animatedElements.has(element)) {
          animatedElements.add(element);
          if (element.hasAttribute('data-stagger')) {
            Array.from(element.children).forEach((child, index) => {
              playEntrance(child as HTMLElement, index * 70);
            });
          } else {
            playEntrance(element, 0, element.dataset.motion ?? 'fade-up');
          }
        }
        observer.unobserve(entry.target);
      });
    }, motion.viewport);

    observed.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const scrollToHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (!hash) return;

      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start',
        });
      });
    };

    scrollToHash();
    window.addEventListener('hashchange', scrollToHash);
    return () => window.removeEventListener('hashchange', scrollToHash);
  }, [pathname]);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollTop = window.scrollY;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(scrollTop / scrollable, 1) : 0;

      progressRef.current?.style.setProperty('transform', `scaleX(${progress})`);
      const nextShowBackToTop = scrollTop > 640;
      if (nextShowBackToTop !== showBackToTopRef.current) {
        showBackToTopRef.current = nextShowBackToTop;
        setShowBackToTop(nextShowBackToTop);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <>
      <div className="reading-progress" aria-hidden="true">
        <span ref={progressRef} />
      </div>
      <button
        type="button"
        className="back-to-top"
        data-visible={showBackToTop || undefined}
        aria-label="Повернутися нагору"
        onClick={() =>
          window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
        }
      >
        <ArrowUp aria-hidden="true" className="size-5" strokeWidth={2} />
      </button>
    </>
  );
}
