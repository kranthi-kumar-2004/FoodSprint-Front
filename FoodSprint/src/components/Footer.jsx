import { Link } from "react-router-dom";
import "../css/Footer.css";

function Footer() {
  return (
    <footer className="main-footer">

      <div className="footer-container">

        {/* BRAND SECTION */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            FoodSprint <span>🍔</span>
          </Link>

          <p>
            Delicious food, delivered fresh to your doorstep.
            Discover your favourite restaurants and enjoy every bite
            with FoodSprint.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Instagram">📸</a>
            <a href="#" aria-label="Facebook">ⓕ</a>
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="YouTube">▶</a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">
          <h3>Explore</h3>

          <Link to="/">Home</Link>
          <Link to="/restaurant">Restaurants</Link>
          <Link to="/login">Sign In</Link>
          <Link to="/register">Create Account</Link>
        </div>

        {/* CUSTOMER SUPPORT */}
        <div className="footer-column">
          <h3>Customer Support</h3>

          <a href="#">Help Center</a>
          <a href="#">FAQs</a>
          <a href="#">Delivery Information</a>
          <a href="#">Contact Us</a>
        </div>

        {/* LEGAL */}
        <div className="footer-column">
          <h3>Legal</h3>

          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Refund Policy</a>
          <a href="#">Cancellation Policy</a>
        </div>

      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">

        <p>
          © 2026 <strong>FoodSprint</strong>. All rights reserved.
        </p>

        <p>
          Made with ❤️ for food lovers.
        </p>

      </div>

    </footer>
  );
}

export default Footer;