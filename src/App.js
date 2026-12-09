import { useCallback, useEffect, useState } from 'react';
import Cursor from './component/Cursor';
import Navbar from './component/Navbar';
import Hero from './component/Hero';
import Marquee from './component/Marquee';
import About from './component/About';
import Services from './component/Services';
import Process from './component/Process';
import Gallery from './component/Gallery';
import Testimonials from './component/Testimonials';
import Booking from './component/Booking';
import Footer from './component/Footer';
import Preloader from './component/Preloader';
import Toast from './component/Toast';


export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [toast, setToast] = useState({ msg: '', error: false, show: false });

  const showToast = useCallback((msg, error = false) => {
    setToast({ msg, error, show: true });
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(
      () => setToast((t) => ({ ...t, show: false })),
      error ? 3200 : 4200
    );
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setPreloaderDone(true);
      document.body.classList.add('loaded');
    }, 1700);
    return () => {
      clearTimeout(t);
      document.body.classList.remove('loaded');
      clearTimeout(window.__toastTimer);
    };
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll('.parallax');
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const vh = window.innerHeight;
        els.forEach((el) => {
          const speed = parseFloat(el.dataset.parallax) || 0.12;
          const r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          const offset = r.top + r.height / 2 - vh / 2;
          el.style.transform = `translate3d(0, ${(-offset * speed).toFixed(2)}px, 0) scale(1.16)`;
        });
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <Preloader done={preloaderDone} />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Process />
        <Gallery />
        <Testimonials />
        <Booking onShowToast={showToast} />
      </main>
      <Footer />
      <div className="floating-actions" aria-label="Quick contact">
        <a
          href="tel:+919876543210"
          className="floating-action floating-call"
          aria-label="Call Rana Motors"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.62 10.79a15.5 15.5 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
          </svg>
          <span>Call</span>
        </a>
        <a
          href="https://wa.me/919876543210?text=Hello%20Rana%20Motors,%20I%20need%20help%20with%20my%20car."
          className="floating-action floating-whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Rana Motors on WhatsApp"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.5-5.9c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.6-.7c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.8 2.2.9 2.6.7 3.1.6.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.1-.4-.2Z" />
          </svg>
          <span>WhatsApp</span>
        </a>
      </div>
      <Toast {...toast} />
    </>
  );
}