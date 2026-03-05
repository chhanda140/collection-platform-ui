const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container hero-content">

        <h1>
          Unified Platform for Late-
          <br />
          Stage DPD Resolution.
        </h1>

        <p>
          Our tool is designed with agencies & collection managers in mind,
          ensuring user-friendly experience tailored to their needs
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">Get Started</button>
          <button className="btn-secondary">Learn More</button>
        </div>

        <div className="hero-cards">

          <div className="hero-card left-card">
            <h4>Operational Health</h4>
            <p>April 2025</p>

            <div className="circle-progress">
              <span>80%</span>
            </div>

            <p className="card-text">
              Address actionable cases promptly to maintain a healthy score.
            </p>
          </div>

          <div className="hero-card right-card">
            <h4>Interactions & Amount Collected</h4>
            <p>Totals for 31 Feb</p>

            <div className="bars">
              <div className="bar" style={{ height: "60%" }}></div>
              <div className="bar" style={{ height: "40%" }}></div>
              <div className="bar active" style={{ height: "75%" }}></div>
              <div className="bar" style={{ height: "55%" }}></div>
              <div className="bar" style={{ height: "35%" }}></div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;