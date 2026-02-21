import React, { useState } from 'react';
import './ProductStyle.css';
import prodiimg from "../assets/product.png";
import Accordion from './Accordion'; // Assuming you have an Accordion component
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDisplay, faDroplet,faLock, faMemory, faChartBar, faUsers, faGlobe,faUserDoctor, faHeart, faBook } from '@fortawesome/free-solid-svg-icons';

const Product = () => {
  const [activeCircle, setActiveCircle] = useState(0);
  const [rotation, setRotation] = useState(0); // State to track rotation angle

  const circleInfo = [
    { description: "Robust and seamless function which includes offline features in android application while filling the form.", icon: faDisplay },
    { description: "Portable and foldable design, upto 12kgs which makes our machine convenient to carry and easy to operate.", icon: faDroplet },
    { description: "Enable secure storage and retrieval of health data through the mobile/tablet application.", icon:faMemory },
    { description: "User with personalized features such as language translation, voice support and color themes in both web and android application.", icon: faGlobe },
    { description: "Fast and efficient system to deliver reports in less than 20s from the time of measurement without any manual interupption or delay.", icon: faUsers },
    { description: "Provide users with personalized health recommendations based on their BMI and BCA calculation results.", icon: faUserDoctor },
    { description: "It ensures more accurate and precise measurements of height, weight, BMI and BCA calculations.", icon: faHeart },
    { description: "Body Height measurement is done using Ultrasonic Sensor based handheld wired device.", icon: faBook },
  ];

  const circleColors = ['rgb(0 157 77)', '#003366', 'rgb(65 21 233)', '#cc0066', '#660066', '#404040', '#006669', 'rgb(220 0 0 / 72%)'];
  const infoBoxColors = ['rgb(0 157 77 / 53%)', 'rgb(8 62 115 / 66%)', 'rgb(65 21 233 / 62%)', 'rgb(204 0 102 / 53%)', 'rgb(102 0 102 / 53%)', 'rgb(64 64 64 / 70%)', 'rgb(7 90 93 / 67%)', 'rgb(220 0 0 / 48%)'];

  const handleCircleClick = (index) => {
    if (index === activeCircle) return; // Prevent rotation if clicking on the same circle

    // Calculate rotation angle needed to bring the clicked circle to the center
    let newRotation;
    const totalCircles = circleInfo.length;
    const anglePerCircle = 360 / totalCircles;
    const currentCirclePosition = (activeCircle * anglePerCircle) % 360;
    const targetCirclePosition = (index * anglePerCircle) % 360;

    // Calculate minimal rotation needed to bring the target circle into view
    let clockwiseRotation = (targetCirclePosition - currentCirclePosition + 360) % 360;
    let anticlockwiseRotation = (currentCirclePosition - targetCirclePosition + 360) % 360;

    if (clockwiseRotation <= anticlockwiseRotation) {
      newRotation = (rotation - clockwiseRotation) % 360;
    } else {
      newRotation = (rotation + anticlockwiseRotation) % 360;
    }

    setRotation(newRotation);
    setActiveCircle(index);
  };

  return (
    <div className="product-container">
      <div className="carousel-wrapper">
        <div className="carousel-container">
          <div className="product-image">
            <img src={prodiimg} alt="Product" className="product-image" />
          </div>
          <div className="circle-container" style={{ transform: `rotate(${rotation}deg)` }}>
            {circleInfo.map((circle, index) => (
              <div
                key={index}
                className={`circle circle-${index + 1} ${activeCircle === index ? 'active' : ''}`}
                style={{ backgroundColor: circleColors[index] }}
                onClick={() => handleCircleClick(index)}
              >
                <FontAwesomeIcon icon={circle.icon} size="2x" />
                {circle.title}
              </div>
            ))}
          </div>
        </div>
        <div className="info-box" style={{ backgroundColor: infoBoxColors[activeCircle] }}>
          {activeCircle !== null && (
            <div className="info-content">
              <h3>{circleInfo[activeCircle].title}</h3>
              <p>{circleInfo[activeCircle].description}</p>
            </div>
          )}
        </div>
      </div>

      <div id="technical-specifications" className="technical-specifications">
        <h2 className="spec-heading">Technical Specifications</h2>
        <table className="spec-table">
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>MODE</td>
              <td>Measurement through Bio Medical Impedance method using 8 electrodes, weigh scale, height sensor, anthropometric information like age and gender. Separate sensors for Pulse Oximetry and Temperature measurement and GPS module.</td>
            </tr>
            <tr>
              <td>MATERIAL</td>
              <td>MS Steel Frame, Plastic, Stainless Steel Electrodes, MDF Panels, Connecting Cables.</td>
            </tr>
            <tr>
              <td>MEASUREMENT RANGES</td>
              <td>Up to 7 Feet, Weight Range: 200 Kgs, Impedance Measurement: 20Khz & 100Khz.</td>
            </tr>
            <tr>
              <td>CONNECTIVITY</td>
              <td>Screen connectivity and IOT through Raspberry Pi, TX2&RX2 Pins, Degus Software and PDF Generator.</td>
            </tr>
            <tr>
              <td>BACKLIGHT LCD DISPLAY</td>
              <td>7 inch LCD Touch Screen.</td>
            </tr>
            <tr>
              <td>DIMENSIONS</td>
              <td>Standing Position: Length 670mm X Breadth 430mm X Height 1180mm. Closed Position: Length 1070mm X Breadth 430mm X Height 220mm.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="dotted-background">
        <h2 className="accordion-heading">FAQs</h2>
        <Accordion />
      </div>
    </div>
  );
};

export default Product;
