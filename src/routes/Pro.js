import React, { useEffect, useRef, useState } from "react";
import Navbar from "../Components/Navbar";
import ProductStyle from "../Components/ProductStyle.css";
import prodimg from "../Components/gymm.jpg";
import prodiimg from "../assets/product.png";
import galleryImg1 from "../Components/cc.jpeg";
import galleryImg2 from "../Components/ccc.jpeg";
import galleryImg3 from "../Components/bmi.png";
import { FaVoteYea, FaJsfiddle, FaPaintBrush } from "react-icons/fa";
import { MdSecurity, MdOutlineSendToMobile } from "react-icons/md";
import { IoNewspaperSharp } from "react-icons/io5";
import Accordion from "../Components/Accordion";

function Product() {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100); // Adjust delay as needed

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isVisible) {
      // Trigger re-render to apply animation
      containerRef.current.classList.remove('floatIn');
      void containerRef.current.offsetWidth; // Trigger a reflow
      containerRef.current.classList.add('floatIn');
    }
  }, [isVisible]);

  return (
    <>
      <Navbar />
      <div className="header-image">
        <img src={prodimg} alt="Product" className="transparent-image" />
        <img src={prodiimg} alt="Product" className="image" />
      </div>
      <div className={`features ${isVisible ? 'floatIn' : ''}`}>
        <h2 className="heading">WHY OUR PRODUCT IS DIFFERENT?</h2>
        <div className={`prod_double_slid ${isVisible ? 'floatIn' : ''}`}>
          <div ref={containerRef} className="box-container">
            <div className="box">
              <FaVoteYea size={40} color="rgb(30,123,123)" className="box-icon" />
              <div className="box-content">
                Robust and seamless function which includes offline features in android application while filling the form.
                <div className="dots">
                  <div className="dot"></div>
                  <div className="dot"></div>
                  <div className="dot"></div>
                </div>
              </div>
            </div>
            <div className="box">
              <FaJsfiddle size={40} color="rgb(30,123,123)" className="box-icon" />
              <div className="box-content">
                Portable and foldable which makes our machine convenient to carry and easy to operate. 
                <div className="dots">
                  <div className="dot"></div>
                  <div className="dot"></div>
                  <div className="dot"></div>
                </div>
              </div>
            </div>
            <div className="box">
              <MdSecurity size={40} color="rgb(30,123,123)" className="box-icon" />
              <div className="box-content">
                Enable secure storage and retrieval of health data through the mobile/tablet application. 
                <div className="dots">
                  <div className="dot"></div>
                  <div className="dot"></div>
                  <div className="dot"></div>
                </div>
              </div>
            </div>
            <div className="box">
              <FaPaintBrush size={40} color="rgb(30,123,123)" className="box-icon" />
              <div className="box-content">
                User with personalized features such as language translation, customizable color, adjustable screen scale, etc.
                <div className="dots">
                  <div className="dot"></div>
                  <div className="dot"></div>
                  <div className="dot"></div>
                </div>
              </div>
            </div>
            <div className="box">
              <MdOutlineSendToMobile size={40} color="rgb(30,123,123)" className="box-icon" />
              <div className="box-content">
                It is a user-friendly mobile and tablet application and affordable.
                <div className="dots">
                  <div className="dot"></div>
                  <div className="dot"></div>
                  <div className="dot"></div>
                </div>
              </div>
            </div>
            <div className="box"> 
              <IoNewspaperSharp size={40} color="rgb(30,123,123)" className="box-icon" />
              <div className="box-content">
                Provide users with personalized health recommendations based on their BMI and BCA calculation results.
                <div className="dots">
                  <div className="dot"></div>
                  <div className="dot"></div>
                  <div className="dot"></div>
                </div>            
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="technical-specifications">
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
              <td>Measurement through Bio Medical Impedance method using 8 electrodes, weigh scale, 
height sensor, anthropometric information like age and gender. Separate sensors for Pulse Oximetry 
and Temperature measurement and GPS module.</td>
            </tr>
            <tr>
              <td>MATERIAL</td>
              <td>MS Steel Frame, Plastic, Stainless Steel Electrodes, MDF Panels, Connecting Cables.</td>
            </tr>
            <tr>
              <td>MEASUREMENT RANGES</td>
              <td>Up to 7 Feet, Weight Range: 200 Kgs, Impedance 
              Measurement: 20Khz & 100Khz </td>
            </tr>
            <tr>
              <td>CONNECTIVITY</td>
              <td> Screen connectivity and IOT through Raspberry Pi, TX2&RX2 Pins, Degus Software 
              and PDF Generator. </td>
            </tr>
            <tr>
              <td>BACKLIGHT LCD DISPLAY</td>
              <td>7inch LCD Touch Screen </td>
            </tr>
            <tr>
              <td>DIMENSIONS</td>
              <td>Standing Position: Length 670mm X Breadth 430mm X Height 1180mm 
              Closed Position: Length 1070mm X Breadth 430mm X Height 220mm </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="dotted-background">
        <h2 className="accordion-heading">FAQs</h2>
        <Accordion />
      </div>
    </>
  );
}

export default Product;
