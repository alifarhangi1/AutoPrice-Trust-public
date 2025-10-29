import Header from "./Header";
import Footer from "./Footer";

const Shops = () => {

    return(
        <section className="onboarding d-flex flex-column min-vh-100">
            <Header />
            <div className="container flex-grow-1 d-flex flex-column align-items-center text-center">
                <h1 className="mt-5"><b>Popular Shops Near You</b></h1>

                <div>
                    <div className="shop-card">
                    </div>
                </div>
            </div>
            <Footer colour="footer-2" />
        </section>       
    );
}

export default Shops;