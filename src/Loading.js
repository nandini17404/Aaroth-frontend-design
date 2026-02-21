import React from "react";
import "./Loading.css"; // Import the CSS for styling
import './index.css';


const Loading = () => {
  return (
    <div className="loading-container">
      <img src={require("./loading.jpeg")} alt="Loading" className="loading-icon" />
      <div className="loading-text">Please wait, the page is loading</div>
      <div className="loading-dots">
        <span>.</span>
        <span>.</span>
        <span>.</span>
      </div>
    </div>
  );
};

export default Loading;
