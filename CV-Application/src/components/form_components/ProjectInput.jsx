export default function ProjectInput({ liftUserData, userdata }) {
  let thisInput = "project";

  const handleInputChange = (e) => {
    liftUserData(thisInput, e.target.name, e.target.value);
  };

  return (
    <div className="project input">
      <label htmlFor="projectTitle">Project title: </label>
      <input
        type="text"
        name="projectTitle"
        id="projectTitle"
        placeholder="To-do-list"
        value={userdata.project.projectTitle}
        onChange={handleInputChange}
      />
      <label htmlFor="sourceCode">Source code:</label>
      <input
        type="url"
        name="sourceCode"
        id="sourceCode"
        value={userdata.project.sourceCode}
        onChange={handleInputChange}
        placeholder="http://..."
      />
      <label htmlFor="projectLink">Project link:</label>
      <input
        type="text"
        name="projectLink"
        id="projectLink"
        value={userdata.project.projectLink}
        onChange={handleInputChange}
        placeholder="http://..."
      />
      <label htmlFor="description">Project description: </label>
      <textarea
        type="text"
        rows={5}
        name="description"
        id="description"
        onChange={handleInputChange}
      />
      <label htmlFor="langauges">Key Languages/Frameworks/Libraries:</label>
      <input
        type="text"
        name="languages"
        id="languages"
        placeholder="React, JS, SQL..."
        value={userdata.project.languages}
        onChange={handleInputChange}
      />
      <button className="add btn">+</button>
      <button type="submit" className="next btn">
        Next
      </button>
    </div>
  );
}
