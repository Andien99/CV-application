function RenderReferences({
  currentReferences,
  handleInputChange,
  removeReference,
}) {
  return (
    <div>
      {currentReferences.map((reference) => (
        <form className="references input" key={reference.key}>
          <label htmlFor="name">Name: </label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="John Doe"
            value={reference.name}
            onChange={(e) => handleInputChange(e, reference.key, "name")}
          />
          <label htmlFor="title">Title: </label>
          <input
            type="text"
            name="title"
            id="title"
            placeholder="Head Software Engineer"
            value={reference.title}
            onChange={(e) => handleInputChange(e, reference.key, "title")}
          />
          <label htmlFor="company">Company Name:</label>
          <input
            type="text"
            name="company"
            id="company"
            placeholder="Amazon"
            value={reference.company}
            onChange={(e) => handleInputChange(e, reference.key, "company")}
          />
          <label htmlFor="address">Address:</label>
          <input
            type="text"
            name="address"
            id="address"
            placeholder="18 Sesame Street, Diggers Rest"
            value={reference.address}
            onChange={(e) => handleInputChange(e, reference.key, "address")}
          />
          <label htmlFor="mobile">Phone Number:</label>
          <input
            type="tel"
            name="mobile"
            id="mobile"
            placeholder="XX-XXXX-XXXX"
            value={reference.mobile}
            onChange={(e) => handleInputChange(e, reference.key, "mobile")}
          />
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="john.doe@example.com"
            value={reference.email}
            onChange={(e) => handleInputChange(e, reference.key, "email")}
          />
          <button
            className="remove-btn"
            onClick={(e) => removeReference(e, reference.key, "references")}
          >
            Remove
          </button>
        </form>
      ))}
    </div>
  );
}

export default function ReferencesInput({
  liftUserData,
  userdata,
  addReference,
  removeReference,
}) {
  function findReferenceByKey(key) {
    let thisReference = userdata.references.find((reference) => {
      if (reference.key === key) return reference;
    });
    return thisReference;
  }

  console.log(userdata.references);
  console.log(Array.isArray(userdata.references));

  const handleInputChange = (e, key, subject) => {
    const thisReference = findReferenceByKey(key);
    let newReferenceData = {
      ...thisReference,
      [subject]: e.target.value,
    };
    console.log(newReferenceData);
    liftUserData("references", key, newReferenceData);
  };
  return (
    <div className="container references">
      <RenderReferences
        currentReferences={userdata.references}
        handleInputChange={handleInputChange}
        removeReference={removeReference}
      ></RenderReferences>
      <button className="add btn" onClick={() => addReference("references")}>
        Add
      </button>
    </div>
  );
}
