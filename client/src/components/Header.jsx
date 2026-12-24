import { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import SocialIcons from './SocialIcons';
import ThemeToggle from './ThemeToggle';
import ResumeButton from './ResumeButton';
import profile from '../data/profile';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const menuRef = useRef(null);
  const closeRef = useRef(null);
  const close = () => setOpen(false);

  // While the menu is open: lock page scroll, close on Escape (focus goes back to the button) and
  // close again if the window grows wide enough to show the full navigation.
  useEffect(() => {
    if (!open) return undefined;
    document.documentElement.classList.add('nav-open');
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab' || !menuRef.current) return;
      // Keep Tab inside the open menu.
      const items = menuRef.current.querySelectorAll('a[href], button:not([disabled])');
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const focusId = requestAnimationFrame(() => closeRef.current?.focus());
    const wide = window.matchMedia('(min-width: 981px)');
    const onWide = (e) => {
      if (e.matches) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      cancelAnimationFrame(focusId);
      document.documentElement.classList.remove('nav-open');
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="wrap site-header-bar">
          <NavLink to="/" target="_self" className="logo" aria-label="Shabi Mughal, home">
            <span className="logo-mark" aria-hidden="true" />
            <span className="logo-text" aria-hidden="true">Shabi Mughal</span>
          </NavLink>

          <nav className="nav-links">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === "/"} target="_self">
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-header-actions">
            <ResumeButton className="resume-link--header" />
            <SocialIcons />
            <ThemeToggle />

            <button
              ref={toggleRef}
              className="nav-toggle"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((o) => !o)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={`mobile-nav ${open ? 'is-open' : ''}`}
        onClick={(e) => {
          // A tap on the dimmed area (anything that is not the panel) closes the menu.
          if (!e.target.closest('.mobile-nav-panel')) close();
        }}
      >
        <div className="mobile-nav-panel">
          <button ref={closeRef} type="button" className="mobile-nav-close" onClick={close} aria-label="Close menu">
            <span className="mobile-nav-handle" aria-hidden="true" />
            <span className="mobile-nav-close-label">Close</span>
          </button>
          <nav aria-label="Mobile">
            <ul>
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.to === '/'} target="_self" onClick={close}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mobile-nav-resume">
            <ResumeButton onClick={close} />
          </div>
        </div>
        <div className="mobile-nav-ghost" aria-hidden="true">
          <div className="mobile-nav-ghost-track">
            {Array(12).fill(profile.name).map((text, i) => (
              <span key={i}>
                {text} <span className="mobile-nav-ghost-dot">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
