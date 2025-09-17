import React, { useState } from 'react';
import '../style/advertise.css';
import video from '../images/promotion2.mp4';


const Advertise = () => {
  return (
    <section className="ad-container">
      <video 
        autoPlay 
        muted 
        loop 
        playsInline  
        onPlay={(e) => { e.target.playbackRate = 0.3; }}
        className="video-background"
      >
        <source src={video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="content-overlay">
        <h2 className="subtitle">Your Style. Your Vision. Eyedeology.</h2>
        <p className="description">
          Upgrade your look with fresh collections of glasses and sunglasses
        </p>
      </div>
    </section>
  );
};

export default Advertise;