import CTAButton from "./CTAButton";
import CTAButton2 from "./CTAButton2";
import Navbar from "./Navbar";
import Footer from "./Footer";
import LoadingSpinner from "./LoadingSpinner";
import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { sendUserData } from '../api/sendUserData';




function Summary({estimate}) {

    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState(true);
    const [refreshedEstimate, setRefreshedEstimate] = useState(estimate);
    const data = refreshedEstimate || estimate;

    const city = searchParams.get("city") || "";
    const make = searchParams.get("make") || "";
    const model = searchParams.get("model") || "";
    const year = searchParams.get("year") || "";
    const repair = searchParams.get("repair") || "";
    const service = searchParams.get("service") || "";
    const trim = searchParams.get("trim") || "";

  // Safeguard against someone accessing this page directly without city, make, model and year params
  useEffect(() => {
    if (!city || !make || !model || !year || !repair || !service ) {
        navigate("/estimate/city");
      }
    }, [city, make, model, year, repair, service, navigate]); 

  // Loading spinner control
  useEffect( () => {
        if (estimate !== null && estimate !== undefined ) {
            setIsLoading(false);
        }
    }, [estimate]);

  // If page is refreshed, re send the user data to the backend
  useEffect( () => {
    if (estimate === null || estimate === undefined ) {
        const payload = {
            city,
            vehicle_make: make,
            vehicle_model: model,
            vehicle_year: parseInt(year),
            service: service,
            car_part: repair,
            car_trim: trim
          };
      
          try {
            // IIFE to use async/await in useEffect
            (async () => {
                const result = await sendUserData(payload);
                if (!result || !('final_price' in result)) {
                    throw new Error("Invalid input or bad response");
                  }
                  setRefreshedEstimate(result);
                  setIsLoading(false); // Stop loading spinner
            })();
          } catch (err) {
            console.error("❌ Submission failed:", err);
             // user-friendly fallback, in case they play with the URL params on confirmation page
            alert("We couldn't generate an estimate. Please make sure your details are valid, then try again.");
            navigate("/estimate/city")
          }
    }
  }, [])



  



    return (
    <section className="onboarding position-relative vh-100">
    <Navbar activeLabel="Estimate" percent={100}/>

    <div className="container h-75 d-flex flex-row justify-content-center align-items-center text-center">

    
        <div className="row d-flex align-items-center justify-content-center text-center">
            <div className="col-12 mb-4 mt-5">
                <h2 className="fw-bold mb-1">
                    {service} Estimate
                </h2>
                <p className="mb-0">
                    {year} {make} {model} · {city}
                </p>
            </div>

            <div className="container">
                {isLoading && !data ? (
                    <div className="text-center my-5">
                    <h2><b><LoadingSpinner /></b></h2>
                    </div>
                ) : (
                    <div className="row justify-content-center">
                    {/* Estimate Total */}
                    <div className="col-12 mb-2 d-flex justify-content-center">
                      <div className="p-4 py-4 bg-white rounded-4 estimate border border-primary text-center shadow-sm w-75 position-relative">
                        <h2 className="fw-bold mb-0">{data.final_price}</h2>

                        {/* More Info Icon */}
                        <div className="tooltip-container">
                          <i className="bi bi-info-circle"></i>
                          <span className="tooltip-text">{data.more_info}</span>
                        </div>
                      </div>
                    </div>

           


                   
                  
                    {/* Breakdown */}
                    <h6 className="fw-bold text-center">Breakdown</h6>

                    <div className="col-12 mb-4 d-flex justify-content-center">
                      <div className="p-3 bg-white rounded-4 border border-secondary text-start shadow-sm small breakdown ">
                        <p className="mb-1"><strong>Labour Time:</strong> ~ {data.labour_hours}</p>
                        <p className="mb-1"><strong>Labour Cost:</strong> {data.labour_range}</p>
                        <p className="mb-0"><strong>Parts Cost:</strong> {data.parts_range}</p>
                      </div>
                    </div>
                  </div>
                  
                )}


                        <CTAButton 
                        text="Find a Shop Near You"  
                        to="/shops"
                        className="mb-3"
                      />
                      <br />
                      <CTAButton2
                      text="Start Over"
                      to="/"
                      />


            </div>

        
        

            <p className="mt-4 text-center small">
              <strong>Note:</strong> Quotes shown are in CAD, are estimates only, <br /> and reflect aftermarket parts before tax.
            </p>



        </div>
       
        
    </div>


<Footer colour="footer-2" />

</section>
  );
}

export default Summary;