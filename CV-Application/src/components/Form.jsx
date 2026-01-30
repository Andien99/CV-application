import "./form.css";
import arrowRight from "../assets/arrow_forward_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg";
import { useState } from "react";
import PersonalInput from "./form_components/PersonalInput";
import EducationInput from "./form_components/EducationInput";
import ExperienceInput from "./form_components/ExperienceInput";
import ProjectInput from "./form_components/ProjectInput";
import TechSkillsInput from "./form_components/TechSkillsInput";
import ReferencesInput from "./form_components/ReferencesInput";
export default function Form({ updatedata, userdata, add, remove }) {
  //child: project, topic = name, value: [subject: value]
  function liftUserData(label, key, data) {
    updatedata(label, key, data);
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
              userdata={userdata}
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
              userdata={userdata}
              addEducation={(section) => add(section)}
              removeEducation={remove}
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
              userdata={userdata}
              addExperience={(section) => add(section)}
              removeExperience={remove}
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
              userdata={userdata}
              addProject={(section) => add(section)}
              removeProject={remove}
            ></ProjectInput>
          }
        ></NavItem>
        <NavItem
          label="Technical Skills"
          openForm={
            <TechSkillsInput
              liftUserData={(child, topic, value) =>
                liftUserData(child, topic, value)
              }
              userdata={userdata}
            ></TechSkillsInput>
          }
        ></NavItem>
        <NavItem
          label="References"
          openForm={
            <ReferencesInput
              liftUserData={(child, topic, value) =>
                liftUserData(child, topic, value)
              }
              userdata={userdata}
              addReference={(section) => add(section)}
              removeReference={remove}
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
