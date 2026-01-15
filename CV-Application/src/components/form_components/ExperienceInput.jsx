export default function ExperienceInput() {
  return (
    <div class="experience input">
      <label htmlFor="company-name">Company name:</label>
      <input
        type="text"
        name="company-name"
        id="company-name"
        placeholder="Google"
      />
      <label htmlFor="job-description">Job title:</label>
      <input
        type="text"
        name="job-description"
        id="job-description"
        placeholder="Senior Software Engineer - Social Marketing"
      />
      <fieldset>
        <legend>Duration</legend>
        <label htmlFor="duration-start">From: </label>
        <input
          type="number"
          name="duration-start"
          id="duration-start"
          placeholder="YYYY"
        />
        <label htmlFor="duration-end">To: </label>
        <input
          type="text"
          name="duration-end"
          id="duration-end"
          placeholder="YYYY"
        />
      </fieldset>
      <label htmlFor="responsibility">Key Responsibilities</label>
      <input
        type="text"
        name="responsibility"
        id="responsibility"
        placeholder="Designed..., Managed..., Supported..."
      />
      <button type="submit" className="next btn">
        Next
      </button>
    </div>
  );
}
