import { useState } from 'react';
import Reveal from './Reveal';

const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
  .toISOString()
  .split('T')[0];

export default function Booking({ onShowToast }) {
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const car = String(data.get('car') || '').trim();
    const service = String(data.get('service') || '');
    const dateVal = String(data.get('date') || '');

    let err = '';
    if (!name) err = 'Please enter your name';
    else if (phone.replace(/\D/g, '').length < 10) err = 'Please enter a valid phone number';
    else if (!car) err = 'Please tell us your car model';
    else if (!service) err = 'Please select a service';
    else if (!dateVal) err = 'Please choose a preferred date';
    else if (dateVal < today) err = 'Please choose a future date';

    if (err) { onShowToast(err, true); return; }

    onShowToast("Booked! We'll call you within 30 minutes.", false);
    form.reset();
    setDate('');
  };

  return (
    <section className="section booking" id="booking">
      <div className="container">
        <div className="book-grid">
          <Reveal className="book-visual">
            <img
              className="parallax"
              data-parallax="0.1"
              src="https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=1000&q=80"
              alt="Rana Motors service bay"
            />
            <div className="book-quote">
              <p>Free pickup.<br />Free diagnosis.<br /><span>Zero hidden charges.</span></p>
              <small>— The Rana Motors Promise</small>
            </div>
          </Reveal>

          <Reveal className="book-form" delay={0.1} id="contact">
            <h3>Book a Service</h3>
            <p>Fill the form and we'll call you back within 30 minutes to confirm.</p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="fname">Full Name</label>
                  <input id="fname" name="name" type="text" placeholder="Your name" required />
                </div>
                <div className="field">
                  <label htmlFor="fphone">Phone</label>
                  <input id="fphone" name="phone" type="tel" placeholder="+91 98765 43210" required />
                </div>
                <div className="field full">
                  <label htmlFor="fcar">Car Model</label>
                  <input id="fcar" name="car" type="text" placeholder="e.g. Maruti Swift 2020" required />
                </div>
                <div className="field">
                  <label htmlFor="fservice">Service Required</label>
                  <select id="fservice" name="service" defaultValue="">
                    <option value="" disabled>Select service</option>
                    <option>Periodic Service</option>
                    <option>Engine Repair</option>
                    <option>Brake Service</option>
                    <option>AC Service &amp; Repair</option>
                    <option>Wheel Alignment</option>
                    <option>Denting &amp; Painting</option>
                    <option>Battery / Electrical</option>
                    <option>Car Wash &amp; Detailing</option>
                    <option>Suspension &amp; Clutch</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="fdate">Preferred Date</label>
                  <input
                    id="fdate"
                    name="date"
                    type="date"
                    min={today}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>
                <div className="field full">
                  <label htmlFor="fmsg">Issue / Notes (Optional)</label>
                  <textarea id="fmsg" name="message" placeholder="Tell us what's wrong or any special request…" />
                </div>
              </div>

              <button type="submit" className="btn btn-fill">
                <span>Confirm Booking</span>
              </button>
            </form>

            <div className="booking-actions" aria-label="Contact Rana Motors">
              <a
                href="tel:+919876543210"
                className="btn btn-call"
                aria-label="Call Rana Motors"
              >
                <span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6.62 10.79a15.5 15.5 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
                  </svg>
                  Call Now
                </span>
              </a>
              <a
                href="https://wa.me/919876543210?text=Hello%20Rana%20Motors,%20I%20want%20to%20book%20a%20car%20service."
                className="btn btn-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact Rana Motors on WhatsApp"
              >
                <span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.5-5.9c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.6-.7c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.8 2.2.9 2.6.7 3.1.6.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.1-.4-.2Z" />
                  </svg>
                  WhatsApp
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}