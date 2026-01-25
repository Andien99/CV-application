export default function TechSkillsInput({ liftUserData }) {
  return (
    <div className="skills input">
      <label htmlFor="languages">Languages:</label>
      <input
        type="text"
        name="languages"
        id="languages"
        placeholder="Python, JS, Java..."
        value={userdata.techSkills.projectLink}
      />
      <label htmlFor="developerTools">Developer Tools:</label>
      <input
        type="text"
        name="developerTools"
        id="developerTools"
        placeholder="AWS, Git, Jest..."
        value={userdata.techSkills.projectLink}
      />
      <label htmlFor="libraries">Libraries:</label>
      <input
        type="text"
        name="libraries"
        id="libraries"
        value={userdata.techSkills.libraries}
        placeholder="ReactJS, Spring Boot, NodeJS..."
      />
    </div>
  );
}
