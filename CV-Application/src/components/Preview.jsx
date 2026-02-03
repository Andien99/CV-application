import EducationOutput from "./preview_ components/EducationOutput";
import ExperienceOutput from "./preview_ components/ExperienceOutput";
import PersonalOutput from "./preview_ components/PersonalOutput";
import ProjectsOutput from "./preview_ components/ProjectsOutput";
import TechSkillsOutput from "./preview_ components/TechSkillsOutput";
export default function Preview({ userdata }) {
  console.log(userdata);
  return (
    <div id="preview-bg">
      <div className="preview-page">
        <PersonalOutput personal={userdata.personal}></PersonalOutput>
        <EducationOutput education={userdata.education}></EducationOutput>
        <ExperienceOutput experience={userdata.experience}></ExperienceOutput>
        <ProjectsOutput projects={userdata.projects}></ProjectsOutput>
        <TechSkillsOutput techSkills={userdata.techSkills}></TechSkillsOutput>

        <></>
      </div>
    </div>
  );
}
