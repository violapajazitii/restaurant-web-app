import { ShoppingCart, ChefHat } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="logo">
        <ChefHat />

        <span>
          Bistro<b>Hub</b>
        </span>
      </a>

      <nav className="nav-links">
        <a href="#home">Home</a>
        <a href="#menu">Menu</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href="#menu" className="order-btn">
        Order Now <ShoppingCart size={18} />
      </a>
    </header>
  );
}

export default Navbar;
