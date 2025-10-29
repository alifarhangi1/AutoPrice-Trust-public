import logo from "../assets/logo2.png"
import ProgressBar from "./ProgressBar";

function Navbar({activeLabel, percent}) {

    return (

      <nav className="navbar navbar-expand-lg navbar-light bg-light position-relative">
        <div className="container-fluid">
          <div className="container text-center">
            <div className="d-flex justify-content-between w-75 mx-auto">
              <a className={`text-center ${activeLabel == 'Area'? "nav-item-active" : "nav-item-inactive"}`} href="">Area</a>
              <a className={`text-center ${activeLabel == 'Car'? "nav-item-active" : "nav-item-inactive"}`} href="">Car</a>
              <a className={`text-center ${activeLabel == 'Service'? "nav-item-active" : "nav-item-inactive"}`} href="">Service</a>
              <a className={`text-center ${activeLabel == 'Estimate'? "nav-item-active" : "nav-item-inactive"}`} href="">Cost</a>
            </div>

          </div>
        </div>

      <ProgressBar percent={percent}/>
    </nav>
   
    );
  }
  
  export default Navbar;
  