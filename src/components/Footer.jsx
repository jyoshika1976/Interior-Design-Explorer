import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-section">

          <h2>Interior Design Explorer</h2>

          <p>
            Discover elegant interiors, modern living spaces,
            and inspiring home décor ideas from expert designers.
          </p>

        </div>

        <div className="footer-section">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/designs">Designs</Link>
          <Link to="/favorites">Favorites</Link>

        </div>

        <div className="footer-section">

          <h3>Contact</h3>

          <p>Email: support@interiordesign.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Andhra Pradesh, India</p>

        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 Interior Design Explorer. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;