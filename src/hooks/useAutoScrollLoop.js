import { useEffect, useRef } from 'react';

/**
 * Drives a seamless horizontal auto-scroll loop that pauses on hover/touch
 * and stops its animation loop whenever the track is scrolled out of view.
 */
export function useAutoScrollLoop(speedPxPerSec = 30) {
  const trackRef = useRef(null);
  const firstSetRef = useRef(null);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const firstSet = firstSetRef.current;
    if (!track || !firstSet) return undefined;

    let rafId = 0;
    let isVisible = true;
    let lastTime = performance.now();
    let floatScroll = track.scrollLeft;

    const step = (now) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const loopWidth = firstSet.offsetWidth;
      const isScrollable = track.scrollWidth > track.clientWidth + 4 && loopWidth > 0;

      if (isScrollable && !pausedRef.current) {
        floatScroll += speedPxPerSec * dt;
        if (floatScroll >= loopWidth) {
          floatScroll -= loopWidth;
        }
        track.scrollLeft = floatScroll;
      } else {
        floatScroll = track.scrollLeft;
      }

      rafId = requestAnimationFrame(step);
    };

    const startLoop = () => {
      if (rafId || !isVisible) return;
      lastTime = performance.now();
      floatScroll = track.scrollLeft;
      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: '100px 0px' }
    );

    observer.observe(track);
    startLoop();

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, [speedPxPerSec]);

  const pauseAutoScroll = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    pausedRef.current = true;
  };

  const scheduleResume = (delayMs = 1200) => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      pausedRef.current = false;
    }, delayMs);
  };

  return { trackRef, firstSetRef, pauseAutoScroll, scheduleResume };
}
