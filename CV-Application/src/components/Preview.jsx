import EducationOutput from "./preview_ components/EducationOutput";
import PersonalOutput from "./preview_ components/PersonalOutput";
export default function Preview({ data }) {
  return (
    <div id="preview-bg">
      <div className="preview-page">
        <PersonalOutput personal={data.personal}></PersonalOutput>
        <EducationOutput education={data.education}></EducationOutput>
      </div>
    </div>
  );
}
