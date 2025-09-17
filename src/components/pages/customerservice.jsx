// src/components/CustomerService.jsx
import React from 'react';
import { Link } from "react-router-dom";
import '../style/customerservice.css';
import Footer from './footer';

const services = [
   {
    icon: 'fas fa-box-open',
    title: 'View Orders',
    description: 'Check your past purchases and order details instantly.',
    link: '/orders'
  },
  {
    icon: 'fas fa-truck',
    title: 'Track Order',
    description: 'Get real-time tracking updates on your orders.',
    link: '/track-order'
  },
  {
    icon: 'fas fa-sync-alt',
    title: 'Return and Refund', 
    description: 'Request product returns or refunds easily.',
    link: '/contact' 
  },
  {
    icon: 'fas fa-question-circle',
    title: 'FAQ & Support',
    description: 'Find answers to common questions or contact support.',
    link: '/faqs' 
  },
];

const CustomerService = () => {
  return (
   <div>
     <div className="cs-container">
      <header className="cs-header">
        <h1><span className="gradient-text">Customer Support Center</span></h1>
        <p className="cs-subtitle">Your vision is our priority. We're here to ensure your Eyedeology experience is exceptional.</p>
      </header>

      <div className="cs-grid">
        {services.map((service, index) => (
          <Link key={index} to={service.link} className="cs-card">
            <div className="cs-card-content">
              <div className="cs-icon">
                <i className={service.icon}></i>
              </div>
              <div className="cs-info">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <div className="cs-arrow">
                <i className="fas fa-chevron-right"></i>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="cs-support-section">
        <div className="support-card">
          <div className="support-icon">
            <i className="fas fa-headset"></i>
          </div>
          <div className="support-content">
            <h3>Need Immediate Help?</h3>
            <p>Our customer support team is available to assist you</p>
            <div className="support-contacts">
              <a href="https://wa.me/923001234567" className="support-link whatsapp">
                <i className="fab fa-whatsapp"></i>
                WhatsApp Support
              </a>
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=support@eyedeology.com"
                                        target="_blank"
                                        rel="noopener noreferrer" className="support-link email">
                <i className="fas fa-envelope"></i>
                Email Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Footer />
   </div>
  );
};

export default CustomerService;