import logo from "../assets/logo1.png"

function Footer({colour}){



    return(
        <footer className={`footer ${colour}`}>
        <div className="container text-center">
            <div className="row justify-content-center align-items-center">
                {/* Logo Section */}
                <div className="col-12 col-md-3">
                    <img className="logo-footer" src={logo} alt="AutoPrice Trust Logo" />
                </div>

                {/* Social Media Icons */}
                {/* <div className="col-12 col-md-6 d-flex justify-content-center gap-4">
                    <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">
                        <i className="bi bi-tiktok"></i>
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                        <i className="bi bi-facebook"></i>
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                        <i className="bi bi-twitter"></i>
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                        <i className="bi bi-instagram"></i>
                    </a>
                </div> */}
            </div>
        </div>
    </footer>
      
    )
}

export default Footer;