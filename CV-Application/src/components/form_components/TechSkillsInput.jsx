export default function TechSkillsInput({ liftUserData, userdata }) {
  const handleInputChange = (e, section) => {
    const newTechSkills = [section, e.target.value];
    liftUserData("techSkills", null, newTechSkills);
  };
  return (
    <div className="skills input">
      <label htmlFor="languages">Languages:</label>
      <input
        type="text"
        name="languages"
        id="languages"
        placeholder="Python, JS, Java..."
        value={userdata.techSkills.langauges}
        onChange={(e) => handleInputChange(e, "languages")}
      />
      <label htmlFor="developerTools">Developer Tools:</label>
      <input
        type="text"
        name="developerTools"
        id="developerTools"
        placeholder="AWS, Git, Jest..."
        value={userdata.techSkills.developerTools}
        onChange={(e) => handleInputChange(e, "developerTools")}
      />
      <label htmlFor="libraries">Libraries:</label>
      <input
        type="text"
        name="libraries"
        id="libraries"
        value={userdata.techSkills.libraries}
        placeholder="ReactJS, Spring Boot, NodeJS..."
        onChange={(e) => handleInputChange(e, "libraries")}
      />
    </div>
  );
}
