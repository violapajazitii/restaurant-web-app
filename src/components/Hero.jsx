import heroImage from "../assets/menu/restaurant hero image.jpg";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-text">
        <span>Fresh • Fast • Delicious</span>

        <h1>Enjoy delicious food from our modern restaurant.</h1>

        <p>
          Discover pizzas, burgers, pasta, soups, drinks and desserts with a
          clean and easy-to-use menu experience.
        </p>

        <div className="hero-buttons">
          <a href="#menu" className="hero-btn-primary">
            View Menu →
          </a>

          <a href="#contact" className="hero-btn-light">
            📍 Find Location
          </a>
        </div>
      </div>

      <img src={heroImage} alt="Restaurant food" />
    </section>
  );
}

export default Hero;
