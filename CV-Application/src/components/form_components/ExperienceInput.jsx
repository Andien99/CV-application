export default function ExperienceInput({ liftUserData, userdata }) {
  let thisInput = "experience";

  const handleInputChange = (e) => {
    e.liftUserData(thisInput, e.target.name, e.target.value);
  };

  return (
    <div className="experience input">
      <label htmlFor="company">Company name:</label>
      <input
        type="text"
        name="company"
        id="company"
        placeholder="Google"
        value={userdata.experience.company}
        onChange={handleInputChange}
      />
      <label htmlFor="jobTitle">Job title:</label>
      <input
        type="text"
        name="jobTitle"
        id="jobTitle"
        placeholder="Senior Software Engineer - Social Marketing"
        value={userdata.experience.jobTitle}
        onChange={handleInputChange}
      />
      <fieldset>
        <legend>Duration</legend>
        <label htmlFor="startDate">From: </label>
        <input
          type="number"
          name="startDate"
          id="startDate"
          value={userdata.experience.startDate}
          placeholder="YYYY"
          onChange={handleInputChange}
        />
        <label htmlFor="endDate">To: </label>
        <input
          type="text"
          name="endDate"
          id="endDate"
          placeholder="YYYY"
          value={userdata.experience.endDate}
          onChange={handleInputChange}
        />
      </fieldset>
      <label htmlFor="location">Location:</label>
      <input
        type="text"
        name="location"
        id="location"
        value={userdata.experience.location}
        placeholder="Melbourne"
        onChange={handleInputChange}
      />
      <label htmlFor="responsibility">Key Responsibilities</label>
      <textarea
        rows="5"
        type="text"
        name="responsibility"
        value={userdata.experience.responsibility}
        id="responsibility"
        onChange={handleInputChange}
      />
    </div>
  );
}
