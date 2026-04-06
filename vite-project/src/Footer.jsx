import React from "react";
import "./Footer.css"
import { Link } from "react-router-dom";

const Footer=()=>{
    return(
        <>

         {/* Footer */}
      <footer>
        <div className="footerdiv">
          <h2>Ryst.</h2>

          <div className="footeremailsection">
            <h5>Stay updated, sign up to receive exclusive updates and offers</h5>
            <label>EMAIL *</label><br />
            <input type="text" />
            <p>Enter an email address like example@mysite.com.</p>

            <label>
              <input type="checkbox" /> Yes, subscribe me to your newsletter *
            </label>

            <button>SUBMIT</button>
          </div>

          <div className="footer-container">

            <div className="footer-column">
              <div className="footer-title">CONTACT</div>
              <div className="footer-box">info@mysite.com</div>
              <div className="footer-box">123-456-7890</div>
              <div className="footer-box">500 Terry Francine St. SA, CA 9415</div>
            </div>

            <div className="footer-column">
              <div className="footer-title">LEGAL</div>
            <Link to="/Termconditions"><div className="footer-box">Terms & Conditions</div></Link>
            <Link to="/privacypage"><div className="footer-box">Privacy Policy</div></Link>
              <div className="footer-box">Shipping Policy</div>
              <div className="footer-box">Refund Policy</div>
              <div className="footer-box">Accessibility Statement</div>
            </div>

            <div className="footer-column">
              <div className="footer-title">SHOP</div>
             <Link to="/Allproducts"><div className="footer-box">All Products</div></Link> 
              <Link to="/Bestseller"><div className="footer-box">Best Sellers</div></Link>
              <Link to="/Performanceseries"><div className="footer-box">Performance Series</div></Link>
             <Link to="/Limitededition"> <div className="footer-box">Limited Edition</div></Link>
              <div className="footer-box">Kids Collection</div>
            </div>

          </div>
        </div>
      </footer>
        </>
    )
}

export default Footer;