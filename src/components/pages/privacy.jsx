// src/pages/PrivacySecurity.jsx
import React from "react";
import Footer from "./footer";
import "../style/privacy.css";

const PrivacySecurity = () => {
  return (
   <div>
     <div className="privacy-container">
      <header className="privacy-header">
        <h1>Privacy & Security</h1>
        <p>
          At Eyedeology, your privacy and security are our top priority. We are
          committed to protecting your personal information and ensuring safe
          online shopping experiences.
        </p>
      </header>

      <section className="privacy-section">
        <h2>1. Information Collection</h2>
        <p>
          We collect information that you provide directly to us, such as your
          name, email, shipping address, and payment details. We also collect
          non-personal data such as browsing behavior, device information, and
          IP addresses to enhance your shopping experience.
        </p>
      </section>

      <section className="privacy-section">
        <h2>2. Information Usage</h2>
        <ul>
          <li>To process and fulfill orders efficiently.</li>
          <li>To improve website functionality and user experience.</li>
          <li>To send relevant promotions and updates (only if subscribed).</li>
          <li>To ensure security and prevent fraud.</li>
        </ul>
      </section>

      <section className="privacy-section">
        <h2>3. Information Sharing</h2>
        <p>
          We do not sell your personal data. We may share limited information
          with trusted service providers (logistics, payment processors) solely
          for order fulfillment.
        </p>
      </section>

      <section className="privacy-section">
        <h2>4. Data Security</h2>
        <p>
          Eyedeology uses industry-standard encryption (SSL/TLS) and security
          protocols to protect your data. Access to sensitive information is
          restricted to authorized personnel only.
        </p>
      </section>

      <section className="privacy-section">
        <h2>5. Cookies & Tracking</h2>
        <p>
          Our website uses cookies to enhance browsing experience, remember
          preferences, and collect anonymous analytics data. You can manage
          cookie preferences via your browser settings.
        </p>
      </section>

      <section className="privacy-section">
        <h2>6. Your Rights</h2>
        <ul>
          <li>Request access to your personal data.</li>
          <li>Request corrections to your data.</li>
          <li>Request deletion of your data.</li>
          <li>Opt out of marketing communications.</li>
        </ul>
      </section>

      <section className="privacy-section">
        <h2>7. Contact Us</h2>
        <p>
          If you have any questions or concerns about your privacy, please
          contact our support team at{" "}
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=support@eyedeology.com">support@eyedeology.com</a>.
        </p>
      </section>

  
    </div>    <Footer />
   </div>
  );
};

export default PrivacySecurity;
