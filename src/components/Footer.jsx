import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <h2>SmartHome</h2>
          <p>
            Transforming everyday living with smart automation, advanced security, and energy savings — all in one seamless experience.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/temperature">Temperature</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@smarthome.com</p>
          <p>Phone: +0 123 456 789</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} SmartHome. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
