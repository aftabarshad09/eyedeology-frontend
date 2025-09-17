
import React, { useState } from 'react';
import '../style/FAQs.css';
import Footer from './footer';

const faqData = [
  {
    category: 'Customer Orders',
    questions: [
      {
        q: 'How can I view my past orders?',
        a: 'You can view your past orders by logging into your account and navigating to the "My Orders" section.'
      },
      {
        q: 'Can I cancel my order?',
        a: 'Yes, you can cancel your order within 24 hours of placing it from your account dashboard.'
      },
      {
        q: 'How do I track my shipment?',
        a: 'Go to the "Track Order" section and enter your order number to see real-time tracking updates.'
      }
    ]
  },
  {
    category: 'Our Services',
    questions: [
      {
        q: 'Do you offer warranty on eyewear?',
        a: 'Yes, all Eyedeology products come with a 1-year manufacturer warranty.'
      },
      {
        q: 'Can I get a prescription lens added?',
        a: 'Absolutely! You can customize your glasses with prescription lenses during checkout.'
      }
    ]
  },
  {
    category: 'Sellers',
    questions: [
      {
        q: 'How can I become a seller with Eyedeology?',
        a: 'Contact our seller support team via the "Contact Us" page to get detailed guidelines.'
      },
      {
        q: 'What are the requirements for listing products?',
        a: 'Products must meet quality standards and have proper documentation before listing.'
      }
    ]
  },
  {
    category: 'Others',
    questions: [
      {
        q: 'How can I contact customer support?',
        a: 'Use our "Customer Service" page to reach out via chat, email, or phone.'
      },
      {
        q: 'Do you ship internationally?',
        a: 'Yes, we ship to selected countries. Shipping costs will be calculated at checkout.'
      }
    ]
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (catIndex, qIndex) => {
    const key = `${catIndex}-${qIndex}`;
    setActiveIndex(activeIndex === key ? null : key);
  };

  return (
    <div>
        <div className="faq-container">
      <h1><i className="fas fa-question-circle"></i> Frequently Asked Questions</h1>
      {faqData.map((category, catIndex) => (
        <div key={catIndex} className="faq-category">
          <h2>{category.category}</h2>
          <div className="faq-list">
            {category.questions.map((item, qIndex) => {
              const key = `${catIndex}-${qIndex}`;
              const isActive = activeIndex === key;
              return (
                <div key={key} className={`faq-item ${isActive ? 'active' : ''}`} onClick={() => toggleFaq(catIndex, qIndex)}>
                  <div className="faq-question">
                    <i className={`fas ${isActive ? 'fa-minus' : 'fa-plus'}`}></i>
                    <span>{item.q}</span>
                  </div>
                  <div className="faq-answer">
                    <p>{item.a}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
    <Footer />
    </div>
  );
};

export default FAQ;
