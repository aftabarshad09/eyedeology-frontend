// src/pages/UserTerms.jsx
import React from "react";
import Footer from "./footer";
import "../style/userterm.css";

const UserTerms = () => {
  return (
   <div>
     <div className="terms-container">
      <header className="terms-header">
        <h1>User Terms & Conditions</h1>
        <p>
          Welcome to Eyedeology! By using our website, you agree to comply with
          our terms and conditions. Please read them carefully.
        </p>
      </header>

      <section className="terms-section">
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing or using Eyedeology's services, you agree to be bound by
          these terms, our Privacy Policy, and all applicable laws.
        </p>
      </section>

      <section className="terms-section">
        <h2>2. User Accounts</h2>
        <ul>
          <li>You are responsible for maintaining the confidentiality of your account credentials.</li>
          <li>All activities under your account are your responsibility.</li>
          <li>Notify us immediately of any unauthorized use of your account.</li>
        </ul>
      </section>

      <section className="terms-section">
        <h2>3. Product Information</h2>
        <p>
          We strive to provide accurate product descriptions, images, and pricing.
          However, we do not guarantee complete accuracy and reserve the right
          to correct errors.
        </p>
      </section>

      <section className="terms-section">
        <h2>4. Orders & Payments</h2>
        <ul>
          <li>All orders are subject to acceptance and availability.</li>
          <li>Payments must be made in full before order fulfillment.</li>
          <li>We reserve the right to cancel or refuse any order for any reason.</li>
        </ul>
      </section>

      <section className="terms-section">
        <h2>5. Shipping & Delivery</h2>
        <p>
          Estimated delivery times are provided but not guaranteed. Any delays
          due to logistics, weather, or customs are beyond our control.
        </p>
      </section>

      <section className="terms-section">
        <h2>6. Returns & Refunds</h2>
        <p>
          Products may be returned or exchanged according to our return policy.
          Refunds will be processed as per the original payment method.
        </p>
      </section>

      <section className="terms-section">
        <h2>7. Limitation of Liability</h2>
        <p>
          Eyedeology is not liable for indirect, incidental, or consequential
          damages arising from the use of our website or products.
        </p>
      </section>

      <section className="terms-section">
        <h2>8. Governing Law</h2>
        <p>
          These terms are governed by the laws of Pakistan. Any disputes shall
          be resolved in accordance with local jurisdiction.
        </p>
      </section>

 
    </div>     <Footer />
   </div>
  );
};

export default UserTerms;
