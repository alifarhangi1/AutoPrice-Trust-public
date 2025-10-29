import Navbar from "./Navbar";
import Footer from "./Footer";
import CTAButton from "./CTAButton";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import cities from "../data/cities";

function City(){

    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    const city = searchParams.get("city") || "";

    const onNext = () => {
        navigate(`/estimate/car?city=${city}`)
    }

    // const handlePopUp = () => {
    //     // console.log("Entered pop up function");
    //     alert("Skipping location may affect pricing accuracy");
    // }


    return(
        <section className='onboarding position-relative vh-100'>

            <Navbar activeLabel="Area" percent={19}></Navbar>

            <div className="container h-75 d-flex flex-column justify-content-center align-items-center text-center">
                <h1 className="mb-3">
                    <b>
                        Enter Your Location
                    </b> 
                </h1>
                <p className="mb-4">
                    Repair prices vary by city—get an accurate estimate for your area
                </p>

                <div className="row mt-3 justify-content-center w-100">
                    <div className="col-sm-8 col-md-6 col-lg-4">
                        <div className="pb-4 mb-3">
                        <div>
                            <select
                                className='form-control'
                                value={city}
                                onChange={(e) => {
                                    if(cities.includes(e.target.value)){
                                        setSearchParams({city: e.target.value})
                                    }else{
                                        setSearchParams({city: "Toronto"}); // Default to Toronto if invalid
                                    }
                                }} // Update URL parameter
                            >
                                <option value="" disabled>Select your city</option>
                                {cities.map((city) => (
                                        <option key={city} value={city}>{city}</option>
                                ))}

                                
                            </select>

                            <CTAButton
                                text="&#x2192;"
                                className="mt-3"
                                disabled={!city}
                                onClick={onNext}
                            />

                            </div>                        
                            </div>
                
                        {/* <div 
                            className=" skip-step" 
                            onClick={() => {
                                handlePopUp();
                                onNext();
                            }}
                        >
                                Skip this step
                        </div>       */}
                      
                    </div>
                </div>
            </div>

        <Footer
            colour='footer-2'
        />
        </section>
    )
}

export default City;