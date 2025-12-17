import arrowRight from "../assets/arrow_forward_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg";
import { useState } from "react";
import PersonalInput from "./form_components/PersonalInput";
import EducationInput from "./form_components/EducationInput";
export default function Form() {
  const data = [];
  function recieveData() {
    console.log("Data has been sent");
  }
  return (
    <div id="form">
      <button id="random-btn"> Randomise Me!</button>
      <ul className="form-nav">
        <NavItem
          label="Personal Details"
          recieveData={recieveData}
          openForm={<PersonalInput></PersonalInput>}
        ></NavItem>
        <NavItem
          label="Education"
          recieveData={recieveData}
          openForm={<EducationInput></EducationInput>}
        ></NavItem>
        <NavItem
          label="Work Experience"
          recieveData={recieveData}
          openForm={<EducationInput></EducationInput>}
        ></NavItem>
        <NavItem label="Projects"></NavItem>
        <NavItem label="Technical Skills"></NavItem>
        <NavItem label="References"></NavItem>
      </ul>
    </div>
  );
}

function NavItem({ label, openForm }) {
  const [isOpen, setIsOpen] = useState(false);

  function handleDropdown() {
    setIsOpen(!isOpen);
  }

  return (
    <div className="nav-item">
      <h2 onClick={handleDropdown}>{label}</h2>
      <img src={arrowRight} alt="" onClick={handleDropdown} />
      {isOpen && openForm}
    </div>
  );
}
