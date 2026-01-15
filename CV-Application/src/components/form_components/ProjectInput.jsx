export default function ProjectInput() {
  return (
    <div className="project input">
      <label htmlFor="project-title">Project title: </label>
      <input
        type="text"
        name="project-title"
        id="project-title"
        placeholder="To-do-list"
      />
      <label htmlFor="source-code">Source code:</label>
      <input
        type="url"
        name="source-code"
        id="source-code"
        placeholder="http://..."
      />
      <label htmlFor="project-link">Project link:</label>
      <input
        type="text"
        name="project-link"
        id="project-link"
        placeholder="http://..."
      />
      <label htmlFor="project-description">Project description: </label>
      <input type="text" name="project-description" id="project-description" />
      <label htmlFor="langauges">Key Languages/Frameworks/Libraries:</label>
      <input
        type="text"
        name="langauges"
        id="languages"
        placeholder="React, JS, SQL..."
      />
      <button className="add btn">+</button>
      <button type="submit" className="next btn">
        Next
      </button>
    </div>
  );
}
