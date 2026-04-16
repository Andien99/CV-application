function RenderEducation({
  currentEducation,
  handleInputChange,
  removeEducation,
}) {
  return (
    <div>
      {currentEducation.map((education) => (
        <form className="education input" key={education.key}>
          <label htmlFor="university">Institution:</label>
          <input
            type="text"
            name="university"
            id="university"
            placeholder="The University of Colombia"
            value={education.university}
            onChange={(e) => handleInputChange(e, education.key, "university")}
          />
          <label htmlFor="state">State: </label>
          <input
            type="text"
            name="state"
            id="state"
            placeholder="Colombia"
            value={education.state}
            onChange={(e) => handleInputChange(e, education.key, "state")}
          />
          <label htmlFor="degree">Title of education:</label>
          <input
            type="text"
            name="degree"
            id="degree"
            placeholder="Masters of Teaching"
            value={education.degree}
            onChange={(e) => handleInputChange(e, education.key, "degree")}
          />
          <label htmlFor="minor">
            Majors/Minors (<em>If available</em>):
          </label>
          <input
            type="text"
            name="minor"
            id="minor"
            placeholder="Mathematics & Statistics"
            value={education.minor}
            onChange={(e) => handleInputChange(e, education.key, "minor")}
          />
          <fieldset>
            <legend>Date of graduation</legend>
            <label htmlFor="year" className="label">
              Year{" "}
            </label>
            <input
              type="text"
              name="year"
              id="year"
              value={education.year}
              placeholder="2022 or Ongoing"
              onChange={(e) => handleInputChange(e, education.key, "year")}
            />
            <label htmlFor="month" className="label">
              Month
            </label>
            <input
              type="text"
              name="month"
              id="month"
              placeholder="May"
              value={education.month}
              onChange={(e) => handleInputChange(e, education.key, "month")}
            />
          </fieldset>
          <label htmlFor="comments">Additional Comments: </label>
          <textarea
            rows="5"
            type="text"
            name="comments"
            id="comments"
            value={education.comments}
            onChange={(e) => handleInputChange(e, education.key, "comments")}
          />
          <button
            className="remove-btn"
            onClick={(e) => removeEducation(e, education.key, "education")}
          >
            Remove
          </button>
        </form>
      ))}
    </div>
  );
}

export default function EducationInput({
  liftUserData,
  userdata,
  addEducation,
  removeEducation,
}) {
  function findEducationByKey(key) {
    let thisEducation = userdata.education.find((education) => {
      if (education.key === key) return education;
    });
    return thisEducation;
  }

  const handleInputChange = (e, key, subject) => {
    const thisEducation = findEducationByKey(key);
    let newEducationData = {
      ...thisEducation,
      [subject]: e.target.value,
    };
    console.log(newEducationData);
    liftUserData("education", key, newEducationData);
  };

  return (
    <div className="container education">
      <RenderEducation
        currentEducation={userdata.education}
        handleInputChange={handleInputChange}
        removeEducation={removeEducation}
      ></RenderEducation>
      <button className="add btn" onClick={() => addEducation("education")}>
        Add
      </button>
    </div>
  );
}
