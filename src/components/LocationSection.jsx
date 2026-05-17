import { MapPin, Phone, Mail, Clock } from "lucide-react";

function LocationSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-left">
        <p className="orange-text">Visit Us</p>

        <h2>Location & Contact</h2>

        <p>We are here to serve you the best food in town.</p>

        <div className="contact-boxes">
          <div className="contact-box">
            <h4>
              <MapPin size={18} /> Address
            </h4>

            <p>Rr. Nëna Terezë, Prishtina</p>
          </div>

          <div className="contact-box">
            <h4>
              <Phone size={18} /> Phone
            </h4>

            <p>+383 44 000 000</p>
          </div>

          <div className="contact-box">
            <h4>
              <Mail size={18} /> Email
            </h4>

            <p>info@bistrohub.com</p>
          </div>

          <div className="contact-box">
            <h4>
              <Clock size={18} /> Opening Hours
            </h4>

            <p>09:00 - 23:00</p>
          </div>
        </div>
      </div>

      <div className="map-box">
        <iframe
          src="https://www.google.com/maps?q=Rruga+Nena+Tereze+Prishtine&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0, borderRadius: "25px" }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Map"
        ></iframe>
      </div>
    </section>
  );
}

export default LocationSection;
