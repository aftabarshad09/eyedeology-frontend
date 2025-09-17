// src/pages/ContactUs.jsx
import React, { useState } from 'react';
import '../style/contactus.css';
import Footer from './footer';

const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Message sent successfully!');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div>
            <div className="contact-container">
                <div className="contact-header">
                    <h1>Get In Touch</h1>
                    <p className="contact-intro">
                        Have questions about our eyewear collections or need assistance? 
                        We're here to help you see the world in style.
                    </p>
                </div>

                <div className="contact-content">
                    {/* Contact Details & Map */}
                    <div className="contact-info-section">
                        <div className="contact-details">
                            <h2>Contact Information</h2>
                            <div className="contact-item">
                                <div className="contact-icon">
                                    <i className="fas fa-envelope"></i>
                                </div>
                                <div>
                                    <strong>Email</strong>
                                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=support@eyedeology.com"
                                        target="_blank"
                                        rel="noopener noreferrer">
                                        support@eyedeology.com
                                    </a>
                                </div>
                            </div>

                            <div className="contact-item">
                                <div className="contact-icon">
                                    <i className="fab fa-whatsapp"></i>
                                </div>
                                <div>
                                    <strong>WhatsApp</strong>
                                    <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer">
                                        +92 300 1234567
                                    </a>
                                </div>
                            </div>

                            <div className="contact-item">
                                <div className="contact-icon">
                                    <i className="fas fa-phone"></i>
                                </div>
                                <div>
                                    <strong>Phone</strong>
                                    <span>+92 300 1234567</span>
                                </div>
                            </div>

                            <div className="contact-item">
                                <div className="contact-icon">
                                    <i className="fas fa-map-marker-alt"></i>
                                </div>
                                <div>
                                    <strong>Address</strong>
                                    <span>123 Eyedeology Street, DHA Phase 5, Karachi, Pakistan</span>
                                </div>
                            </div>

                            <div className="business-hours">
                                <h3>Business Hours</h3>
                                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                                <p>Saturday: 10:00 AM - 4:00 PM</p>
                                <p>Sunday: Closed</p>
                            </div>
                        </div>

                        <div className="map-container">
                            <h3>Find Us Here</h3>
                            <div className="map">
                                <iframe
                                    title="location-map"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.4045406188006!2d74.4164375!3d31.485562499999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190f0038affdf5%3A0xe52675e856cb589e!2sTechSkillForge!5e0!3m2!1sen!2s!4v1755794808803!5m2!1sen!2s"
                                    width="100%"
                                    height="300"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="contact-form-section">
                        <div className="contact-form">
                            <h2>Send Us a Message</h2>
                            <p className="form-subtitle">We'll get back to you within 24 hours</p>
                            
                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your full name"
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="your.email@example.com"
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Subject</label>
                                    <input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        placeholder="What is this regarding?"
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Message</label>
                                    <textarea
                                        name="message"
                                        rows="6"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        placeholder="Tell us how we can help you..."
                                    ></textarea>
                                </div>

                                <button type="submit" className="submit-btn">
                                    <i className="fas fa-paper-plane"></i>
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default ContactUs;