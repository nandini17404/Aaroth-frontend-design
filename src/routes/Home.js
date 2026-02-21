import React from "react";
import "bootstrap/dist/css/bootstrap.css";
import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import image1 from "../Components/yoga.jpg"; // Replace with your image path
import image2 from "../Components/weight.jpg"; // Replace with your image path
import image3 from "../Components/tag.jpg"; // Replace with your image path

function Home() {
  return (
    <div className="HomeBg">
      <Navbar />
      <Hero />

      <div className="conr">
        {/* Heading Above the Boxes */}
        <h2 className="text-center mb-4">Aaroth's philosophy</h2>
      </div>

          <div className="card h-100 d-flex flex-md-row">
            <div className="col-md-4">
              <img src={image1} alt="Image 1" className="img-fluid" />
            </div>
            <div className="col-md-8">
              <div className="card-body">
                <blockquote className="blockquote mb-0">
                  <p>"By focusing on 'aarogya' (health) and advanced technology, aaroth aims to deliver comprehensive and personalized health insights through inhouse research & development across ethnic groups to improve overall wellness."</p>
                </blockquote>
              </div>
            </div>
          </div>

          <div className="card h-100 d-flex flex-md-row">
            <div className="col-md-8-mid">
              <div className="card-body">
                <blockquote className="blockquote mb-0">
                  <p>"It aims to enhance health monitoring through advanced impedance-based body composition measurement integrated with pulse-oximeter, temperature, weight & height measuring sensors."</p>
                </blockquote>
              </div>
            </div>
            <div className="col-md-4">
              <img src={image2} alt="Image 2" className="img-fluid" />
            </div>
          </div>

          <div className="card h-100 d-flex flex-md-row">
            <div className="col-md-4">
              <img src={image3} alt="Image 3" className="img-fluid" />
            </div>
            <div className="col-md-8">
              <div className="card-body">
                <blockquote className="blockquote mb-0">
                  <p>"aaroth's innovative approach supports better health management & decision-making across various settings, including hospitals, gyms, schools, & any other group settings especially semi-urban & rural areas."</p>
                </blockquote>
              </div>
            </div>
          </div>
      
    </div>
  );
}

export default Home;
