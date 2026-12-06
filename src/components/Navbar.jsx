import React, { useCallback, useEffect, useRef, useState } from 'react';
import './Navbar.css';

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ isDarkMode, toggleTheme }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const drawerRef = useRef(null);
  const scrollerRef = useRef(null);
  const sheetRef = useRef(null);

  const openDrawer = useCallback(async () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;

    if (!drawer.open) {
      drawer.showModal();
    }

    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      );
    }

    scroller.scrollTo({ left: 0, behavior: 'auto' });
  }, []);

  const closeDrawer = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return undefined;

    const visibleThreshold = Math.max(0.001, 1 / Math.max(1, window.innerWidth));
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold) {
          if (drawer.open) drawer.close();
          setIsDrawerOpen(false);
        } else if (entry.intersectionRatio === 1) {
          setIsDrawerOpen(true);
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] }
    );

    observer.observe(sheet);

    const handleScrollFallback = () => {
      if (!sheet.offsetWidth) return;
      const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / sheet.offsetWidth));
      drawer.style.setProperty('--drawer-backdrop', String(ratio));
    };

    const usesCssTimeline = CSS.supports('animation-timeline: scroll()');
    if (!usesCssTimeline) {
      scroller.addEventListener('scroll', handleScrollFallback, { passive: true });
    }

    const mediaQuery = window.matchMedia('(min-width: 769px)');
    const handleViewportExpand = (event) => {
      if (event.matches && drawer.open) {
        drawer.close();
        setIsDrawerOpen(false);
      }
    };
    mediaQuery.addEventListener('change', handleViewportExpand);

    return () => {
      observer.disconnect();
      if (!usesCssTimeline) {
        scroller.removeEventListener('scroll', handleScrollFallback);
      }
      mediaQuery.removeEventListener('change', handleViewportExpand);
    };
  }, []);

  const handleDrawerClick = (event) => {
    if (sheetRef.current && !sheetRef.current.contains(event.target)) {
      closeDrawer();
    }
  };

  const handleDrawerCancel = (event) => {
    if (event.cancelable) {
      event.preventDefault();
      closeDrawer();
    }
  };

  const handleMobileLinkClick = (event, href) => {
    event.preventDefault();
    const drawer = drawerRef.current;
    if (drawer?.open) {
      drawer.close();
    }
    setIsDrawerOpen(false);

    const targetId = href.replace('#', '');
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      targetEl.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <header>
      <nav className="navbar" aria-label="Primary">
        <div className="navbar-container">
          <a href="#about" className="nav-brand">
            Armaandeep&apos;s Portfolio.
          </a>

          <div className="nav-links">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="theme-toggle-nav"
              onClick={toggleTheme}
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          </div>

          <div className="nav-mobile-actions">
            <button
              type="button"
              className="theme-toggle-nav"
              onClick={toggleTheme}
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
            <button
              type="button"
              className="nav-menu-toggle"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={isDrawerOpen}
              aria-controls="mobile-nav-drawer"
            >
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        className="nav-drawer"
        aria-label="Navigation drawer"
        onClick={handleDrawerClick}
        onCancel={handleDrawerCancel}
        onClose={() => setIsDrawerOpen(false)}
      >
        <div ref={scrollerRef} className="nav-drawer-scroller">
          <nav ref={sheetRef} className="nav-drawer-sheet" aria-label="Mobile">
            <div className="nav-drawer-header">
              <span className="nav-drawer-title">Menu</span>
              <button
                type="button"
                className="nav-drawer-close"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                autoFocus
              >
                ✕
              </button>
            </div>

            <ul className="nav-drawer-list" role="list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="nav-drawer-link"
                    onClick={(e) => handleMobileLinkClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="nav-drawer-footer">
              <button
                type="button"
                className="nav-drawer-theme-btn"
                onClick={toggleTheme}
              >
                {isDarkMode ? '☀️ Switch to Light Mode' : '🌙 Switch to Dark Mode'}
              </button>
            </div>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
