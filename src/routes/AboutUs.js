import React, { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import Carousel from 'react-bootstrap/Carousel';
import 'bootstrap/dist/css/bootstrap.min.css';
import FirstImg from "../Components/tag.jpg";
import SecondImg from "../Components/tag1.jpg";
import ThirdImg from "../Components/yoga.jpg";
import newlogo from "../Components/MITADTmit.png";
import Logo from "../Components/crieya.png";
import TeamPhoto from "../Components/santosh.jpg";
import m1 from "../Components/mohan.jpg";
import m2 from "../Components/surya.jpg";
import m3 from "../Components/pr.jpg";
import m4 from "../Components/shripad.jpg";
import m5 from "../Components/swaritt.jpg";
import m6 from "../Components/j.jpg";
import m7 from "../Components/nandini.jpg";
import m8 from "../Components/mrunal.jpg";
import m9 from "../Components/hitansh.jpg";
import speciallogo from "../Components/iod.png";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGears, faBuildingWheat, faShieldHalved, faBook, faScrewdriverWrench, faStethoscope, faSeedling, faPhotoFilm, faLeaf, faTruck, faLightbulb } from '@fortawesome/free-solid-svg-icons';
import "./AboutUs.css";

function AboutUs() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);
  

  return (
    <>
      <Navbar />
      <div className={`content-container ${showContent ? "show" : ""}`}>
        
        <div className="about-us-header">
          <h2>About Us</h2>
        </div>

        <Carousel>
          <Carousel.Item interval={1500}>
            <img className="d-block w-100" src={FirstImg} alt="Image One" />
            <Carousel.Caption></Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item interval={500}>
            <img className="d-block w-100" src={SecondImg} alt="Image Two" />
            <Carousel.Caption></Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item interval={500}>
            <img className="d-block w-100" src={ThirdImg} alt="Image Three" />
            <Carousel.Caption></Carousel.Caption>
          </Carousel.Item>
        </Carousel>

        <div className="new-section">
          <img className="newlogo" src={newlogo} alt="Company Logo" />
          <h2>OVERVIEW</h2>
          <p>MIT Art Design and Technology University has been making concerted efforts for taking a leap towards the world class education. It is amongst the leading Government recognized Private University within the ambit of the renowned MIT Group of Institutions, Pune. MIT ADT University is a multi-disciplinary university which is famous for its sprawling lush green campus of 125 acres and picturesque location, spanning over the large area of 125 acres. University is the manifestation of the serenity of Mother Nature and aesthetically built on the banks of Mula-Mutha river.

The University is driven by the vision of delivering the world – class value-based education and Holistic development of the student’s personality, enabling them to transform themselves into a Future Global Leaders.</p>
        </div>

        <div className="new-sectionn">
          <img className="logo" src={Logo} alt="Crieya Logo" />
          <h2>CORE OBJECTIVES</h2>       
        </div>
        <div className="left-section">
          <div className="pencil-shape">
            <p>To enable translation of an innovative idea to be a prototype & leading to promising innovations.</p>
          </div>
          <div className="pencil-shape1">
            <p>To provide a platform to faster experimentation & modify approaches in the idea to market journey.</p>
          </div>
          <div className="pencil-shape2">
            <p>To generate innovative solutions relevant to the global & local problem.</p>
          </div>
          <div className="pencil-shape3">
            <p>To attract a large number of MITADT students who demonstrate a problem-solving zeal & abilities to work on their new technology/ knowledge/ innovation based start-ups.</p>
          </div>
          <div className="pencil-shape4">
            <p>To enhance the pre-incubation pipeline & incubation projects in terms of quality POCs to nurture as incubator.</p>
          </div>
          <div className="pencil-shape5">
            <p>To build a vibrant innovation ecosystem across university by establishing prototype & innovation labs & a network between innovators, academia, mentors, industry, incubators & foundations.</p>
          </div>
        </div>
        
        <div className="icon-container">
          <div className="left-icons">
            <div className="icon-with-text">
              <FontAwesomeIcon icon={faGears} size="2x" />
              <span>Advance Materials & Infrastructure</span>
            </div>
            <div className="icon-with-text">
              <FontAwesomeIcon icon={faBuildingWheat} size="2x" />
              <span>Agriculture & Food Technology</span>
            </div>
            <div className="icon-with-text">
              <FontAwesomeIcon icon={faShieldHalved} size="2x" />
              <span>Defence,Space & Security</span>
            </div>
            <div className="icon-with-text">
              <FontAwesomeIcon icon={faBook} size="2x" />
              <span>Education & Buisness Excellence</span>
            </div>
            <div className="icon-with-text">
              <FontAwesomeIcon icon={faLightbulb} size="2x" />
              <span>Energy & Sustainability</span>
            </div>
          </div>

          <div className="right-icons">
            <div className="icon-with-text">
              <FontAwesomeIcon icon={faStethoscope} size="2x" />
              <span>Healthcare Technologies & Medical Devices</span>
            </div>
            <div className="icon-with-text">
              <FontAwesomeIcon icon={faScrewdriverWrench} size="2x" />
              <span>Manufacturing & Industry 4.0</span>
            </div>
            <div className="icon-with-text">
              <FontAwesomeIcon icon={faPhotoFilm} size="2x" />
              <span>Media & Entertainment</span>
            </div>
            <div className="icon-with-text">
              <FontAwesomeIcon icon={faLeaf} size="2x" />
              <span>Sustainable Design & Habitat</span>
            </div>
            <div className="icon-with-text">
              <FontAwesomeIcon icon={faTruck} size="2x" />
              <span>Transport & Mobility</span>
            </div>
          </div>
        </div>
        
        <div className="meet-our-team">
          <h2>Project In-Charge</h2>
          <div className="team-content">
            <div className="team-photo-box">
              <div className="team-photo">
                <img src={TeamPhoto} alt="Team" />
                <p>Dr. Santosh A. Darade</p>
              </div>
            </div>
            <div className="team-info-box">
              <div className="team-description">
                <h4>COO (Chief Operating Officer) at CRiEYA:</h4>
                <p>As a Project In-Charge (PI) Mr. Darade had envisioned this idea of developing a BMI machine and fat analyser with integrated android application which can support customer data and service management. This was based on his extensive experience and interaction with the wellness coach community and understanding the market requirement for such a solution. </p>
                <p>“aaroth” is his brainchild, created to service this market segment. With the help of Industry experts and an enthusiastic project team, the design of the new Body Composition Analyser code named “arbaWCE101” was created. This brought forth an advanced, robust, efficient, personalised, and mobile device with application to serve its tagline “tracking health Inside-Out” even at remote locations.</p>
              </div>
            </div>
          </div>
          <div className="alternating-team">
          <h2>Project Team</h2>

 
    <div className="team-member left">
      <img src={m3} alt="Team Member 3" />
      <div className="box box-left">
  <p>Pranav grew in as a project manager as the team started to grow and as more skill sets were added to the project. His core areas have been to understand, install, integrate, and test all the electronic components and automation needed for this device, support the other team members with IOT activities and pruned his designing skills to 3D print key components and sensors needed in the device. 
  </p>
  <p>Coming from the 3rd year SOE–ECE batch, Pranav was the first member to be onboarded in the project. He came in with a keen interest to understand the project vision first and the challenges it provided. The idea of working on a new device that is built ground up and walking into the unknown excited him. </p>

        <h3>Pranav Raghunath</h3>
      </div>
  </div>
  <div className="team-member right">
    <img src={m4} alt="Team Member 4" />
    <div className="box box-right1">
      <p>Coming from the 4th year SOC batch, Shripad comes into the team with hands-on experience in data security and cyber-crime concepts. He has been instrumental in understanding the gathering, storing and usage of health information data sets in compliance to IT Act 2000, Disha Act 2018, DPB 2021, HDMP 2022, DPDP 2023.Shripad is also in charge for the development of Android Application and Server Management.</p>
      <h3>Shripad Punde</h3>
    </div>
  </div>
  <div className="team-member left">
    <img src={m5} alt="Team Member 5" />
    <div className="box box-left2">
    <p>Coming from the 3rd year SOE–IT batch, Swarit comes into the team to develop and establish the backend infrastructure that supports the flow of data both ways, between the device, server, and the frontend applications. The infrastructure is essential to support the continuum of the service delivery to the users and the backend research team.Swarit, is also instrumental in designing and functioning of the touch screen display of the device.</p>
    <h3>Swarit Omi Upadhyay</h3>
    </div>
  </div>
  <div className="team-member right">
    <img src={m6} alt="Team Member 6" />
    <div className="box box-right3">
      <p>Coming from the 2nd year SOC batch, Jay comes into the team to support the development of the backend infrastructure with a special focus on GUI development for the touch screen display, development of the query management module to support research and analytics.      Being an athlete himself, Jay’s role further extends in the field testing with a specific focus on studying sports personnel and their physiology using the device and build specific analytical models.
      </p>
      <h3>Jay Akhilesh Gupta</h3>
    </div>
  </div>
  <div className="team-member left">
    <img src={m7} alt="Team Member 7" />
    <div className="box box-left3">
    <p>Coming from the 2nd year SOC batch, Nandini comes into the team to design and develop the front-end web application. Nandini has been accountable to understand and deliver on the customer expectations on the brand philosophy, product highlights, themes, colors, and its presentation.</p>
    <h3>Nandini Sandip Gupta</h3>
    </div>
  </div>
  <div className="team-member right">
    <img src={m8} alt="Team Member 8" />
    <div className="box box-right4">
    <p>Coming from the 3rd year MITCOM - BBA (International Business) batch, Mrunal comes into the team to as the data analyst. Her role is critical to analyse the big data and support the research activities by presenting the data patterns across different norm groups. Mrunal’s role is also designed to create case scenarios and comparator groups and initiate new research study possibilities. </p>      
      <h3>Mrunal Shinde</h3>
    </div>
  </div>
  <div className="team-member left">
    <img src={m9} alt="Team Member 9" />
    <div className="box box-left4">
      <p>Coming from the 2nd year SOC batch, Hitansh comes into the team to coordinate the closure of activities, product fabrication, audio and video files, finishing and branding. His efficient handling and quick actions have been very vital during assembly and closure of the project. </p>
      <h3>Hitansh Bharat Oswal</h3>

    </div>
  </div>
  <img src={m1} alt="Team Member 1" className="m1-image" />
  <img src={m2} alt="Team Member 2" className="m2-image" />


  <div className="team-member1">
    <div className="box box-left1">
      <p>Mohanakrishna Kalahasthi and Suryakant Suryavanshi from “atah research” a division of Insait Services brought in their experience and knowledge of medical equipment, sports & wellness, business & product development, and supply chain management to structure the product and the science involved in its functioning. The key contribution to the success comes from their mentoring and building the market ready prototype of the product.</p>
      <h3>Industry Mentor</h3>
      <h4>INSAIT SERVICES- "atah research"</h4>
    </div>
  </div>
  <div className="blocks-line">
          {Array.from({ length: 19 }).map((_, index) => (
            <div key={index} className="block"></div>
          ))}
  </div>

  <div className="special-thanks-container">
  <h2>Special Thanks</h2>
  <p>We extend our sincere gratitude to all for their invaluable guidance and support that was instrumental in success of this project.</p>

  <div className="special-thanks-content">
    <div className="left-point">
      <p><b>MIT School of Computing, MITCOM, and</b> </p>
      <p><b> the MIT School of Engineering</b></p>
    </div>

    <div className="middle-point">
      <img src={speciallogo} alt="Logo" /> {/* Replace with actual logo path */}
      <p><b>1. Dr. Nachiket Kiran Thakur and his team</b><i> (Director of IOD)</i></p>
      <p><b>2. Mr Suryanarayan Subbarao Rao and his team</b></p>
    </div>

    <div className="right-point">
      <p><b>Prof Rajkumar Patil</b><i>(Faculty)</i></p>
    </div>
  </div>

  <div className="line-separator"></div> {/* Line below Special Thanks */}
</div>

  </div>
        </div>
      </div>
    </>
  );
}

export default AboutUs;
