// ContactUs.js
import React from 'react';
import Navbar from "../Components/Navbar";
import axios from "axios";
import Photo from "../Components/aaroth.jpg";
import photo from "../Components/crieya.png";
import logo from "../Components/logo.png";

function ContactUs() {
  const handleFormSubmit = (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    if (name === "" || email === "" || phone === "" || message === "") {
      alert("All fields are mandatory");
      return;
    }

    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
      alert("Invalid email address");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      alert("Phone number must be exactly 10 digits");
      return;
    }

    axios
      .post("/api/contact", { name, email, phone, message })
      .then((response) => {
        console.log(response);
        alert("Message sent successfully");
      })
      .catch((error) => {
        console.error(error);
        alert("Error sending message");
      });
  };

  return (
    <>
      <Navbar />
      <div className="contact-container">
        <div className="contact-box">
          <div className="contact-left">
            <div className="logo-left">
              <img src={logo} alt="Logo" className='navbar-logo' />
            </div>
            <div className="map">
              <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d7567.611202693209!2d74.01714874207009!3d18.492462730382385!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1smit%20adt%20university!5e0!3m2!1sen!2sin!4v1722596856094!5m2!1sen!2sin"
                width="100%"
                height="250"
                style={{ border: '2px solid #ddd' }} // Add a border
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <div className="logo-right">
              <img src={photo} alt="Logo" />
            </div>
            <div className="contact-info">
              <h6 className="mb-0">MIT ADT University,Rajbaug Campus</h6>
              <p className="mb-0">IT building, South Block 3rd Floor</p>
              <p className="mb-0">CRiEYA Office, Innovation Centre</p>
              <h6 className="mb-0">Contact No: <a href="tel:+912345678900">+91 234 567 8900</a></h6>
              <h6>Email: <a href="mailto:services@my-aaroth.com">services@my-aaroth.com</a></h6>
            </div>
          </div>
          <div className="contact-right">
            <h2>Contact Us</h2>
            <form onSubmit={handleFormSubmit}>
              <label htmlFor="name">Name:</label>
              <input type="text" id="name" name="name" required />
              <label htmlFor="email">Email:</label>
              <input type="email" id="email" name="email" required />
              <label htmlFor="phone">Phone:</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                pattern="\d{10}"
                title="Phone number must be exactly 10 digits"
                required
              />
              <label htmlFor="message">Message:</label>
              <textarea id="message" name="message" required />
              <input type="submit" value="SUBMIT" />
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default ContactUs;
