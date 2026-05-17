function MenuCard({ item }) {
  return (
    <div className="menu-card">
      <img src={item.image} alt={item.name} />

      <div className="menu-content">
        <span className="category">{item.category}</span>

        <h3>{item.name}</h3>

        <p>{item.description}</p>

        {item.sizes ? (
          <div className="sizes">
            <div>S - €{item.sizes.S}</div>
            <div>M - €{item.sizes.M}</div>
            <div>L - €{item.sizes.L}</div>
          </div>
        ) : (
          <div className="price">€{item.price}</div>
        )}

        <button>Add to Cart</button>
      </div>
    </div>
  );
}

export default MenuCard;
import { MapPin, Phone, Mail, Clock } from "lucide-react";

function LocationSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-left">
        <p className="orange-text">Visit Us</p>
        <h2>Location & Contact</h2>
        <p>We are here to serve you the best food in town.</p>
      </div>

      <div className="contact-info">
        <div><MapPin /> <span><b>Address</b>Rr. Nëna Terezë, Prishtina</span></div>
        <div><Phone /> <span><b>Phone</b>+383 44 000 000</span></div>
        <div><Mail /> <span><b>Email</b>info@bistrohub.com</span></div>
        <div><Clock /> <span><b>Opening Hours</b>09:00 - 23:00 Every Day</span></div>
      </div>

      <div className="map-box">
        <img
          src="https://api.mapbox.com/styles/v1/mapbox/light-v10/static/21.1662,42.6629,12,0/450x250?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNsb2dvIn0.demo"
          alt="Map"
        />
      </div>

      <div className="call-box">
        <h3>Call us now and make your reservation!</h3>
        <button><Phone size={18} /> +383 44 000 000</button>
      </div>
    </section>
  );
}

export default LocationSection;