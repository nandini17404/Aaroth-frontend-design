// ImageSlider.js
import React, { useState, useEffect } from "react";
import "./ImageSlider.css"; // Add your CSS styles here

const images = [
  { src: require("../Components/cc.jpeg"), alt: "First Image" },
  { src: require("../Components/ccc.jpeg"), alt: "Second Image" },



  { src: require("../Components/crieya1.jpeg"), alt: "Third Image" }
];

const ImageSlider = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const intervalId = setInterval(nextSlide, 3000); // Change slide every 3 seconds
    return () => clearInterval(intervalId); // Cleanup interval on component unmount
  }, []);

  return (
    <div className="slider">
      <button className="slider-button prev" onClick={prevSlide}>‹</button>
      <img src={images[current].src} alt={images[current].alt} className="slider-image" />
      <button className="slider-button next" onClick={nextSlide}>›</button>
    </div>
  );
};

export default ImageSlider;
