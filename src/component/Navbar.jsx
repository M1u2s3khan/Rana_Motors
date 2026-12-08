import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <a href="#home" className="brand">
          <div className="brand-badge">RM</div>
          <div className="brand-text">
            <b>Rana Motors</b>
            <span>Sector 31 · Noida</span>
          </div>
        </a>

        <nav>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#process">Process</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        <a href="#booking" className="nav-cta"><span>Book Service</span></a>

        <button
          className={`nav-toggle ${open ? 'open' : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span /><span />
        </button>
      </header>

      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        <a href="#about" onClick={close}>About</a>
        <a href="#services" onClick={close}>Services</a>
        <a href="#process" onClick={close}>Process</a>
        <a href="#gallery" onClick={close}>Gallery</a>
        <a href="#contact" onClick={close}>Contact</a>
        <a href="#booking" onClick={close} style={{ color: 'var(--orange)' }}>Book Service</a>
      </div>
    </>
  );
}