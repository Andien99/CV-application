import "./form.css";
import arrowRight from "../assets/arrow_forward_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg";
import { useState } from "react";
import PersonalInput from "./form_components/PersonalInput";
import EducationInput from "./form_components/EducationInput";
import ExperienceInput from "./form_components/ExperienceInput";
import ProjectInput from "./form_components/ProjectInput";
import SkillsInput from "./form_components/SkillsInput";
import ReferencesInput from "./form_components/ReferencesInput";
export default function Form({ updatedata }) {
  function liftUserData(child, topic, value) {
    updatedata(child, topic, value);
    console.log(value);
  }

  return (
    <div id="form">
      <button id="random-btn"> Randomise Me!</button>
      <ul className="form-nav">
        <NavItem
          label="Personal Details"
          openForm={
            <PersonalInput
              liftUserData={(child, topic, value) =>
                liftUserData(child, topic, value)
              }
            ></PersonalInput>
          }
        ></NavItem>
        <NavItem
          label="Education"
          openForm={
            <EducationInput
              liftUserData={(child, topic, value) =>
                liftUserData(child, topic, value)
              }
            ></EducationInput>
          }
        ></NavItem>
        <NavItem
          label="Experience"
          openForm={
            <ExperienceInput
              liftUserData={(child, topic, value) =>
                liftUserData(child, topic, value)
              }
            ></ExperienceInput>
          }
        ></NavItem>
        <NavItem
          label="Projects"
          openForm={
            <ProjectInput
              liftUserData={(child, topic, value) =>
                liftUserData(child, topic, value)
              }
            ></ProjectInput>
          }
        ></NavItem>
        <NavItem
          label="Technical Skills"
          openForm={
            <SkillsInput
              liftUserData={(child, topic, value) =>
                liftUserData(child, topic, value)
              }
            ></SkillsInput>
          }
        ></NavItem>
        <NavItem
          label="References"
          openForm={
            <ReferencesInput
              liftUserData={(child, topic, value) =>
                liftUserData(child, topic, value)
              }
            ></ReferencesInput>
          }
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
