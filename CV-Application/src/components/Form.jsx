import "./form.css";
import arrowRight from "../assets/arrow_forward_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg";
import { useState } from "react";
import PersonalInput from "./form_components/PersonalInput";
import EducationInput from "./form_components/EducationInput";
import ExperienceInput from "./form_components/ExperienceInput";
import ProjectInput from "./form_components/ProjectInput";
import SkillsInput from "./form_components/SkillsInput";
import ReferencesInput from "./form_components/ReferencesInput";
export default function Form(props) {
  let data = {
    personal: "",
    education: "",
    experience: "",
    projects: "",
    techSkills: "",
    references: "",
  };

  function recieveData(tag, newData) {
    for (let key of Object.keys(data)) {
      if (key.toString() == tag) {
        data[key] = newData;
        return updatePreview(tag, data[tag]);
      }
    }
  }

  function updatePreview(tag, data) {
    props.updatedata(tag, data);
  }

  return (
    <div id="form">
      <button id="random-btn"> Randomise Me!</button>
      <ul className="form-nav">
        <NavItem
          label="Personal Details"
          openForm={
            <PersonalInput
              recieveData={(tag, newData) => recieveData(tag, newData)}
            ></PersonalInput>
          }
        ></NavItem>
        <NavItem
          label="Education"
          recieveData={recieveData}
          openForm={<EducationInput></EducationInput>}
        ></NavItem>
        <NavItem
          label="Experience"
          recieveData={recieveData}
          openForm={<ExperienceInput></ExperienceInput>}
        ></NavItem>
        <NavItem
          label="Projects"
          recieveData={recieveData}
          openForm={<ProjectInput></ProjectInput>}
        ></NavItem>
        <NavItem
          label="Technical Skills"
          recieveData={recieveData}
          openForm={<SkillsInput></SkillsInput>}
        ></NavItem>
        <NavItem
          label="References"
          recieveData={recieveData}
          openForm={<ReferencesInput> </ReferencesInput>}
        ></NavItem>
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
    <div className={`nav-item`}>
      <h2 onClick={handleDropdown}>{label}</h2>
      <img
        className={`arrow ${isOpen ? "open" : ""}`}
        src={arrowRight}
        alt=""
        onClick={handleDropdown}
      />
      {isOpen && openForm}
    </div>
  );
}
