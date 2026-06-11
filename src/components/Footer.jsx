function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">

          <div className="footer-section">
            <h3>Bella Vista</h3>
            <p>Authentic Italian Cuisine in the heart of the city Experience the taste of italy with every bite.</p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Opening Hours</h4>
            <p>Monday-Thursday: 11:00 AM - 10:00 PM</p>
            <p>Friday-Saturday: 11:00 AM - 11:00 PM</p>
            <p>Sunday:12:00 PM 9PM</p>
          </div>

          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="#" className="icon">Facebook</a>
              <a href="#" className="icon">Instagram</a>
              <a href="#" className="icon">Twitter</a>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Bella vista Restaurant. All rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
