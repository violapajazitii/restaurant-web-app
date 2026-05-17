import { useRef, useState } from "react";
import {
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
  Search,
  Trash2,
  CreditCard,
  Banknote,
} from "lucide-react";

import { menuItems } from "../data/menuItems";

const categories = [
  "All",
  "Burger",
  "Pizza",
  "Pasta",
  "Risotto",
  "Salad",
  "Soup",
  "Dessert",
  "Drinks",
  "Soft Drinks",
  "Alcohol",
];

function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("Cash");

  const sliderRef = useRef(null);

  const filteredItems = menuItems.filter((item) => {
    const matchCategory =
      activeCategory === "All" || item.category === activeCategory;

    const matchSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const total = cart.reduce((sum, item) => {
    const price = Number(item.price.replace(/[^\d.]/g, "")) || 0;
    return sum + price;
  }, 0);

  const slide = (direction) => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction === "left" ? -350 : 350,
      behavior: "smooth",
    });
  };

  return (
    <section className="menu-section" id="menu">
      <p className="menu-label">CHOOSE YOUR FAVORITE</p>

      <h2 className="menu-title">Our Full Menu</h2>

      <div className="search-box">
        <Search size={20} />

        <input
          type="text"
          placeholder="Search food or drinks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="category-buttons">
        {categories.map((cat) => (
          <button
            key={cat}
            className={activeCategory === cat ? "active-btn" : ""}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="cart-summary">
        <div>
          <h3>Cart</h3>
          <p>{cart.length} items selected</p>
        </div>

        <strong>€{total.toFixed(2)}</strong>
      </div>

      {cart.length > 0 && (
        <>
          <div className="cart-list">
            {cart.map((item, index) => (
              <div className="cart-item" key={index}>
                <span>{item.title}</span>

                <div className="cart-item-right">
                  <strong>{item.price}</strong>

                  <button onClick={() => removeFromCart(index)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="payment-box">
            <h3>Payment Method</h3>

            <div className="payment-options">
              <button
                className={paymentMethod === "Cash" ? "selected-payment" : ""}
                onClick={() => setPaymentMethod("Cash")}
              >
                <Banknote size={20} />
                Cash
              </button>

              <button
                className={paymentMethod === "Card" ? "selected-payment" : ""}
                onClick={() => setPaymentMethod("Card")}
              >
                <CreditCard size={20} />
                Card
              </button>
            </div>

            <p className="selected-text">
              Selected payment: <b>{paymentMethod}</b>
            </p>

            <button
              className="checkout-btn"
              onClick={() =>
                alert(
                  `Order confirmed!\n\nPayment: ${paymentMethod}\nTotal: €${total.toFixed(
                    2,
                  )}`,
                )
              }
            >
              Continue Order
            </button>
          </div>
        </>
      )}

      <div className="slider-top">
        <h3>{activeCategory === "All" ? "All Menu Items" : activeCategory}</h3>

        <div className="slider-buttons">
          <button onClick={() => slide("left")}>
            <ChevronLeft size={22} />
          </button>

          <button onClick={() => slide("right")}>
            <ChevronRight size={22} />
          </button>
        </div>
      </div>

      <div className="food-slider" ref={sliderRef}>
        {filteredItems.map((item) => (
          <div className="food-card" key={item.id}>
            <img src={item.image} alt={item.title} />

            <div className="food-info">
              <span>{item.category}</span>

              <h3>{item.title}</h3>

              <p>{item.text}</p>

              <div className="food-bottom">
                <strong>{item.price}</strong>

                <button onClick={() => addToCart(item)}>
                  Add <ShoppingCart size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MenuSection;
