export default function PersonalInput({ liftUserData, userdata }) {
  const handleInputChange = (e, section) => {
    const newTechSkills = [section, e.target.value];
    liftUserData("personal", null, newTechSkills);
  };

  return (
    <form className="input personal">
      <label htmlFor="name">Name: </label>
      <input
        type="text"
        name="name"
        id="name"
        placeholder="John Doe"
        value={userdata.personal.name}
        onChange={(e) => handleInputChange(e, "name")}
      />
      <label htmlFor="mobile-number">Phone number:</label>
      <input
        type="tel"
        name="mobileNumber"
        id="mobile-number"
        placeholder="04-XXXX-XXXX"
        maxLength={10}
        value={userdata.personal.mobileNumber}
        onChange={(e) => handleInputChange(e, "mobileNumber")}
      />
      <label htmlFor="email">Email:</label>
      <input
        type="email"
        name="email"
        id="email"
        placeholder="johndoe@gmail.com"
        value={userdata.personal.email}
        onChange={(e) => handleInputChange(e, "email")}
      />
      <label htmlFor="linkedin">
        Linkedin (<em>If available</em>):
      </label>
      <input
        type="url"
        name="linkedin"
        id="linkedin"
        value={userdata.personal.linkedin}
        placeholder="https://www.linkedin.com/in/username"
        onChange={(e) => handleInputChange(e, "linkedin")}
      />
      <label htmlFor="github">Github: </label>
      <input
        type="url"
        name="github"
        id="github"
        placeholder="https://github.com/username"
        value={userdata.personal.github}
        onChange={(e) => handleInputChange(e, "github")}
      />
      <label htmlFor="portfolio">
        Portfolio Link (<em>If available</em>):
      </label>
      <input
        type="url"
        name="portfolio"
        id="portfolio"
        placeholder="https://username.github.io/exampleportfolio/"
        value={userdata.personal.portfolio}
        onChange={(e) => handleInputChange(e, "portfolio")}
      />
    </form>
  );
}
