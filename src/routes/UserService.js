import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../Components/Navbar";
import "./UserService.css";
import "../routes/index.css";
import axios from "axios";
import { Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import Autocomplete from 'react-google-autocomplete';
const formData = {
  dob: "2000-01-01",
  // other fields...
};
const handleChange = (event) => {
  const { name, value } = event.target;
  console.log(`Field Name: ${name}, Value: ${value}`); // Check what is logged
  setFormData((prevData) => ({
    ...prevData,
    [name]: value,
  }));
};

function UserService() {
  const [selectedService, setSelectedService] = useState("");
  const [selectedGender, setSelectedGender] = useState("");
  const [selectedDiet, setSelectedDiet] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    dob: "",
    firstName: "",
    middleName: "",
    lastName: "",
    gender: "",
    motherTongue: "",
    preferredLanguage: "",
    nationality: "",
    diet: "",
    city: "",
    district: "",
    state: "",
    streetName: "",
    areaLocation: "",
    phoneType: "",
    guardianFirstName: "",
    guardianMiddleName: "",
    guardianLastName: "",
    guardianPhoneNumber: "",
  });

  const [reportPhoneNumber, setReportPhoneNumber] = useState("");
  const [updateData, setUpdateData] = useState({
    uuid: "",
    name: "",
    phoneNumber: "",
    diet: "",
  });
  const [loading, setLoading] = useState(false);

  const handleGenderChange = (gender) => setSelectedGender(gender);
  const handleDietChange = (diet) => {
    setSelectedDiet(diet);
    setUpdateData({ ...updateData, diet: diet });
  };

  const handleChange = (e/*: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>*/) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleReportChange = (e/*: React.ChangeEvent<HTMLInputElement>*/) => {
    setReportPhoneNumber(e.target.value);
  };

  const handleUpdateChange = (e/*: React.ChangeEvent<HTMLInputElement>*/) => {
    setUpdateData({ ...updateData, [e.target.name]: e.target.value });
  };

  const handlePlaceSelected = (place/*: google.maps.places.PlaceResult*/) => {
    const addressComponents = place.address_components || [];
    let city = '';
    let district = '';
    let state = '';

    addressComponents.forEach((component) => {
      const types = component.types;

      if (types.includes('locality')) {
        city = component.long_name;
      }

      if (types.includes('administrative_area_level_2')) {
        district = component.long_name;
      }

      if (types.includes('administrative_area_level_1')) {
        state = component.long_name;
      }
    });

    setFormData(prevData => ({
      ...prevData,
      city,
      district,
      state,
    }));
  };

  const handleSubmit = async () => {
    try {
      const response = await axios.post("/register", formData);
      alert(response.data.message);
    } catch (error) {
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'An unknown error occurred';
      
      console.error('Registration error:', errorMessage);
      
      const responseMessage = error && 
        'response' in error && 
        error.response?.data?.message;
      
      alert(responseMessage || errorMessage);
    }
  };

  const handleDownloadReport = async () => {
    if (!reportPhoneNumber) {
      alert("Please enter a phone number.");
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post(
        "/generate_report",
        { phoneNumber: reportPhoneNumber },
        { responseType: 'blob' }
      );
      const url = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${reportPhoneNumber}_latest_report.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      alert("Error generating report. Please check the phone number.");
    } finally {
      setLoading(false);
    }
  };

  const handleCustomerDataUpdate = async () => {
    const { uuid, name, phoneNumber, diet } = updateData;
    if (!uuid) {
      alert("Please enter the customer UUID.");
      return;
    }
    try {
      const response = await axios.post("/update_customer", { uuid, name, phoneNumber, diet });
      alert(response.data.message);
    } catch (error) {
      alert(error.response?.data?.message || "An error occurred");
    }
  };

  return (
    <>
      <Navbar />
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="user-service-container"
      >
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="services-list"
        >
          <h2>Services</h2>
          <ul>
            {[
              ["deviceRegistration", "Device Registration Request"],
              ["pinReset", "Device Login Pin Reset"],
              ["dataUpdation", "User Data Updation"],
              ["customerRegistration", "Customer Registration"],
              ["customerDataUpdation", "Customer Data Updation"],
              ["deactivation", "Customer ID Deactivation Request"],
              ["generateReport", "Generate and Download Customer Report"],
              ["recordedReports", "Reports Recorded"]
            ].map(([value, text]) => (
              <motion.li
                key={value}
                whileHover={{ scale: 1.02, backgroundColor: "#165554", color: "#fff" }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedService(value)}
                className={selectedService === value ? "active" : ""}
              >
                {text}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div 
            key={selectedService}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="service-details"
          >
            {selectedService === "deviceRegistration" && (
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                className="service-content"
              >
                <h2>Device Registration Request</h2>
                <input
                  className="input-field"
                  type="text"
                  placeholder="Device Model Number"
                />
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="submit-button"
                >
                  Submit
                </motion.button>
              </motion.div>
            )}

            {selectedService === "pinReset" && (
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                className="service-content"
              >
                <h2>Device Login Pin Reset</h2>
                <input
                  className="input-field"
                  type="text"
                  placeholder="Device Model ID"
                />
                <input 
                  className="input-field" 
                  type="text" 
                  placeholder="OTP" 
                />
                <label>Send OTP</label>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="submit-button"
                >
                  Submit
                </motion.button>
              </motion.div>
            )}

            {selectedService === "dataUpdation" && (
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                className="service-content"
              >
                <h2>User Data Updation</h2>
                <p>Work in progress</p>
              </motion.div>
            )}

            {selectedService === "customerRegistration" && (
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                className="customer-form"
              >
                <h2>Customer Registration</h2>
                <table className="customer-registration-table">
                  <tbody>
                    <tr>
                      <td><label>First Name:</label></td>
                      <td>
                        <input
                          className="input-field"
                          type="text"
                          placeholder="First Name"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                        />
                      </td>
                      <td><label>Middle Name (if any):</label></td>
                      <td>
                        <input
                          className="input-field"
                          type="text"
                          placeholder="Middle Name"
                          name="middleName"
                          value={formData.middleName}
                          onChange={handleChange}
                        />
                      </td>
                      <td><label>Last Name:</label></td>
                      <td>
                        <input
                          className="input-field"
                          type="text"
                          placeholder="Last Name"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                        />
                      </td>
                    </tr>
                    <tr>
                      <td><label>Date of Birth:</label></td>
                      <td>
                        <input
                          className="input-field"
                          type="date"
                          name="dob"
                          value={formData.dob}
                          onChange={handleChange}
                          required
                        />
                      </td>
                      <td><label>Gender:</label></td>
                      <td>
                        <select
                          className="input-field"
                          name="gender"
                          value={formData.gender}
                          onChange={handleChange}
                          required
                        >
                          <option value="" disabled>Select Gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Transgender">Transgender</option>
                          <option value="Non-Binary">Non-Binary</option>
                        </select>
                      </td>
                      <td><label>Mother Tongue:</label></td>
                      <td>
                        <select
                          className="input-field"
                          name="motherTongue"
                          value={formData.motherTongue}
                          onChange={handleChange}
                          required
                        >
                          <option value="" disabled>Select Mother Tongue</option>
                          <option value="Hindi">Hindi</option>
                          <option value="English">English</option>
                          <option value="Bengali">Bengali</option>
                          <option value="Telugu">Telugu</option>
                          <option value="Marathi">Marathi</option>
                          <option value="Tamil">Tamil</option>
                          <option value="Urdu">Urdu</option>
                          <option value="Gujarati">Gujarati</option>
                          <option value="Malayalam">Malayalam</option>
                          <option value="Kannada">Kannada</option>
                          <option value="Odia">Odia</option>
                          <option value="Punjabi">Punjabi</option>
                          <option value="Assamese">Assamese</option>
                          <option value="Maithili">Maithili</option>
                          <option value="Sanskrit">Sanskrit</option>
                        </select>
                      </td>
                    </tr>
                    {/* Add other form fields here */}
                  </tbody>
                </table>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="submit-button" 
                  onClick={handleSubmit}
                >
                  Submit
                </motion.button>
              </motion.div>
            )}

            {selectedService === "customerDataUpdation" && (
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                className="customer-form"
              >
                <h2>Customer Data Updation</h2>
                <input
                  className="input-field"
                  type="text"
                  placeholder="Customer UUID"
                  name="uuid"
                  value={updateData.uuid}
                  onChange={handleUpdateChange}
                  maxLength={10}
                />
                <input
                  className="input-field"
                  type="text"
                  placeholder="Name"
                  name="name"
                  value={updateData.name}
                  onChange={handleUpdateChange}
                />
                <input
                  className="input-field"
                  type="tel"
                  placeholder="Phone Number"
                  name="phoneNumber"
                  value={updateData.phoneNumber}
                  onChange={handleUpdateChange}
                  maxLength={10}
                />
                <div className="diet-selection">
                  {["Vegan", "Vegetarian", "Non-Vegetarian", "No Change"].map((diet) => (
                    <motion.button
                      key={diet}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`diet-button ${selectedDiet === diet ? "active" : ""}`}
                      onClick={() => handleDietChange(diet)}
                    >
                      {diet}
                    </motion.button>
                  ))}
                </div>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="submit-button" 
                  onClick={handleCustomerDataUpdate}
                >
                  Submit
                </motion.button>
              </motion.div>
            )}

            {selectedService === "deactivation" && (
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                className="service-content"
              >
                <h2>Customer ID Deactivation</h2>
                <input
                  className="input-field"
                  type="text"
                  placeholder="Customer UUID"
                  maxLength={10}
                />
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="submit-button"
                >
                  Submit
                </motion.button>
              </motion.div>
            )}

            {selectedService === "generateReport" && (
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                className="service-content"
              >
                <h2>Generate and Download Customer Report</h2>
                <input
                  className="input-field"
                  type="tel"
                  placeholder="Phone Number"
                  maxLength={10}
                  value={reportPhoneNumber}
                  onChange={handleReportChange}
                />
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="submit-button"
                  onClick={handleDownloadReport}
                  disabled={loading}
                >
                  {loading ? 'Generating...' : 'Download Latest Report'}
                </motion.button>
              </motion.div>
            )}

            {selectedService === "recordedReports" && (
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                className="service-content"
              >
                <h2>Reports Recorded</h2>
                <p>Reports visualization coming soon...</p>
              </motion.div>
            )}

            {selectedService === "" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="placeholder-text"
              >
                <h2>Please choose a service</h2>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </>
  );
}

export default UserService;

/*function UserService() {
  const [selectedService, setSelectedService] = useState("");
  const [selectedGender, setSelectedGender] = useState("");
  const [selectedDiet, setSelectedDiet] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    dob: "",
    firstName: "",
    middleName: "",
    lastName: "",
    gender: "",
    dob: "",
    motherTongue: "",
    preferredLanguage: "",
    nationality: "",
    diet: "",
    city: "",
    district: "",
    state: "",
    streetName: "",
    areaLocation: "",
    phoneType: "",
    guardianFirstName: "",
    guardianMiddleName: "",
    guardianLastName: "",
    guardianPhoneNumber: "",
  });

  const [reportPhoneNumber, setReportPhoneNumber] = useState("");
  const [updateData, setUpdateData] = useState({
    uuid: "",
    name: "",
    phoneNumber: "",
    diet: "",
  });
  const [loading, setLoading] = useState(false);

  const handleGenderChange = (gender) => setSelectedGender(gender);
  const handleDietChange = (diet) => {
  setSelectedDiet(diet);
  setUpdateData({ ...updateData, diet: diet });
};
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleReportChange = (e) => {
    setReportPhoneNumber(e.target.value);
  };

  const handleUpdateChange = (e) => {
    setUpdateData({ ...updateData, [e.target.name]: e.target.value });
  };
const handlePlaceSelected = (place) => {
  const addressComponents = place.address_components;

  let city = '';
  let district = '';
  let state = '';

  addressComponents.forEach((component) => {
    const types = component.types;

    if (types.includes('locality')) {
      city = component.long_name;
    }

    if (types.includes('administrative_area_level_2')) {
      district = component.long_name;
    }

    if (types.includes('administrative_area_level_1')) {
      state = component.long_name;
    }
  });

  setFormData((prevData) => ({
    ...prevData,
    city,
    district,
    state,
  }));
};

const handleSubmit = async () => {
  const data = { ...formData };
  try {
    const response = await axios.post("/register", data);
    alert(response.data.message);
  } catch (error) {
    console.error('Error details:', error);
    alert(error.response?.data?.message || `An error occurred: ${error.message}`);
  }
};

// Generate Report
const handleDownloadReport = async () => {
  if (!reportPhoneNumber) {
    alert("Please enter a phone number.");
    return;
  }
  setLoading(true);
  try {
    const response = await axios.post(
      "/generate_report",
      { phoneNumber: reportPhoneNumber },
      { responseType: 'blob' }
    );
    const url = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${reportPhoneNumber}_latest_report.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch (error) {
    alert("Error generating report. Please check the phone number.");
  } finally {
    setLoading(false);
  }
};

// Update Customer Data
const handleCustomerDataUpdate = async () => {
  const { uuid, name, phoneNumber, diet } = updateData;
  if (!uuid) {
    alert("Please enter the customer UUID.");
    return;
  }
  const data = { uuid, name, phoneNumber, diet };
  try {
    const response = await axios.post("/update_customer", data);
    alert(response.data.message);
  } catch (error) {
    alert(error.response?.data?.message || "An error occurred");
  }
};
  return (
    <>
      <Navbar />
      <div className="user-service-container">
        <div className="services-list">
          <h2>Services</h2>
          <ul>
            <li onClick={() => setSelectedService("deviceRegistration")}>
              Device Registration Request
            </li>
            <li onClick={() => setSelectedService("pinReset")}>
              Device Login Pin Reset
            </li>
            <li onClick={() => setSelectedService("dataUpdation")}>
              User Data Updation
            </li>
            <li onClick={() => setSelectedService("customerRegistration")}>
              Customer Registration
            </li>
            <li onClick={() => setSelectedService("customerDataUpdation")}>
              Customer Data Updation
            </li>
            <li onClick={() => setSelectedService("deactivation")}>
              Customer ID Deactivation Request
            </li>
            <li onClick={() => setSelectedService("generateReport")}>
              Generate and Download Customer Report
            </li>
            <li onClick={() => setSelectedService("recordedReports")}>
              Reports Recorded
            </li>
          </ul>
        </div>
        <div className="service-details">
          {selectedService === "deviceRegistration" && (
            <>
              <h2>Device Registration Request</h2>
              <input
                className="input-field"
                type="text"
                placeholder="Device Model Number"
              />
              <button className="submit-button">Submit</button>
            </>
          )}
          {selectedService === "pinReset" && (
            <>
              <h2>Device Login Pin Reset</h2>
              <input
                className="input-field"
                type="text"
                placeholder="Device Model ID"
              />
              <input className="input-field" type="text" placeholder="OTP" />
              <label>Send OTP</label>
              <button className="submit-button">Submit</button>
            </>
          )}
          {selectedService === "dataUpdation" && (
            <>
              <h2>User Data Updation</h2>
              <p>Work in progress</p>
            </>
          )}
{selectedService === "customerRegistration" && (
  <div className="customer-form">
    <h2>Customer Registration</h2>
    <table className="customer-registration-table">
      <tbody>
        <tr>
          <td><label>First Name:</label></td>
          <td>
            <input
              className="input-field"
              type="text"
              placeholder="First Name"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </td>
          <td><label>Middle Name (if any):</label></td>
          <td>
            <input
              className="input-field"
              type="text"
              placeholder="Middle Name"
              name="middleName"
              value={formData.middleName}
              onChange={handleChange}
            />
          </td>
          <td><label>Last Name:</label></td>
          <td>
            <input
              className="input-field"
              type="text"
              placeholder="Last Name"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </td>
        </tr>
        <tr>
          <td><label>Date of Birth:</label></td>
  <td>
    <input
      className="input-field"
      type="date"
      name="dob"
      value={formData.dob}
      onChange={handleChange}
      required
    />
  </td>

          <td><label>Gender:</label></td>
          <td>
            <select
              className="input-field"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
            >
              <option selected="true" value="" disabled="disabled">
                Select Gender
              </option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Transgender">Transgender</option>
              <option value="Non-Binary">Non-Binary</option>
            </select>
          </td>
          <td><label>Mother Tongue:</label></td>
          <td>
            <select
              className="input-field"
              name="motherTongue"
              value={formData.motherTongue}
              onChange={handleChange}
              required
            >
              <option selected="true" value="" disabled="disabled">
                Select Mother Tongue
              </option>
              <option value="Hindi">Hindi</option>
              <option value="English">English</option>
                <option value="Bengali">Bengali</option>
                <option value="Telugu">Telugu</option>
                <option value="Marathi">Marathi</option>
                <option value="Tamil">Tamil</option>
                <option value="Urdu">Urdu</option>
                <option value="Gujarati">Gujarati</option>
                <option value="Malayalam">Malayalam</option>
                <option value="Kannada">Kannada</option>
                <option value="Odia">Odia</option>
                <option value="Punjabi">Punjabi</option>
                <option value="Assamese">Assamese</option>
                <option value="Maithili">Maithili</option>
                <option value="Sanskrit">Sanskrit</option>
            </select>
          </td>
        </tr>
        <tr>
          <td><label>Preffered Language:</label></td>
          <td>
            <select
              className="input-field"
              name="preferredLanguage"
              value={formData.preferredLanguage}
              onChange={handleChange}
              required
            >
              <option selected="true" value="" disabled="disabled">
                Select Mother Tongue
              </option>
              <option value="Hindi">Hindi</option>
              <option value="English">English</option>
                <option value="Bengali">Bengali</option>
                <option value="Telugu">Telugu</option>
                <option value="Marathi">Marathi</option>
                <option value="Tamil">Tamil</option>
                <option value="Urdu">Urdu</option>
                <option value="Gujarati">Gujarati</option>
                <option value="Malayalam">Malayalam</option>
                <option value="Kannada">Kannada</option>
                <option value="Odia">Odia</option>
                <option value="Punjabi">Punjabi</option>
                <option value="Assamese">Assamese</option>
                <option value="Maithili">Maithili</option>
                <option value="Sanskrit">Sanskrit</option>
            </select>
          </td>
          <td><label>Nationality:</label></td>
          <td>
            <select
              className="input-field"
              name="nationality"
              value={formData.nationality}
              onChange={handleChange}
              required
            >
              <option selected="true" value="" disabled="disabled">
                Select Nationality
              </option>
                <option value="India">India</option>
                <option value="Afghanistan">Afghanistan</option>
                <option value="Australia">Australia</option>
                <option value="Bangladesh">Bangladesh</option>
                <option value="Canada">Canada</option>
                <option value="China">China</option>
                <option value="France">France</option>
                <option value="Germany">Germany</option>
                <option value="Japan">Japan</option>
                <option value="Nepal">Nepal</option>
                <option value="Pakistan">Pakistan</option>
                <option value="Russia">Russia</option>
                <option value="Sri Lanka">Sri Lanka</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="United States">United States</option>

            </select>
          </td>
          <td><label>Diet Preference:</label></td>
          <td>
            <select
              className="input-field"
              name="diet"
              value={formData.diet}
              onChange={handleChange}
              required
            >
              <option selected="true" value="" disabled="disabled">
                Select Diet Preference
              </option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Non-Vegetarian">Non-Vegetarian</option>
              <option value="Other">Other</option>
            </select>
          </td>
        </tr>
        <tr>
          <td><label>City:</label></td>
          <td>
            <Autocomplete
              apiKey="AIzaSyDH41jq3NNmvBCrBubBmAHiRBr44CthKsk"
              onPlaceSelected={handlePlaceSelected}
              types={['(cities)']}
              componentRestrictions={{ country: 'in' }}
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            />
          </td>
          <td><label>District:</label></td>
          <td>
            <input
              type="text"
              value={formData.district}
              readOnly
            />
          </td>
          <td><label>State:</label></td>
          <td>
            <input
              type="text"
              value={formData.state}
              readOnly
            />
          </td>
        </tr>
        <tr>
          <td><label>Street Name:</label></td>
          <td>
            <input
              className="input-field"
              type="text"
              placeholder="Door No.-Street Name"
              name="streetName"
              value={formData.streetName}
              onChange={handleChange}
              required
            />
          </td>
          <td><label>Area Location:</label></td>
          <td>
            <input
              className="input-field"
              type="text"
              placeholder="Area-Location"
              name="areaLocation"
              value={formData.areaLocation}
              onChange={handleChange}
              required
            />
          </td>
          <td><label>Phone Type:</label></td>
          <td colSpan="3">
            <div className="phone-selection radio-group">
              <label>
                <input
                  type="radio"
                  name="phoneType"
                  value="False"
                  checked={formData.phoneType === "False"}
                  onChange={handleChange}
                />
                Personal Phone Number (Preferably WhatsApp)
              </label>
              <label>
                <input
                  type="radio"
                  name="phoneType"
                  value="True"
                  checked={formData.phoneType === "True"}
                  onChange={handleChange}
                />
                Parent/Guardian's Phone Number
              </label>
            </div>
          </td>
        </tr>
        {formData.phoneType === "True" && (
          <>
            <tr>
              <td><label>Guardian First Name:</label></td>
              <td>
                <input
                  className="input-field"
                  type="text"
                  placeholder="Parent/Guardian First Name"
                  name="guardianFirstName"
                  value={formData.guardianFirstName}
                  onChange={handleChange}
                  required
                />
              </td>
              <td><label>Guardian Middle Name:</label></td>
              <td>
                <input
                  className="input-field"
                  type="text"
                  placeholder="Parent/Guardian Middle Name"
                  name="guardianMiddleName"
                  value={formData.guardianMiddleName}
                  onChange={handleChange}
                />
              </td>
              <td><label>Guardian Last Name:</label></td>
              <td>
                <input
                  className="input-field"
                  type="text"
                  placeholder="Parent/Guardian Last Name"
                  name="guardianLastName"
                  value={formData.guardianLastName}
                  onChange={handleChange}
                  required
                />
              </td>
            </tr>
          </>
        )}
        <tr>
          <td><label>Phone Number:</label></td>
          <td colSpan="5">
            <input
              className="input-field"
              type="tel"
              placeholder={
                formData.phoneType === "False"
                  ? "Personal Phone Number"
                  : "Parent/Guardian's Phone Number"
              }
              name="phoneNumber"
              value={formData.phoneNumber}
              maxLength="10"
              onChange={handleChange}
              required
            />
          </td>
        </tr>
      </tbody>
    </table>
    <button className="submit-button" onClick={handleSubmit}>
      Submit
    </button>
  </div>
)}


          {selectedService === "customerDataUpdation" && (
            <div className="customer-form">
              <h2>Customer Data Updation</h2>
              <input
                className="input-field"
                type="text"
                placeholder="Customer UUID"
                name="uuid"
                value={updateData.uuid}
                onChange={handleUpdateChange}
                maxLength="10"
              />
              <input
                className="input-field"
                type="text"
                placeholder="Name"
                name="name"
                value={updateData.name}
                onChange={handleUpdateChange}
              />
              <input
                className="input-field"
                type="tel"
                placeholder="Phone Number"
                name="phoneNumber"
                value={updateData.phoneNumber}
                onChange={handleUpdateChange}
                maxLength="10"
              />
              <div className="diet-selection">
                <button
                  className={`diet-button ${
                    selectedDiet === "Vegan" ? "active" : ""
                  }`}
                  onClick={() => handleDietChange("Vegan")}
                >
                  Vegan
                </button>
                <button
                  className={`diet-button ${
                    selectedDiet === "Vegetarian" ? "active" : ""
                  }`}
                  onClick={() => handleDietChange("Vegetarian")}
                >
                  Vegetarian
                </button>
                <button
                  className={`diet-button ${
                    selectedDiet === "Non-Vegetarian" ? "active" : ""
                  }`}
                  onClick={() => handleDietChange("Non-Vegetarian")}
                >
                  Non-Vegetarian
                </button>
                <button
                  className={`diet-button ${
                    selectedDiet === "No Change" ? "active" : ""
                  }`}
                  onClick={() => handleDietChange("No Change")}
                >
                  No Change
                </button>
              </div>
              <button className="submit-button" onClick={handleCustomerDataUpdate}>
                Submit
              </button>
            </div>
          )}
          {selectedService === "deactivation" && (
            <>
              <h2>Customer ID Deactivation</h2>
              <input
                className="input-field"
                type="text"
                placeholder="Customer UUID"
                maxLength="10"
              />
              <button className="submit-button">Submit</button>
            </>
          )}
          {selectedService === "generateReport" && (
            <>
              <h2>Generate and Download Customer Report</h2>
              <input
                className="input-field"
                type="tel"
                placeholder="Phone Number"
                maxLength="10"
                value={reportPhoneNumber}
                onChange={handleReportChange}
              />
              <button
                className="submit-button"
                onClick={handleDownloadReport}
                disabled={loading}
              >
                {loading ? 'Generating...' : 'Download Latest Report'}
              </button>
            </>
          )}
          {selectedService === "recordedReports" && (
            <>
              <h2>Reports Recorded</h2>
              <img src={graphImg} alt="Graph" className="graphImg" />
            </>
          )}
          {selectedService === "" && (
            <div className="placeholder-text">
              <h2>Please choose a service</h2>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default UserService;*/
