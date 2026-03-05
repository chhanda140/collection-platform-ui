const Lenders = () => {
  return (
    <section className="lenders-section">

      <div className="container">

        <span className="section-label">For Lenders</span>

        <h2 className="section-title">
          We’re changing the game with one
          complete agency management tool
        </h2>

        <hr className="section-divider" />

        <div className="features-grid">

          <div className="feature">
            <h3>Intuitive & Agent Focused</h3>
            <p>
              Our tool is designed with agencies & collection managers in mind,
              ensuring user-friendly experience tailored to their needs
            </p>
          </div>

          <div className="feature">
            <h3>Highly Customizable</h3>
            <p>
              Our tool is designed with agencies & collection managers in mind,
              ensuring user-friendly experience tailored to their needs
            </p>
          </div>

          <div className="feature">
            <h3>Driven by Data</h3>
            <p>
              Our data-driven approach equips collection managers with insights
              to make informed & actionable decisions
            </p>
          </div>

          <div className="feature">
            <h3>Discover Agency Partners</h3>
            <p>
              Discover top-performing, tech-driven agencies designed to deliver
              results with minimal overhead.
            </p>
          </div>

        </div>

        <div className="preview-card">
          <div className="preview-inner">
            <div className="preview-avatar"></div>
            <div className="preview-lines">
              <div className="line long"></div>
              <div className="line short"></div>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Lenders;