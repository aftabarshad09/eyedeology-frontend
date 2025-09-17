// src/components/Chatbot.jsx
import React, { useState } from 'react';
import '../style/chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="chatbot-container">
      {/* Chatbot Iframe */}
      {isOpen && (
        <div className="chatbot-window">
          <iframe
            src="https://code.tidio.co/your-unique-code.js"
            width="100%"
            height="100%"
            frameBorder="0"
            title="Chatbot"
          ></iframe>
          <button className="chatbot-close" onClick={toggleChatbot}>
            ×
          </button>
        </div>
      )}
      
      {/* Chatbot Toggle Button */}
      <button className="chatbot-toggle" onClick={toggleChatbot}>
        <i className="fas fa-comments"></i>
      </button>
    </div>
  );
};

export default Chatbot;