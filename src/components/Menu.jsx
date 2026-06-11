function Menu() {
  return (
    <section id="menu" className="menu">
      <div className="container">
        <h2 className="section-title">Our Menu</h2>
        <p className="section-subtitle">Discover our Carefully Crafted Dishes </p>

        <div className="menu-categories">
          <div className="menu-category">
            <h3>Appetizers</h3>
            <div className="menu-items">
              <div className="menu-item">
                <div className="menu-item-info">
                  <h4>Brusche Italiano</h4>
                  <p>Fresh tomatoes, basil, and mozarella on toasted bread.</p>
                </div>
                <span className="price">$12</span>
              </div>

              <div className="menu-item">
                <div className="menu-item-info">
                  <h4>Antiplasto Platter</h4>
                  <p>Selction of cured meals, cheeses and marinated vegetables.</p>
                </div>
                <span className="price">$18</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Menu;
