import { useState } from "react";
import disableDropdown from "./DisableDropdown";

function RenderProjects({ currentProjects, handleInputChange }) {
  return (
    <div>
      {currentProjects.map((project) => (
        <form className="project input" key={project.key}>
          <label htmlFor="projectTitle">Project title: </label>
          <input
            type="text"
            name="projectTitle"
            id="projectTitle"
            placeholder="To-do-list"
            value={project.name}
            onChange={(e) => handleInputChange(e, project.key, "name")}
          />
          <label htmlFor="sourceCode">Source code:</label>
          <input
            type="url"
            name="sourceCode"
            id="sourceCode"
            value={project.src}
            onChange={(e) => handleInputChange(e, project.key, "src")}
            placeholder="http://..."
          />
          <label htmlFor="projectLink">Project link:</label>
          <input
            type="text"
            name="projectLink"
            id="projectLink"
            value={project.url}
            onChange={(e) => handleInputChange(e, project.key, "url")}
            placeholder="http://..."
          />
          <label htmlFor="description">Project description: </label>
          <textarea
            type="text"
            rows={5}
            name="description"
            id="description"
            value={project.description}
            onChange={(e) => handleInputChange(e, project.key, "description")}
          />
          <label htmlFor="langauges">Key Languages/Frameworks/Libraries:</label>
          <input
            type="text"
            name="languages"
            id="languages"
            placeholder="React, JS, SQL..."
            onChange={(e) => handleInputChange(e, project.key, "languages")}
          />
        </form>
      ))}
    </div>
  );
}

export default function ProjectInput({ liftUserData, userdata, addProject }) {
  function findProjectByKey(key) {
    let thisproject = userdata.projects.find((project) => {
      if (project.key === key) return project;
    });
    return thisproject;
  }

  const handleInputChange = (e, key, subject) => {
    const thisProject = findProjectByKey(key);
    console.log(thisProject);
    let newProjectData = {
      ...thisProject,
      [subject]: e.target.value,
    };
    console.log(newProjectData);
    liftUserData("project", key, newProjectData);
    // setCurrentProjects({
    //   ...userdata,
    //   project: { ...currentProjects.project, name: e.target.value },
    // });
  };

  return (
    <div>
      <RenderProjects
        currentProjects={userdata.projects}
        handleInputChange={handleInputChange}
      ></RenderProjects>
      <button className="add btn" onClick={() => addProject("project")}>
        +
      </button>
    </div>
  );
}
