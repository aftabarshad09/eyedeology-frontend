// src/pages/AboutUs.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import teamImg from '../images/ai.jpeg';
 
import '../style/aboutus.css';
import Footer from './footer';
import Advertise from './advertise';

const AboutUs = () => {
  const navigate = useNavigate();
  return (
   <div>
     <div className="about-container">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1><span className="gradient-text">See the World Through Our Eyes</span></h1>
            <p className="hero-subtitle">
              Where vision meets style, and innovation embraces tradition
            </p>
            <div className="hero-description">
              <p>
                At Eyedeology, we believe that eyewear is more than just vision correction - 
                it's a statement of personality, a reflection of style, and a commitment to quality. 
                Since our founding, we've been dedicated to crafting exceptional eyewear that 
                combines cutting-edge technology with timeless design.
              </p>
            </div>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=1350&q=80" alt="Premium Eyewear Collection" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-item">
            <h3>10,000+</h3>
            <p>Happy Customers</p>
          </div>
          <div className="stat-item">
            <h3>500+</h3>
            <p>Unique Designs</p>
          </div>
          <div className="stat-item">
            <h3>25+</h3>
            <p>Countries Served</p>
          </div>
          <div className="stat-item">
            <h3>2020</h3>
            <p>Established</p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="mv-container">
          <div className="mv-card mission">
            <div className="mv-icon">
              <i className="fas fa-bullseye"></i>
            </div>
            <h2>Our Mission</h2>
            <div className="underline"></div>
            <p>
              To revolutionize the eyewear industry by providing accessible, high-quality, 
              and stylish glasses that empower people to express their unique identity while 
              protecting their vision with cutting-edge technology.
            </p>
          </div>
          
          <div className="mv-card vision">
            <div className="mv-icon">
              <i className="fas fa-eye"></i>
            </div>
            <h2>Our Vision</h2>
            <div className="underline"></div>
            <p>
              To become the world's most trusted eyewear brand, known for innovative designs, 
              sustainable practices, and exceptional customer experiences that transform how 
              people see and are seen.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="section-header">
          <h2>Our Core Values</h2>
          <div className="header-underline"></div>
        </div>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">
              <i className="fas fa-gem"></i>
            </div>
            <h3>Quality Craftsmanship</h3>
            <p>Every frame is meticulously crafted with premium materials and attention to detail that exceeds industry standards.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">
              <i className="fas fa-lightbulb"></i>
            </div>
            <h3>Innovation</h3>
            <p>We continuously push boundaries with new technologies, materials, and designs to redefine eyewear excellence.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">
              <i className="fas fa-heart"></i>
            </div>
            <h3>Customer Love</h3>
            <p>Your satisfaction is our priority. We listen, adapt, and exceed expectations at every touchpoint.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">
              <i className="fas fa-leaf"></i>
            </div>
            <h3>Sustainability</h3>
            <p>Committed to eco-friendly practices, from sustainable materials to carbon-neutral shipping options.</p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="story-content">
          <div className="story-text">
            <h2>Our Story</h2>
            <div className="underline"></div>
            <p>
              Founded in 2020, Eyedeology began as a passion project between a team of optical 
              engineers and fashion designers who believed eyewear could be both functionally 
              superior and aesthetically stunning.
            </p>
            <p>
              What started as a small workshop has grown into an international brand, but our 
              commitment remains the same: to create eyewear that makes people feel confident, 
              protected, and stylish.
            </p>
          </div>
          <div className="story-image">
            <img src="https://cdn.prod.website-files.com/605826c62e8de87de744596e/6298b33e6aafa619b517757c_Blog-Coverasdfghjs.jpg" alt="Eyedeology Workshop" />
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="section-header">
          <h2>Meet Our Visionaries</h2>
          <div className="header-underline"></div>
        </div>
        <div className="team-grid">
          <div className="team-member">
            <div className="member-image">
              <img src={teamImg} alt="Sarah Chen - Founder & CEO" />
              <div className="social-links">
                <a href="#"><i className="fab fa-linkedin"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
              </div>
            </div>
            <h3>Sarah Chen</h3>
            <p className="role">Founder & CEO</p>
            <p className="bio">Optical engineer with 15+ years in eyewear design and innovation.</p>
          </div>
          <div className="team-member">
            <div className="member-image">
              <img src={teamImg} alt="Marcus Rodriguez - Head of Design" />
              <div className="social-links">
                <a href="#"><i className="fab fa-linkedin"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
              </div>
            </div>
            <h3>Marcus Rodriguez</h3>
            <p className="role">Head of Design</p>
            <p className="bio">Award-winning designer blending fashion aesthetics with functional design.</p>
          </div>
          <div className="team-member">
            <div className="member-image">
              <img src={teamImg} alt="Dr. Emily Wong - Optical Specialist" />
              <div className="social-links">
                <a href="#"><i className="fab fa-linkedin"></i></a>
                <a href="#"><i className="fab fa-researchgate"></i></a>
              </div>
            </div>
            <h3>Dr. Emily Wong</h3>
            <p className="role">Optical Specialist</p>
            <p className="bio">PhD in Optical Sciences, ensuring every lens meets medical-grade standards.</p>
          </div>
        </div>
      </section>
      {/* <Advertise /> */}

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Find Your Perfect Frame?</h2>
          <p>Join thousands of customers who've found their signature style with Eyedeology</p>
          <div className="cta-buttons">
            <button onClick={() => navigate("/products")} className="cta-primary">Shop Collection</button>
            <button onClick={() => navigate("/contact")}className="cta-secondary">Book Consultation</button>
          </div>
        </div>
      </section>
      
    </div>
    <Footer />
   </div>
  );
};

export default AboutUs;