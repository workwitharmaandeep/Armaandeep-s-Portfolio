import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import './Carousel.css';

export default function Carousel({
  items,
  renderItem,
  getItemKey,
  label,
  itemNoun = 'slide',
  jumpRequest = null,
}) {
  const totalSlides = items.length;
  const [settledIndex, setSettledIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState('');

  const trackRef = useRef(null);
  const slideRefs = useRef([]);
  const pendingTargetRef = useRef(null);
  const pendingCompensateRef = useRef(null);
  const rafRef = useRef(null);
  const settleTimerRef = useRef(null);
  const snapRestoreRafRef = useRef(null);
  const hasInteractedRef = useRef(false);
  const lastAnnouncedRef = useRef(0);
  const initializedRef = useRef(false);

  const half = Math.floor(totalSlides / 2);

  const getVisualOrder = useCallback(
    (index, centerIndex) => {
      if (totalSlides < 3) return index;
      return ((index - centerIndex + half + totalSlides) % totalSlides) - half;
    },
    [half, totalSlides]
  );

  const getCenterScrollLeft = useCallback((slideEl, track) => {
    if (!slideEl || !track) return 0;
    const centeredLeft = slideEl.offsetLeft - (track.clientWidth - slideEl.clientWidth) / 2;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    return Math.max(0, Math.min(centeredLeft, maxScroll));
  }, []);

  const restoreSnap = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    if (snapRestoreRafRef.current) cancelAnimationFrame(snapRestoreRafRef.current);
    snapRestoreRafRef.current = requestAnimationFrame(() => {
      snapRestoreRafRef.current = requestAnimationFrame(() => {
        if (trackRef.current) {
          trackRef.current.style.scrollSnapType = '';
        }
      });
    });
  }, []);

  // Synchronously center slide 0 on initial mount and compensate scrollLeft when circular order shifts
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track || totalSlides === 0) return;

    if (!initializedRef.current) {
      initializedRef.current = true;
      const firstSlide = slideRefs.current[0];
      if (firstSlide) {
        track.style.scrollSnapType = 'none';
        track.scrollLeft = getCenterScrollLeft(firstSlide, track);
        track.style.scrollSnapType = '';
      }
      return;
    }

    const comp = pendingCompensateRef.current;
    if (comp && comp.index === settledIndex) {
      pendingCompensateRef.current = null;
      const targetSlide = slideRefs.current[settledIndex];
      if (targetSlide) {
        track.scrollLeft = comp.beforeScroll + (targetSlide.offsetLeft - comp.beforeLeft);
      }
      restoreSnap();
    }
  }, [getCenterScrollLeft, restoreSnap, settledIndex, totalSlides]);

  // Keep current slide centered on viewport / container resize
  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') return undefined;

    const ro = new ResizeObserver(() => {
      if (pendingTargetRef.current !== null || pendingCompensateRef.current !== null) return;
      const activeSlide = slideRefs.current[settledIndex];
      if (!activeSlide || !trackRef.current) return;
      trackRef.current.style.scrollSnapType = 'none';
      trackRef.current.scrollLeft = getCenterScrollLeft(activeSlide, trackRef.current);
      trackRef.current.style.scrollSnapType = '';
    });

    ro.observe(track);
    return () => ro.disconnect();
  }, [getCenterScrollLeft, settledIndex]);

  const computeNearestCenteredIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track || totalSlides === 0) return 0;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIndex = 0;
    let smallestDistance = Infinity;

    for (let i = 0; i < totalSlides; i += 1) {
      const slideEl = slideRefs.current[i];
      if (!slideEl) continue;
      const slideCenter = slideEl.offsetLeft + slideEl.clientWidth / 2;
      const distance = Math.abs(slideCenter - trackCenter);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestIndex = i;
      }
    }
    return closestIndex;
  }, [totalSlides]);

  const commitSettled = useCallback(
    (actualIndex) => {
      const track = trackRef.current;
      pendingTargetRef.current = null;
      setActiveIndex(actualIndex);

      if (hasInteractedRef.current && actualIndex !== lastAnnouncedRef.current) {
        lastAnnouncedRef.current = actualIndex;
        setAnnouncement(`Showing ${itemNoun} ${actualIndex + 1} of ${totalSlides}`);
      }

      if (track && actualIndex !== settledIndex) {
        const targetSlide = slideRefs.current[actualIndex];
        if (targetSlide) {
          track.style.scrollSnapType = 'none';
          pendingCompensateRef.current = {
            index: actualIndex,
            beforeLeft: targetSlide.offsetLeft,
            beforeScroll: track.scrollLeft,
          };
          setSettledIndex(actualIndex);
          return;
        }
      }

      if (track) {
        track.style.scrollSnapType = '';
      }
    },
    [itemNoun, settledIndex, totalSlides]
  );

  const scrollToSlideIndex = useCallback(
    (targetIndex, { smooth = true, markInteracted = true } = {}) => {
      const track = trackRef.current;
      if (!track || totalSlides === 0) return;

      const normalizedTarget = ((targetIndex % totalSlides) + totalSlides) % totalSlides;
      const slideEl = slideRefs.current[normalizedTarget];
      if (!slideEl) return;

      if (markInteracted) {
        hasInteractedRef.current = true;
      }

      pendingTargetRef.current = normalizedTarget;
      setActiveIndex(normalizedTarget);

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const useSmooth = smooth && !prefersReduced;
      const targetLeft = getCenterScrollLeft(slideEl, track);

      track.style.scrollSnapType = 'none';
      track.scrollTo({
        left: targetLeft,
        behavior: useSmooth ? 'smooth' : 'auto',
      });

      if (!useSmooth) {
        commitSettled(normalizedTarget);
      }
    },
    [commitSettled, getCenterScrollLeft, totalSlides]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const supportsScrollEnd = 'onscrollend' in window;

    const handleSettled = () => {
      const actualIndex = computeNearestCenteredIndex();
      commitSettled(actualIndex);
    };

    const handleScroll = () => {
      if (pendingTargetRef.current === null) {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => {
          hasInteractedRef.current = true;
          setActiveIndex(computeNearestCenteredIndex());
        });
      }

      if (!supportsScrollEnd) {
        if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
        settleTimerRef.current = setTimeout(handleSettled, 130);
      }
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', handleSettled);
    }

    return () => {
      track.removeEventListener('scroll', handleScroll);
      if (supportsScrollEnd) {
        track.removeEventListener('scrollend', handleSettled);
      }
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
      if (snapRestoreRafRef.current) cancelAnimationFrame(snapRestoreRafRef.current);
    };
  }, [commitSettled, computeNearestCenteredIndex]);

  useEffect(() => {
    if (!jumpRequest || jumpRequest.index < 0 || jumpRequest.index >= totalSlides) return undefined;
    const frame = requestAnimationFrame(() => {
      scrollToSlideIndex(jumpRequest.index, { smooth: true, markInteracted: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [jumpRequest, scrollToSlideIndex, totalSlides]);

  const stepCarousel = (delta) => {
    if (totalSlides <= 1) return;
    const track = trackRef.current;
    const baseIndex =
      pendingTargetRef.current !== null ? pendingTargetRef.current : activeIndex;

    // If rapid clicks push beyond adjacent parked order (critical for N = 4), re-park synchronously first
    const nextIndex = (baseIndex + delta + totalSlides) % totalSlides;
    if (track && totalSlides >= 3 && Math.abs(getVisualOrder(nextIndex, settledIndex)) > 1) {
      const baseSlide = slideRefs.current[baseIndex];
      if (baseSlide && baseIndex !== settledIndex) {
        track.style.scrollSnapType = 'none';
        pendingCompensateRef.current = {
          index: baseIndex,
          beforeLeft: baseSlide.offsetLeft,
          beforeScroll: track.scrollLeft,
        };
        setSettledIndex(baseIndex);
        requestAnimationFrame(() => {
          scrollToSlideIndex(nextIndex);
        });
        return;
      }
    }

    scrollToSlideIndex(nextIndex);
  };

  const handleTrackKeyDown = (event) => {
    if (event.target !== trackRef.current) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepCarousel(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepCarousel(1);
    }
  };

  const showControls = totalSlides > 1;

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div className="carousel-viewport">
        {showControls && (
          <>
            <button
              type="button"
              className="carousel-side-btn carousel-side-btn--prev"
              onClick={() => stepCarousel(-1)}
              aria-label={`Previous ${itemNoun}`}
            >
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <button
              type="button"
              className="carousel-side-btn carousel-side-btn--next"
              onClick={() => stepCarousel(1)}
              aria-label={`Next ${itemNoun}`}
            >
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </>
        )}

        <div
          ref={trackRef}
          className="carousel-track"
          tabIndex={0}
          role="group"
          aria-label={`${label} slides`}
          onKeyDown={handleTrackKeyDown}
        >
          {items.map((item, index) => {
            const isActive = activeIndex === index;
            return (
              <div
                key={getItemKey(item, index)}
                ref={(el) => {
                  slideRefs.current[index] = el;
                }}
                style={{ order: getVisualOrder(index, settledIndex) }}
                className={`carousel-slide${isActive ? ' is-active' : ''}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${totalSlides}`}
              >
                {renderItem(item, index, { isActive })}
              </div>
            );
          })}
        </div>
      </div>

      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>

      {showControls && (
        <div className="carousel-pagination">
          <nav className="carousel-dots" aria-label={`Choose ${itemNoun} slide`}>
            {items.map((item, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={getItemKey(item, index)}
                  type="button"
                  className="carousel-dot"
                  aria-current={isActive ? 'true' : undefined}
                  aria-label={`Go to ${itemNoun} ${index + 1} of ${totalSlides}`}
                  onClick={() => scrollToSlideIndex(index)}
                />
              );
            })}
          </nav>
          <span className="carousel-counter" aria-hidden="true">
            {activeIndex + 1} / {totalSlides}
          </span>
        </div>
      )}
    </div>
  );
}
