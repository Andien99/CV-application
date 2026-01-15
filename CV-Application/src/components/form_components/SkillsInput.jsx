export default function SkillsInput() {
  return (
    <div className="skills input">
      <label htmlFor="languages">Languages:</label>
      <input
        type="text"
        name="languages"
        id="languages"
        placeholder="Python, JS, Java..."
      />
      <label htmlFor="developer-tools">Developer Tools:</label>
      <input
        type="text"
        name="developer-tools"
        id="developer-tools"
        placeholder="AWS, Git, Jest..."
      />
      <label htmlFor="libraries">Libraries:</label>
      <input
        type="text"
        name="libraries"
        id="libraries"
        placeholder="ReactJS, Spring Boot, NodeJS..."
      />
      <button type="submit" className="next btn">
        Next
      </button>
    </div>
  );
}
