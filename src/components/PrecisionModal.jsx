import {useState, useEffect} from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { updateParam } from "../helpers/query";

function PrecisionModal({ precisionAsk, precisionList, precisionGuide}) {

    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    const [idk, setIdk] = useState(false);

    const city = searchParams.get("city") || "";
    const make = searchParams.get("make") || "";
    const model = searchParams.get("model") || "";
    const year = searchParams.get("year") || "";
    const repair = searchParams.get("repair") || "";
    const service = searchParams.get("service") || "";
    const trim = searchParams.get("trim") || "";

    const onNext = () => {
      navigate(`/estimate/confirmation?city=${city}&make=${make}&model=${model}&year=${year}&repair=${repair}&service=${service}&trim=${trim || ""}`);
    }

    const handlePrecisionSelect = (e) => {
        const value = e.target.value;
        updateParam(setSearchParams, "trim", value);
    }

    const handleIdk = () => {
      setIdk(true);
    }



    return (
      <div className="lux-modal-backdrop d-flex justify-content-center align-items-center">
        <div
          className="lux-modal bg-white rounded-3 shadow-lg p-4 position-relative mx-3"
          style={{ maxWidth: "680px", width: "100%" }}
        >
         
  
          {/* Title */}
          <h2 className="mb-3 nav-text"> <b>{precisionAsk}</b> </h2>
          <p>{precisionGuide}</p>
  
          {/* Options */}
          <div className="list-group list-group-flush">
            {(precisionList.map)((item, index) => (
              <label
                key={index}
                htmlFor={`precisionOption${index}`}
                className="list-group-item d-flex align-items-start gap-3 py-3"
              >
                <input
                  className="form-check-input mt-1"
                  type="radio"
                  name="precisionOption"
                  id={`precisionOption${index}`}
                  value={item}
                  onChange={(e) => handlePrecisionSelect(e)}
                  onClick={() => {
                    if (index === precisionList.length - 1) {
                      handleIdk();
                    }
                    else{
                      setIdk(false);
                    }
                  }}
                />
                <div className="flex-grow-1">
                  <div className="fw-semibold">{`${item}`}</div>
                </div>
              </label>
            ))}
          </div>

          {/* I don't know disclaimer */}
          {idk && <p className="idk"> <b>* A base range will be given for the most common trim because the exact trim is not specified</b> </p> }
       
          {/* Submit Button */}
          <div className="d-flex justify-content-end mt-4">
            <button 
            className="cta-button" 
            onClick= {() => onNext()} 
            disabled={!trim}>
              Select
            </button>
          </div>
        </div>
      </div>
    );
  }
  
  export default PrecisionModal;
  