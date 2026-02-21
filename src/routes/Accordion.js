import React, { useState } from 'react';
import './AccordionStyle.css'; // Import your CSS for the accordion

const AccordionItem = ({ title, content, isOpen, onToggle }) => {
  return (
    <div className="accordion-item">
      <div className="accordion-header" onClick={onToggle}>
        <h3>{title}</h3>
        <span className="accordion-icon">{isOpen ? '-' : '+'}</span>
      </div>
      {isOpen && <div className="accordion-content">{content}</div>}
    </div>
  );
};

const Accordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="accordion">
      <AccordionItem
        title="WHAT IS BCA?"
        content="Body Composition Analysis (BCA) evaluates body fat, muscle mass, bone mass, and water content to provide comprehensive health insights."
        isOpen={openIndex === 0}
        onToggle={() => handleToggle(0)}
      />
      <AccordionItem
        title="HOW DOES BCA WORK?"
        content="Body Composition Analyzers utilize bioelectrical impedance analysis (BIA) to assess body composition. A harmless, low-level electrical current is sent through the body, and the device measures the resistance. This information is then used to estimate different body metrics."
        isOpen={openIndex === 1}
        onToggle={() => handleToggle(1)}
      />
      <AccordionItem
        title="CAN THE SAME SCALE BE USED BY MULTIPLE USERS?"
        content="Definitely!! Our body analyzer allows multiple user profiles, so each person can have their own account to monitor their progress individually."
        isOpen={openIndex === 2}
        onToggle={() => handleToggle(2)}
      />
      <AccordionItem
        title="WILL MY PERSONAL DATA BE SHARED?"
        content="Your privacy is of utmost importance to us. All personal information, lifestyle details, and health data provided during the customer registration process or recorded through our app and website during health assessments will be treated with strict confidentiality.
"
        isOpen={openIndex === 3}
        onToggle={() => handleToggle(3)}
      />
      <AccordionItem
        title="HOW OUR DATA IS UTILIZED?"
        content="The data may be utilized by our research team to better understand your individual health profile and to offer tailored recommendations.
Additionally, anonymized data may be used for research purposes to analyze health trends across different social groups, contributing to the enhancement of our services.
"
        isOpen={openIndex === 4}
        onToggle={() => handleToggle(4)}
      />
      <AccordionItem
        title="IS MY PERSONAL DATA SECURE?"
        content="Yes, the information will be kept confidential and shall only be shared with your Wellness coach/Nutritionist/Doctor/Medical Practitioner/Health Researcher, with whom you have registered for these measurements."
        isOpen={openIndex === 5}
        onToggle={() => handleToggle(5)}
      />
    </div>
  );
};

export default Accordion;
