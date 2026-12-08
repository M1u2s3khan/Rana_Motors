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
      <Toast {...toast} />
    </>
  );
}