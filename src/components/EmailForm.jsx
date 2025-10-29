import { useState } from "react";
import { sendUserData } from '../api/sendUserData';

import Header from "./Header";
import Footer from "./Footer";

function EmailForm() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        try {
            const result = await sendUserData({ email });

            if (result && !result.error) {
            setSubmitted(true);
            setEmail("");
            setTimeout(() => setSubmitted(false), 3000);
            } else {
            alert( "Submission failed.");
            }
        } catch (err) {
            console.error("Error submitting email: ", err);
            alert("Something went wrong. Try again.");
        }
    };

  return (

    <>
    <Header></Header>
    <section className="py-5 email-form position-relative vh-75 d-flex align-items-center align-items-sm-center align-items-start">
    <div className="container">
    <div className="card info-section border-0 shadow-lg p-4 p-md-5 mx-auto" style={{ maxWidth: "700px" }}>
      <div className="text-center info-text">
        <h2 className="mb-3 info-text">
          <b>Stay in the Loop</b>
        </h2>
        <p className="lead mb-4">
          <b>We’ll email you as soon as we recommend trusted repair shops in your area.</b> 
        </p>
        <form
          onSubmit={handleSubmit}
          className="d-flex flex-column flex-sm-row justify-content-center align-items-center gap-3"
        >
          <label htmlFor="email" className="visually-hidden">
            Email address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="form-control form-control-lg flex-grow-1 border-dark border-1"
            placeholder="username@example.com"
            required
          />
          <div className="d-grid">
            <button
              type="submit"
              disabled={!email}
              className="btn btn-light btn-lg cta-button"
            >
              Notify Me
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

  {/* Modal */}
  {submitted && (
    <div className="lux-modal-backdrop">
      <div className="lux-modal">
        <h4 className="mb-0">You're on the list!</h4>
        <p className="mt-2 mb-0">We'll notify you when trusted shops are available near you.</p>
      </div>
    </div>
  )}
</section>

    <Footer></Footer>
    </>
    
  );
}

export default EmailForm;
