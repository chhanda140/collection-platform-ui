const Agencies = () => {
  return (
    <section className="agencies-section">

      <div className="container">

        <div className="agencies-header">
          <span className="section-label">For Agencies</span>

          <h2>
            We fuel demand and empower agencies to execute with unmatched
            efficiency and reliability.
          </h2>
        </div>

        <div className="agencies-tabs">
          <div className="tab active">Accelerate Business Growth</div>
          <div className="tab">Technology & Data driven operations</div>
        </div>

        <div className="agencies-content">

          <div className="agencies-left">

            <div className="agency-card">

              <h3>
                Unlock more business without increasing operational overhead
              </h3>

              <div className="gauge-wrapper">

                <div className="gauge">
                  <div className="gauge-value">70%</div>
                </div>

              </div>

            </div>

          </div>

          <div className="agencies-right">

            <div className="agency-point">
              Get more volume in your serviceable pincodes
            </div>

            <div className="agency-point">
              Manage all allocations on a single tool allowing you to maximize
              resource utilization.
            </div>

            <div className="agency-point">
              Discover pincodes with high potential to expand your serviceability
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Agencies;