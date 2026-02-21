import React, { useState, useEffect } from "react";
import Home from "./routes/Home";
import AboutUs from "./routes/AboutUs";
import Product from "./routes/Product";
import UserService from "./routes/UserService";
import ContactUs from "./routes/ContactUs";
import Footer from "./Components/Footer";

import Navbar from "./Components/Navbar";
import LoadingImage from "./Components/laoding.jpeg"; // Import the loading image
import "./Components/AppStyle.css"; // Ensure you are importing the CSS for styling

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate a delay to demonstrate the loading state
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // Adjust the delay as needed

    return () => clearTimeout(timer); // Cleanup the timer on component unmount
  }, []);

  if (loading) {
    // Display the loading image while the app is loading
    return (
      <div className="loading-container">
        <img src={LoadingImage} alt="Loading..." className="loading-image" />
        <div className="loading-text">Please wait, the page is loading</div>
        <div className="loading-dots">
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <Navbar />
      <div>
        <section id="home">
          <Home />
        </section>
        <section id="aboutus">
          <AboutUs />
        </section>
        <section id="product">
          <Product />
        </section>
        <section id="userservice">
          <UserService />
        </section>
        <section id="contactus">
          <ContactUs />
        </section>
      </div>
      <Footer />
    </div>
  );
}

export default App;
