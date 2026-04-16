import "./TechSkills.css";
export default function TechSkillsOutput({ techSkills }) {
  return (
    <div className="label-techSkills">
      <header className="label-techSkills">
        {techSkills && "Technical Skills"}
      </header>
      {techSkills && <div className="divider"></div>}
      <h2 className="output-languages">
        {techSkills.languages && <strong>Languages: </strong>}
        {techSkills.languages && techSkills.languages}
      </h2>
      <h2 className="output-developertools">
        {techSkills.developerTools && <strong>Developer Tools: </strong>}
        {techSkills.developerTools && techSkills.languages}
      </h2>
      <h2 className="output-libraries">
        {techSkills.libraries && <strong>Libraries/Frameworks: </strong>}
        {techSkills.libraries && techSkills.libraries}
      </h2>
    </div>
  );
}
