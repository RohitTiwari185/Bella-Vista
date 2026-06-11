function Header() {
  return (
    <header className="header">
      <div className="container">
        <nav className="navbar">
          <div className="logo">
            <h1>Bella Vista</h1>
            <span>Authentic Italian Restaurant.</span>
          </div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#menu">menu</a></li>
            <li><a href="#about">about us</a></li>
            <li><a href="#contact">contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
