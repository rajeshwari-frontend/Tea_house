import "./index.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Tea House</h2>

      <ul className="nav-links">
       <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/menu">Menu</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      <Link to="/menu">
  <button className="order-btn">Order Now</button>
</Link>
    </nav>
  );
}

export default Navbar;