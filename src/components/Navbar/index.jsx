import "./index.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Tea House</h2>

      <ul className="nav-links">
        <li> <a href="#home">Home</a></li>
        <li>  <a href="#about">About</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href ="#contact">Contact</a></li>
      </ul>

      <a href="#menu">
  <button className="order-btn">Order Now</button>
</a>
    </nav>
  );
}

export default Navbar;