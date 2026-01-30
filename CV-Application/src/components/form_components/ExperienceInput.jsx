function RenderExperience({
  currentExperience,
  handleInputChange,
  removeExperience,
}) {
  return (
    <div>
      {currentExperience.map((experience) => (
        <form className="experience input" key={experience.key}>
          <label htmlFor="company">Company name:</label>
          <input
            type="text"
            name="company"
            id="company"
            placeholder="Google"
            value={experience.company}
            onChange={(e) => handleInputChange(e, experience.key, "company")}
          />
          <label htmlFor="jobTitle">Job title:</label>
          <input
            type="text"
            name="jobTitle"
            id="jobTitle"
            placeholder="Senior Software Engineer - Social Marketing"
            value={experience.jobTitle}
            onChange={(e) => handleInputChange(e, experience.key, "jobTitle")}
          />
          <fieldset>
            <legend>Duration</legend>
            <label htmlFor="startDate">From: </label>
            <input
              type="number"
              name="startDate"
              id="startDate"
              value={experience.startDate}
              placeholder="YYYY"
              onChange={(e) =>
                handleInputChange(e, experience.key, "startDate")
              }
            />
            <label htmlFor="endDate">To: </label>
            <input
              type="text"
              name="endDate"
              id="endDate"
              placeholder="YYYY"
              value={experience.endDate}
              onChange={(e) => handleInputChange(e, experience.key, "endDate")}
            />
          </fieldset>
          <label htmlFor="location">Location:</label>
          <input
            type="text"
            name="location"
            id="location"
            value={experience.location}
            placeholder="Melbourne"
            onChange={(e) => handleInputChange(e, experience.key, "location")}
          />
          <label htmlFor="responsibility">Key Responsibilities</label>
          <textarea
            rows="5"
            type="text"
            name="responsibility"
            value={experience.responsibility}
            id="responsibility"
            onChange={(e) =>
              handleInputChange(e, experience.key, "responsibility")
            }
          />
          <button
            className="remove-btn"
            onClick={(e) => removeExperience(e, experience.key, "experience")}
          >
            Remove
          </button>
        </form>
      ))}
    </div>
  );
}

export default function ExperienceInput({
  liftUserData,
  userdata,
  addExperience,
  removeExperience,
}) {
  function findExperienceByKey(key) {
    let thisExperience = userdata.experience.find((experience) => {
      if (experience.key === key) return experience;
    });
    return thisExperience;
  }

  const handleInputChange = (e, key, subject) => {
    const thisExperience = findExperienceByKey(key);
    let newExperienceData = {
      ...thisExperience,
      [subject]: e.target.value,
    };
    console.log(newExperienceData);
    liftUserData("experience", key, newExperienceData);
  };

  return (
    <div className="container experience">
      <RenderExperience
        currentExperience={userdata.experience}
        handleInputChange={handleInputChange}
        removeExperience={removeExperience}
      ></RenderExperience>
      <button className="add btn" onClick={() => addExperience("experience")}>
        Add
      </button>
    </div>
  );
}
