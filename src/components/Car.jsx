import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import CTAButton from "./CTAButton.jsx";
import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { updateParam } from "../helpers/query";
import cities from "../data/cities";



function Car() {

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const city = searchParams.get("city") || "";
  const make = searchParams.get("make") || "";
  const model = searchParams.get("model") || "";
  const year = searchParams.get("year") || "";

  useEffect(() => {
    // Safeguard against someone accessing this page directly without city param
    if (!city) {
      navigate("/estimate/city");
    }
    if (!cities.includes(city)) {
      navigate("/estimate/city");
    }

  }, [city, make, model, year, navigate]);

  const onNext = () => {
    navigate(`/estimate/repair?city=${city}&make=${make}&model=${model}&year=${year}`);
  }

  const makes = [
    "Acura",
    "Audi",
    "BMW",
    "Chevrolet",
    "Ford",
    "Honda",
    "Hyundai",
    "Kia",
    "Lexus",
    "Mazda",
    "Mercedes-Benz",
    "Nissan",
    "Porsche",
    "Subaru",
    "Toyota",
    "Volkswagen",
    "Volvo"
  ];  
  
  const models = {
    Acura: ["ILX", "Integra", "MDX", "RDX", "TLX", "TSX"],
    Audi: ["A3", "A4", "A6", "Q3", "Q5", "Q7"],
    BMW: ["330i", "430i", "530i", "X1", "X3", "X5"],
    Chevrolet: ["Cruze", "Equinox", "Malibu", "Silverado 1500", "Tahoe", "Traverse"],
    Ford: ["Edge", "Escape", "Explorer", "F-150", "Fusion", "Mustang"],
    Honda: ["Accord", "Civic", "CR-V", "Fit", "Odyssey", "Pilot"],
    Hyundai: ["Elantra", "Kona", "Santa Fe", "Sonata", "Tucson", "Venue"],
    Kia: ["Forte", "Rio", "Seltos", "Soul", "Sorento", "Sportage"],
    Lexus: ["ES 350", "GX 460", "IS 300", "NX 300", "RX 350", "UX 250h"],
    Mazda: ["CX-30", "CX-5", "CX-9", "Mazda3", "Mazda6", "MX-5"],
    "Mercedes-Benz": ["C300", "E350", "GLA250", "GLC300", "GLE350", "S500"],
    Nissan: ["Altima", "Murano", "Pathfinder", "Rogue", "Sentra", "Versa"],
    Porsche: ["718 Boxster", "911 Carrera", "Cayenne", "Macan", "Panamera"],
    Subaru: ["Ascent", "Crosstrek", "Forester", "Impreza", "Legacy", "Outback"],
    Toyota: ["Camry", "Corolla", "Highlander", "RAV4", "Sienna", "Tacoma"],
    Volkswagen: ["Atlas", "Golf", "Jetta", "Passat", "Tiguan"],
    Volvo: ["S60", "S90", "V60", "XC40", "XC60", "XC90"]
  };

  let years = 
  ['2026', '2025', '2024', '2023', '2022', '2021', '2020', 
    '2019', '2018', '2017', '2016', '2015', '2014', '2013', '2012', '2011', '2010',
    '2009', '2008', '2007', '2006', '2005', '2004', '2003', '2002', '2001', '2000'
  ];
  // TEMPORARY SOLUTION: Ford Fusion discontinued after 2020 and started in 2006
  if (model === "Fusion"){
    years = years.filter(year => parseInt(year) <= 2020);
    years = years.filter(year => parseInt(year) >= 2006);
  }



  return (
    <section className="onboarding position-relative vh-100">
      <Navbar activeLabel="Car" percent={39}  />

      <div className="container h-75 d-flex flex-column justify-content-center align-items-center text-center mt-n4">

        <div className="mb-3">
          <h1 >
            <b>Tell Us About Your Car</b>
          </h1>
        </div>
      
        <div className="row justify-content-center w-100">
          <div className="col-8 col-md-4 my-3">
            <label className="form-label">Make</label>
            <select 
            className="form-select" 
            value={make}
            onChange={(e) => updateParam(setSearchParams, "make", e.target.value)}
            >
              <option value="" disabled>Select make</option>
              {makes.map((make) => (
                <option key={make} value={make}>{make}</option>
              ))}
            </select>
          </div>
          <div className="col-8 col-md-4 my-3">
            <label className="form-label">Model</label>
            <select 
            disabled={!make} 
            className="form-select" 
            value={model}
            onChange={(e) => updateParam(setSearchParams, "model", e.target.value)}
            >
              <option value="" disabled>Select model</option>
                {(models[make] || []).map(model => (
                  <option key={model} value={model}>{model}</option>
              ))}

            </select>
          </div>
          <div className="col-8 col-md-4 my-3">
            <label className="form-label">Year</label>
            <select 
            className="form-select" 
            value={year}
            onChange={(e) => updateParam(setSearchParams, "year", e.target.value)}
            >
              <option value="" disabled>Select year</option>
              {years.map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4">
          <CTAButton
           text="Continue" 
           disabled={!make || !model || !year}
           onClick={onNext}
           />
        </div>
      </div>

      <Footer colour="footer-2" />
    </section>
  );
}

export default Car;
