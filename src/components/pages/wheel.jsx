// WheelServices.js
import React, { useState } from 'react';
import '../style/wheel.css';
import logo from '../images/Logo1.png';

const services = [
  {
    label: 'Fast Delivery',
    content: `Eyedeology delivers style to your doorstep with lightning-fast shipping. We guarantee delivery within 24-48 hours in major cities.
    
Our specialized packaging ensures your delicate eyewear and jewelry arrive in perfect condition. Track your order in real-time from our warehouse to your hands.`
  },
  {
    label: 'Easy Returns',
    content: `Not satisfied with your purchase? Eyedeology offers hassle-free returns within 30 days.
    
We understand that style is personal. If your glasses or jewelry don't meet your expectations, return them for a full refund or exchange. Free pickup from your location.`
  },
  {
    label: 'Secure Payments',
    content: `Shop with confidence using our secure payment gateway. We accept all major credit cards, debit cards, and mobile payments.
    
Your financial information is protected with bank-level encryption. All transactions are PCI-DSS compliant with 256-bit SSL security.`
  },
  {
    label: 'Style Consultation',
    content: `Need help choosing the perfect frames? Our style experts are available 24/7 for virtual consultations.
    
Get personalized recommendations based on your face shape, skin tone, and personal style. Book a free virtual try-on session with our specialists.`
  },
  {
    label: 'Exclusive Collections',
    content: `Access members-only collections and early releases. Eyedeology offers exclusive designs you won't find anywhere else.
    
Enjoy special discounts on limited edition frames, seasonal collections, and designer collaborations. Be the first to wear the latest trends.`
  },
  {
    label: 'Quality Assurance',
    content: `Every product undergoes rigorous quality checks. We guarantee authentic materials and expert craftsmanship.
    
Our eyewear features premium lenses with UV protection and anti-glare coating. Jewelry items are made with hypoallergenic materials and durable finishes.`
  },
  {label: '24/7 Support',
    content: `Our customer support team is available round the clock through chat, email, and phone. Average response time: under 2 minutes! '
    
  Whether you have questions about your order, need styling advice, or require assistance with returns, we're here to help anytime.`
  }
];

const WheelServices = () => {
  const [activeIndex, setActiveIndex] = useState(1);
  const radius = 220;
  const innerRadius = 100;
  const cx = 250;
  const cy = 250;
  const sliceAngle = (2 * Math.PI) / services.length;

  const polarToCartesian = (angle, r) => {
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  };

  const describeArc = (index) => {
    const startAngle = index * sliceAngle - Math.PI / 2;
    const endAngle = (index + 1) * sliceAngle - Math.PI / 2;
    const [x1, y1] = polarToCartesian(startAngle, radius);
    const [x2, y2] = polarToCartesian(endAngle, radius);
    const [x3, y3] = polarToCartesian(endAngle, innerRadius);
    const [x4, y4] = polarToCartesian(startAngle, innerRadius);

    const largeArc = sliceAngle > Math.PI ? 1 : 0;

    return `M ${x1} ${y1}
            A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}
            L ${x3} ${y3}
            A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4} Z`;
  };

  const getLabelPosition = (index) => {
    const angle = index * sliceAngle + sliceAngle / 2 - Math.PI / 2;
    const r = (radius + innerRadius) / 2;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
      transform: `rotate(${angle * 180 / Math.PI + 90}, ${cx + r * Math.cos(angle)}, ${cy + r * Math.sin(angle)})`
    };
  };

  return (
    <div className="wheel-section-wrapper">
      <h1 className="wheel-heading">Why Choose Eyedeology</h1>
      <div className="wheel-services-container">
        <div className="wheel-section">
          <svg className="wheel-svg" viewBox="0 0 500 500">
            {services.map((service, index) => {
              const pos = getLabelPosition(index);
              return (
                <g key={index} onClick={() => setActiveIndex(index)} className="slice-group">
                  <path
                    d={describeArc(index)}
                    className={index === activeIndex ? 'slice active' : 'slice'}
                  />
                  <text
                    className="slice-label"
                    x={pos.x}
                    y={pos.y}
                    transform={pos.transform}
                  >
                    {service.label}
                  </text>
                </g>
              );
            })}
            <circle cx={cx} cy={cy} r={innerRadius - 10} fill="#fff" />
            <image
              href={logo}
              x={cx - 40}
              y={cy - 20}
              height="40"
              width="80"
            />
          </svg>
        </div>

        <div className="content-section">
          <h2>
            {services[activeIndex].label}
          </h2>
          <p>{services[activeIndex].content}</p>
        </div>
      </div>
    </div>
  );
};

export default WheelServices;