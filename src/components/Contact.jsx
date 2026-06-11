function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Contact Us</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Get in Touch</h3>

            <div className="contact-item">
              <strong>Address:</strong>
              <p>123 Italian street city center, NY 10001</p>
            </div>

            <div className="contact-item">
              <strong>Email:</strong>
              <p>abc@gammil.com</p>
            </div>

            <div className="contact-item">
              <strong>Phone:</strong>
              <p>(555) 123-4567</p>
            </div>
          </div>

          <div className="contact-form">
            <h3>Make a Reservation</h3>
            <form>
              <div className="form-group">
                <label htmlFor="name">Full Name:</label>
                <input type="text" id="name" name="name" required />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" required />
              </div>

              <div className="form-group">
                <label htmlFor="Phone">Phone:</label>
                <input type="tel" id="phone" name="phone" />
              </div>

              <div className="form-group">
                <label htmlFor="date">Reservation Date:</label>
                <input type="date" id="date" name="date" required />
              </div>

              <div className="form-group">
                <label htmlFor="time">Time:</label>
                <select id="time" name="time" required>
                  <option value="">Select time</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="13:00 PM">13:00 PM</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="guests">Number of Guests:</label>
                <select id="guests" name="guests" required>
                  <option value="">Select guests</option>
                  <option value="1">1 guests</option>
                  <option value="2">2 guests</option>
                  <option value="3">3 guests</option>
                  <option value="4">4 guests</option>
                  <option value="5">5+ guests</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Special Requests:</label>
                <textarea id="message" name="message" rows="4" placeholder="Any Special Requirement" required></textarea>
              </div>

              <button type="submit" className="btn btn-primary">Submit Reservation</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
