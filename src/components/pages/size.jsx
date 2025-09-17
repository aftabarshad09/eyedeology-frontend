import React from "react";
import "../style/size.css";
import Footer from "./footer";

// Images for demonstration; replace with actual assets
import menImg from "../images/men-glasses.jpg";
import womenImg from "../images/women-glasses.jpg";
import kidsImg from "../images/kids-glasses.jpg";
import unisexImg from "../images/unisex-glasses.jpg";

const sizeData = [
  {
    category: "Men",
    img: menImg,
    sizes: [
      { size: "Small", width: "125-135mm", bridge: "18-20mm", temple: "135-140mm" },
      { size: "Medium", width: "136-145mm", bridge: "19-21mm", temple: "140-145mm" },
      { size: "Large", width: "146-155mm", bridge: "20-22mm", temple: "145-150mm" },
    ],
  },
  {
    category: "Women",
    img: womenImg,
    sizes: [
      { size: "Small", width: "120-130mm", bridge: "17-19mm", temple: "130-135mm" },
      { size: "Medium", width: "131-140mm", bridge: "18-20mm", temple: "135-140mm" },
      { size: "Large", width: "141-150mm", bridge: "19-21mm", temple: "140-145mm" },
    ],
  },
  {
    category: "Kids",
    img: kidsImg,
    sizes: [
      { size: "Toddler", width: "100-110mm", bridge: "14-16mm", temple: "110-115mm" },
      { size: "Junior", width: "111-120mm", bridge: "15-17mm", temple: "115-120mm" },
      { size: "Pre-Teen", width: "121-130mm", bridge: "16-18mm", temple: "120-125mm" },
    ],
  },
  {
    category: "Unisex",
    img: unisexImg,
    sizes: [
      { size: "Standard", width: "130-145mm", bridge: "18-20mm", temple: "135-145mm" },
    ],
  },
];

const SizeGuide = () => {
  return (
  <div>
      <div className="sg-container">
      <header className="sg-header">
        <h1>Eyedeology Size Guide</h1>
        <p>Find your perfect eyewear fit for Men, Women, Kids, and Unisex styles.</p>
      </header>

      <div className="sg-grid">
        {sizeData.map((section, index) => (
          <div key={index} className="sg-section">
            <div className="sg-image">
              <img src={section.img} alt={`${section.category} glasses`} />
            </div>
            <div className="sg-info">
              <h2>{section.category}</h2>
              <table>
                <thead>
                  <tr>
                    <th>Size</th>
                    <th>Width</th>
                    <th>Bridge</th>
                    <th>Temple</th>
                  </tr>
                </thead>
                <tbody>
                  {section.sizes.map((size, idx) => (
                    <tr key={idx}>
                      <td>{size.size}</td>
                      <td>{size.width}</td>
                      <td>{size.bridge}</td>
                      <td>{size.temple}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

    
    </div>  <Footer />
  </div>
  );
};

export default SizeGuide;
