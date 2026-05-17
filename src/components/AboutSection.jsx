function AboutSection() {
  return (
    <section className="about" id="about">
      <img
        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop"
        alt=""
      />

      <div className="about-text">
        <p>ABOUT US</p>

        <h2>
          We serve quality <span>food with a modern experience.</span>
        </h2>

        <h4>BistroHub offers fresh ingredients and delicious recipes.</h4>

        <div className="stats">
          <div>
            <h3>10+</h3>
            <span>Years Experience</span>
          </div>

          <div>
            <h3>25k+</h3>
            <span>Happy Customers</span>
          </div>

          <div>
            <h3>50+</h3>
            <span>Menu Items</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
