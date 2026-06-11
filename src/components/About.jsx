import restaurantImg from '../restaurantImg.js';

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Bella Vista</h2>
        <div className="about-content">
          <div className="about-text">
            <h3>Our story</h3>
            <p>Founded in 1985 by the Rossi Family, bella vista has been serving authentic italian cuisine for over three  decades. Our passion for traditional recipes and fresh ingredients has been made us a beloved destination for food lovers.</p>
            <p>Every dish is prepared with love and attention to detail, Using recipes passed down through generations of italian chefs.</p>
          </div>

          <div className="about-image">
            <img src={restaurantImg} alt="Restaurant Interior" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
