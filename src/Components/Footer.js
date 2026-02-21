import React from "react";
import './Footer.css';  // Import the CSS file
import logo from './logo.png'; // Ensure you have a logo image in the correct path
import { Row, Col, Stack } from "react-bootstrap";

function Footer() {
  return (
     <footer className="footer mt-auto">
      
      <Row className="align-items-center no-gutters">
        {/* Logo Section */}
        < div className="logoo">
    <Col md={3} className="logo-col">
    <img src={logo} alt="Company Logo" className="logo" />
    </Col>
   </div>
        {/* Links Section */}
        <Col md={9}>
          <Row>
            <Col md={6} className="link-column">
              <ul>
                <li><a href="/Warranty">Warranty</a></li>
                <li><a href="/Returns">Returns</a></li>
                <li><a href="/Services">Services</a></li>
              </ul>
            </Col>
            <Col md={6} className="link-column1">
              <ul>
                <li><a href="/Privacy Policy">Privacy Policy</a></li>
                <li><a href="/Terms of Service">Terms of Service</a></li>
              </ul>
            </Col>
          </Row>
        </Col>
      </Row>

      <Row className="mt-3">
        <Col className="text-center">
          <Stack className="align-items-center">
            <p>©2024 MIT-ADT University, All rights reserved.</p>
          </Stack>
        </Col>
      </Row>
    </footer>
  );
}

export default Footer;
