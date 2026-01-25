import { useState } from "react";
export default function PersonalInput({ liftUserData, userdata }) {
  let thisInput = "personal";

  const handleInputChange = (e) => {
    liftUserData(thisInput, e.target.name, e.target.value);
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
        onChange={handleInputChange}
      />
      <label htmlFor="mobile-number">Phone number:</label>
      <input
        type="tel"
        name="mobileNumber"
        id="mobile-number"
        placeholder="04-XXXX-XXXX"
        maxLength={10}
        value={userdata.personal.mobileNumber}
        onChange={handleInputChange}
      />
      <label htmlFor="email">Email:</label>
      <input
        type="email"
        name="email"
        id="email"
        placeholder="johndoe@gmail.com"
        value={userdata.personal.email}
        onChange={handleInputChange}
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
        onChange={handleInputChange}
      />
      <label htmlFor="github">Github: </label>
      <input
        type="url"
        name="github"
        id="github"
        placeholder="https://github.com/username"
        value={userdata.personal.github}
        onChange={handleInputChange}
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
        onChange={handleInputChange}
      />
    </form>
  );
}
