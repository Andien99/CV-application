export default function EducationInput({ liftUserData }) {
  let thisInput = "education";

  const handleInputChange = (e) => {
    liftUserData(thisInput, e.target.name, e.target.value);
  };

  return (
    <div className="education input">
      <label htmlFor="univeristy">Institution:</label>
      <input
        type="text"
        name="university"
        id="university"
        placeholder="The University of Colombia"
        onChange={handleInputChange}
      />
      <label htmlFor="state">State: </label>
      <input
        type="text"
        name="state"
        id="state"
        placeholder="Colombia"
        onChange={handleInputChange}
      />
      <label htmlFor="degree">Title of education:</label>
      <input
        type="text"
        name="degree"
        id="degree"
        placeholder="Masters of Teaching"
        onChange={handleInputChange}
      />
      <label htmlFor="minor">
        Majors/Minors (<em>If available</em>):
      </label>
      <input
        type="text"
        name="minor"
        id="minor"
        placeholder="Mathematics & Statistics"
        onChange={handleInputChange}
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
          placeholder="2022 or Ongoing"
          onChange={handleInputChange}
        />
        <label htmlFor="month" className="label">
          Month
        </label>
        <input
          type="text"
          name="month"
          id="month"
          placeholder="May"
          onChange={handleInputChange}
        />
      </fieldset>
      <label htmlFor="comments">Additional Comments: </label>
      <textarea
        rows="5"
        type="text"
        name="comments"
        id="comments"
        onChange={handleInputChange}
      />
    </div>
  );
}
