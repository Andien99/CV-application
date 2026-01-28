import EducationOutput from "./preview_ components/EducationOutput";
import ExperienceOutput from "./preview_ components/ExperienceOutput";
import PersonalOutput from "./preview_ components/PersonalOutput";
import ProjectsOutput from "./preview_ components/ProjectsOutput";
import TechSkillsOutput from "./preview_ components/TechSkillsOutput";
import ReferencesOutput from "./preview_ components/ReferencesOutput";
export default function Preview({ data }) {
  return (
    <div id="preview-bg">
      <div className="preview-page">
        <PersonalOutput personal={data.personal}></PersonalOutput>
        <EducationOutput education={data.education}></EducationOutput>
        <ExperienceOutput experience={data.experience}></ExperienceOutput>
        <ProjectsOutput projects={data.projects}></ProjectsOutput>
        <TechSkillsOutput techskills={data.techskills}></TechSkillsOutput>
        <ReferencesOutput references={data.references}></ReferencesOutput>
        <></>
      </div>
    </div>
  );
}
