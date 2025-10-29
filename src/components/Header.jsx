import logo from "../assets/logo2.png";
import CTAButton from "./CTAButton";
import { Link } from 'react-router-dom';


function Header() {

  return (

    <section className="header-section">
    <nav className="navbar navbar-expand-lg d-flex justify-content-between align-items-center border-bottom border-light">
   
      {/* Logo */}
      <Link to="/">
        <a className="navbar-brand">
          <img src={logo} alt="AutoPrice Trust Logo" className="logo-header img-fluid mx-5" />
        </a>
      </Link>
      

      <div id="navbarNav">

        <ul className="navbar-nav ms-auto">

          <div className="nav-item mx-4 d-none d-md-block">
            <CTAButton text="Get Started" to="/estimate/city"/>
          </div>
        </ul>
        
      </div>
    </nav>
    
    </section>

  );
}

export default Header;
