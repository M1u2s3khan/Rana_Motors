export default function Footer() {
  return (
    <footer className="footer">
      <div className="foot-grid">
        <div className="foot-brand">
          <a href="#home" className="brand">
            <div className="brand-badge">RM</div>
            <div className="brand-text">
              <b>Rana Motors</b>
              <span>Sector 31 · Noida</span>
            </div>
          </a>
          <p>
            Noida's trusted multi-brand car workshop since 2010. Certified
            mechanics, genuine parts, honest pricing.
          </p>
          <div className="socials">
            <a href="#instagram" aria-label="Instagram">
              <svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.8.25 2.2.42.6.22 1 .48 1.4.9.4.4.68.8.9 1.4.17.4.36 1 .42 2.2.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.25 1.8-.42 2.2-.22.6-.5 1-.9 1.4-.4.4-.8.68-1.4.9-.4.17-1 .36-2.2.42-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-1.8-.25-2.2-.42-.6-.22-1-.5-1.4-.9-.4-.4-.68-.8-.9-1.4-.17-.4-.36-1-.42-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.25-1.8.42-2.2.22-.6.5-1 .9-1.4.4-.4.8-.68 1.4-.9.4-.17 1-.36 2.2-.42C8.4 2.2 8.8 2.2 12 2.2Zm0 3.6a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4Zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-10.4a1.45 1.45 0 1 1-2.9 0 1.45 1.45 0 0 1 2.9 0Z" /></svg>
            </a>
            <a href="#facebook" aria-label="Facebook">
              <svg viewBox="0 0 24 24"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1Z" /></svg>
            </a>
            <a href="#whatsapp" aria-label="WhatsApp">
              <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.5-5.9c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.6-.7c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.8 2.2.9 2.6.7 3.1.6.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.1-.4-.2Z" /></svg>
            </a>
          </div>
        </div>

        <div className="foot-col">
          <h5>Services</h5>
          <ul>
            <li><a href="#services">Periodic Service</a></li>
            <li><a href="#services">Engine Repair</a></li>
            <li><a href="#services">AC &amp; Electrical</a></li>
            <li><a href="#services">Denting &amp; Painting</a></li>
          </ul>
        </div>

        <div className="foot-col">
          <h5>Company</h5>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#process">How It Works</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#booking">Book Service</a></li>
          </ul>
        </div>

        <div className="foot-col">
          <h5>Reach Us</h5>
          <ul>
            <li><a href="tel:+919876543210">+91 98765 43210</a></li>
            <li><a href="mailto:hello@ranamotors.in">hello@ranamotors.in</a></li>
            <li><a href="#location">Sector 31, Noida,<br />Uttar Pradesh 201301</a></li>
            <li><a href="#hours">Mon – Sat · 9 AM – 8 PM</a></li>
          </ul>
        </div>
      </div>

      <div className="foot-bottom">
        <span>© 2025 Rana Motors. All rights reserved.</span>
        <span>Built with care in Noida 🔧</span>
      </div>
    </footer>
  );
}