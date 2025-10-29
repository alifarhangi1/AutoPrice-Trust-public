
import logo from "../assets/logo1.png";
import CTAButton from "./CTAButton";



function Hero(){

    return(
        <section className="hero-section">
            <div className="row container align-items-center">
                <div className="col-12 col-md-4 order-2 order-md-1 mb-3">
                    <h3 className="hero-text">
                        <b>Helping <span className="Canadians">Canadians</span> Walk Into the Mechanic with Confidence.</b>
                    </h3>
                </div>
                <div className="col-12 col-md-4 order-1 order-md-2">
                    <img className="logo-hero  " src={logo} alt="AutoPrice Trust Logo" />
                </div>
                <div className="hero-cta order-3 order-md-3 col-12 ">
                    <CTAButton text="Get A Free Car Repair Estimate" to="/estimate/city" className="py-3"/> 
                </div>
            </div >

            
         
        </section>
    )
}
export default Hero;