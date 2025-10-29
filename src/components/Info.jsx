import CTAButton from "./CTAButton";

function Info() {

  return (
    <div className="info-container py-4" aria-labelledby="match-heading">
      <div className="container">
        <div className="row justify-content-center">

          <div className="col-12 col-md-10 col-lg-8">
            <div className="card info-section category-card border-0 rounded-3 shadow-lg">
              <div className="card-body text-center p-4 p-md-5">
                <div className="row justify-content-center g-2 g-md-3">
                  
                  <div className="col-12 col-md-8 col-lg-6 m-2">
                    <h3 id="match-heading" className="info-text fw-bold mb-2">
                      <b>Trusted local mechanics</b>
                    </h3>
                  </div>

                  <div className="col-12 col-md-8 col-lg-6">
                    <h5 className="info-text lead mb-3">
                      We'll connect you to a shop that honours your estimate
                    </h5>
                  </div>

                  <div className="col-12 col-md-8 col-lg-6 m-3">
                    <div className="d-grid d-sm-inline-block">
                      <CTAButton text="Match me with a shop" to="/shops" />
                    </div>
                    <small className="text-muted d-block mt-2">
                      Free • Trusted shops • Quick match
                    </small>
                  </div>

                </div>
              </div>
            </div>
          </div>

        </div>
      </div> 
    </div>
  );
}

export default Info;
