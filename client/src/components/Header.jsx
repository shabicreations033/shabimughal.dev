import { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import SocialIcons from './SocialIcons';
import ThemeToggle from './ThemeToggle';
import ResumeButton from './ResumeButton';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  // While the menu is open: lock page scroll, close on Escape (focus goes back to the button) and
  // close again if the window grows wide enough to show the full navigation.
  useEffect(() => {
    if (!open) return undefined;
    document.documentElement.classList.add('nav-open');
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const wide = window.matchMedia('(min-width: 981px)');
    const onWide = (e) => {
      if (e.matches) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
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

      <nav id="mobile-nav" aria-label="Mobile" className={`mobile-nav ${open ? 'is-open' : ''}`}>
        <ul>
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.to === "/"} target="_self" onClick={() => setOpen(false)}>
                {l.label}
              </NavLink>
            </li>
          ))}
          <li className="mobile-nav-resume">
            <ResumeButton onClick={() => setOpen(false)} />
          </li>
        </ul>
      </nav>
    </>
  );
}
