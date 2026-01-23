export default function EducationInput() {
  return (
    <div className="education input">
      <label htmlFor="univeristy">Institution:</label>
      <input
        type="text"
        name="university"
        id="university"
        placeholder="The University of Colombia"
      />
      <label htmlFor="degree">Title of education:</label>
      <input
        type="text"
        name="degree"
        id="degree"
        placeholder="Masters of Teaching"
      />
      <label htmlFor="minor">
        Majors/Minors (<em>If available</em>):
      </label>
      <input
        type="text"
        name="minor"
        id="minor"
        placeholder="Mathematics & Statistics"
      />
      <fieldset>
        <legend>Date of graduation</legend>
        <label htmlFor="year" class="label">
          Year{" "}
        </label>
        <input
          type="text"
          name="year"
          id="year"
          placeholder="2022 or Ongoing"
        />
        <label htmlFor="month" class="label">
          Month
        </label>
        <input type="text" name="month" id="month" placeholder="May" />
      </fieldset>
      <label htmlFor="comments">Additional Comments: </label>
      <textarea rows="5" type="text" name="comments" id="comments" />
      <button type="submit" className="next btn">
        Next
      </button>
    </div>
  );
}
