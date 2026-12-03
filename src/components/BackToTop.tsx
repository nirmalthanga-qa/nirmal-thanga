import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/** Fixed bug-icon button shown in the contact section on mobile and after scrolling on desktop. */
export function BackToTop() {
  const still = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mobileViewport = window.matchMedia('(max-width: 820px)');
    const updateVisibility = () => {
      if (mobileViewport.matches) {
        const contact = document.getElementById('contact');
        const bounds = contact?.getBoundingClientRect();
        setVisible(
          bounds !== undefined &&
            bounds.bottom > 0 &&
            bounds.top < window.innerHeight,
        );
        return;
      }

      setVisible(window.scrollY > window.innerHeight);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility);
    mobileViewport.addEventListener('change', updateVisibility);
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
      mobileViewport.removeEventListener('change', updateVisibility);
    };
  }, []);

  return (
    <button
      className={`to-top${visible ? ' show' : ''}`}
      type="button"
      aria-label="Back to top"
      title="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={visible ? undefined : true}
      onClick={() => window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' })}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m8 2 1.88 1.88" />
        <path d="M14.12 3.88 16 2" />
        <path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" />
        <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6" />
        <path d="M12 20v-9" />
        <path d="M6.53 9C4.6 8.8 3 7.1 3 5" />
        <path d="M6 13H2" />
        <path d="M3 21c0-2.1 1.7-3.9 3.8-4" />
        <path d="M20.97 5c0 2.1-1.6 3.8-3.5 4" />
        <path d="M22 13h-4" />
        <path d="M17.2 17c2.1.1 3.8 1.9 3.8 4" />
      </svg>
    </button>
  );
}
