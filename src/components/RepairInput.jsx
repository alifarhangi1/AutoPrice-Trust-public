import Navbar from "./Navbar";
import Footer from "./Footer";
import CTAButton from "./CTAButton";
import PrecisionModal from "./PrecisionModal";
import trimData from "../data/trimData";
import { useSearchParams, useNavigate } from "react-router-dom";
import { updateParam } from "../helpers/query";
import {useState, useEffect} from "react";

function RepairInput(){

    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    const [showSubCategory, setShowSubCategory] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const city = searchParams.get("city") || "";
    const make = searchParams.get("make") || "";
    const model = searchParams.get("model") || "";
    const year = searchParams.get("year") || "";
    const repair = searchParams.get("repair") || "";
    const service = searchParams.get("service") || "";
    const trim = searchParams.get("trim") || "";

    // Safeguard against someone accessing this page directly without city, make, model and year params
    useEffect(() => {
        if (!city || !make || !model || !year) {
            navigate("/estimate/city");
          }
        
        // For better back button UX, if service isnt selected, show main categories
        if(repair){
            setShowSubCategory(true);
        }else{
            setShowSubCategory(false);
        }
        }, [city, make, model, year, repair, navigate]); 

    const onNext = () => {
        // Check if precision is needed
        if (precisionAsks[service] && problematic_models.includes(model.toLowerCase())){
            setIsModalOpen(true);
        }
        else{
            navigate(`/estimate/confirmation?city=${city}&make=${make}&model=${model}&year=${year}&repair=${repair}&service=${service}&trim=${trim}`);
        }
    }

    const handleRepairSelect = (repair) => {
        updateParam(setSearchParams, "repair", repair);
        setShowSubCategory(true);
    }

    
    let repairCategories = {
        "Engine": ["Engine Air Filter Replacement", "Oil Change", "Spark Plug Replacement"],
        "Brakes": [
            "Brake Fluid Flush",
            "Front Brake Pad Replacement",
            "Rear Brake Pad Replacement",
            "Full Brake Pad Replacement (Front and Rear)",
            "Front Brake Pad and Rotor Replacement",
            "Rear Brake Pad and Rotor Replacement",
            "Full Brake Pad and Rotor Replacement",
        ],
        "Cooling": ["Coolant Flush"],
        "HVAC": ["AC Recharge", "Cabin Air Filter Replacement"],
        "Tires": ["Tire Rotation"], 
        "Battery": ["Battery Replacement"],
        "Diagnostics": ["Electrical Diagnostics", "Engine Diagnostics", "Battery Diagnostics"],
      };


    // ----------------------- Precision Start -----------------------

    // Call trimData  function to get trims for the selected model and year if need be
     const getTrims = (model, year) => {
        model = model.toLowerCase();

        if (trimData[model] && trimData[model][year]) {
          return trimData[model][year];
        }
        return []; // empty list if not found
    };

    let precisionAsks = {
        "Spark Plug Replacement": [`What Trim Level is Your ${year} ${model}?`],
    };

    let precisionGuide = {
        "Spark Plug Replacement": `Different trims may have different engines (and spark plug counts) `,
    }
    
    let precisionLists = {
        "Spark Plug Replacement": getTrims(model, year),
    };

    // Models who's trim can affect number of engine cylinders, thus triggering a prompt for trim level 
    let problematic_models = [
        "a6",
        "q7",
        "x5",
        "x3",
        "edge",
        "explorer",
        "fusion",
        "mustang",
        "f-150",
        "is 300",
        "718 boxster",
        "cayenne",
        "macan",
        "panamera",

    ];
    // ----------------------- Precision End -----------------------

      



    return(

        <section className="onboarding position-relative vh-100">

            <Navbar activeLabel="Service" percent={60}/>

            <div className="container h-75 d-flex flex-row justify-content-center align-items-center text-center">
                {showSubCategory?
                // Subcategories
                <div className="row d-flex flex-row justify-content-center align-items-center text-center"> 
                    <h1 className="mb-4 col-12"> <b>Select The Specific Service For Your Repair:</b> </h1>
                    <select 
                    type="dropdown" 
                    className="col-6 my-3 p-2 px-3"  
                    value={service}
                    onChange={(e) => updateParam(setSearchParams, "service", e.target.value)}
                    > 
                        <option value="" disabled>Select Repair</option>
                        {(repairCategories[repair] || []).map((service, index) => (
                            <option 
                            key={index} 
                            value={service}
                            >
                                {service}
                            </option>
                        ))}
                    </select>
                    <CTAButton 
                    text="&#x2192;" 
                    disabled={!service} 
                    onClick={onNext}
                    />
                    
                </div>
               
                :
                    
                // Main categories
                <div className="row justify-content-center">
                
                <div className="mb-5">
                    <h1 className="d-flex justify-content-center text-align-center col-12 ">
                        <b>What Do You Need Fixed?</b>
                    </h1>
                </div>
                    
                    {Object.keys(repairCategories).map((repairCategory, index) => (
                        
                        <button key={index} className="col-4 m-2 text-wrap category-card" onClick={() => handleRepairSelect(repairCategory)}>
                           {repairCategory}
                        </button>        
                    ))}
                </div>
                   }
            </div>

            {/* Conditional rendering for precision modal while also preventing remount edge cases */}
            {isModalOpen && precisionAsks[service] && (
                        <PrecisionModal
                            precisionAsk={precisionAsks[service][0]}
                            precisionList={precisionLists[service] }
                            precisionGuide={precisionGuide[service]}
                        />
                    )}

            <Footer colour="footer-2"/>
        </section>
    )
      
}

export default RepairInput;