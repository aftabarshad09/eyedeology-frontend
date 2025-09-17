import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "../style/footer.css";

const Footer = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const menuRef = useRef(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    }
    if (activeMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [activeMenu]);

  // Toggle menu
  const handleToggle = (menu) => {
    if (activeMenu === menu) {
      setActiveMenu(null);
    } else {
      setActiveMenu(menu);
    }
  };

  return (
    <footer className="footer">
      {/* Expandable container above footer */}
      <div
        ref={menuRef}
        className={`menu-container ${activeMenu ? "open" : ""}`}
      >
        {activeMenu === "help" && (
          <div className="menu-left">
            <Link to="/faqs" onClick={scrollToTop}>FAQs</Link>
            <Link to="/size">Size guide</Link>
            <a
              href="https://maps.app.goo.gl/Ez6f8KB279MFCCT28"
              target="_blank"
              rel="noopener noreferrer"
            >
              Store Locator
            </a>
          </div>
        )}

        {activeMenu === "privacy" && (
          <div className="menu-left">
            <Link to="/privacy" onClick={scrollToTop}>Privacy & Security</Link>
            <Link to="/user-terms" onClick={scrollToTop}>User Term</Link>
          </div>
        )}

        {activeMenu && (
          <button className="close-btn" onClick={() => setActiveMenu(null)}>
            <i className="fas fa-times"></i>
          </button>
        )}
      </div>

      {/* Main footer */}
      <div className="footer-main">
        <div className="footer-top">
          <div className="footer-links">
            <button
              className="footer-link-btn"
              onClick={() => handleToggle("help")}
            >
              How can we help? <i className="fas fa-chevron-down"></i>
            </button>
            <button
              className="footer-link-btn"
              onClick={() => handleToggle("privacy")}
            >
              Privacy and Terms <i className="fas fa-chevron-down"></i>
            </button>
          </div>
        </div>

        {/* Enhanced Middle Section */}
        <div className="footer-middle">
          {/* Social Icons at the top */}
          <div className="social-icon">
            <h4>Follow Us</h4>
            <div className="social-link">
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-pinterest"></i></a>
              <a href="#"><i className="fab fa-youtube"></i></a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/" onClick={scrollToTop}>Home</Link></li>
              <li><Link to="/about" onClick={scrollToTop}>About Us</Link></li>
              <li><Link to="/customer-service" onClick={scrollToTop}>Services</Link></li>

            </ul>
          </div>

          {/* Contact Info Column */}
          <div className="footer-column">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <p><i className="fas fa-phone"></i> +92 (300) 123-4567</p>
              <p>
                <i className="fas fa-envelope"></i>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=support@eyedeology.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="email-link"
                >
                  support@eyedeology.com
                </a>
              </p>
              <p><i className="fas fa-map-marker-alt"></i> Lahore, DHA Phase 5</p>
            </div>

            <div className="newsletter">
              <h5>Subscribe to Newsletter</h5>
              <div className="newsletter-form">
                <input type="email" placeholder="Your email address" />
                <button>Subscribe</button>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © 2025 EYEDEOLOGY GROUP - All rights reserved.{" "}
            <Link to="#">Other sites of the Group</Link>
          </p>
          <div className="country">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/3/32/Flag_of_Pakistan.svg"
              alt="Pakistan"
            />
            <span>Pakistan</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
