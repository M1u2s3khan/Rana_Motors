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
          </Reveal>
        </div>
      </div>
    </section>
  );
}