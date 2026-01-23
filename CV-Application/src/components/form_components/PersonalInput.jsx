import { useState } from "react";
export default function PersonalInput({ liftUserData }) {
  let thisInput = "personal";

  function handleSubmitBtn(e) {
    e.preventDefault();
  }

  const handleInputChange = (e) => {
    liftUserData(thisInput, e.target.name, e.target.value);
  };

  return (
    <form className="input personal" onSubmit={handleSubmitBtn}>
      <label htmlFor="name">Name: </label>
      <input
        type="text"
        name="name"
        id="name"
        placeholder="John Doe"
        onChange={handleInputChange}
      />
      <label htmlFor="mobile-number">Phone number:</label>
      <input
        type="tel"
        name="mobileNumber"
        id="mobile-number"
        placeholder="04-XXXX-XXXX"
        maxLength={10}
        onChange={handleInputChange}
      />
      <label htmlFor="email">Email:</label>
      <input
        type="email"
        name="email"
        id="email"
        placeholder="johndoe@gmail.com"
        onChange={handleInputChange}
      />
      <label htmlFor="linkedin">
        Linkedin (<em>If available</em>):
      </label>
      <input
        type="url"
        name="linkedin"
        id="linkedin"
        placeholder="https://www.linkedin.com/in/username"
        onChange={handleInputChange}
      />
      <label htmlFor="github">Github: </label>
      <input
        type="url"
        name="github"
        id="github"
        placeholder="https://github.com/username"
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
        onChange={handleInputChange}
      />
      <button type="submit" className="next btn">
        Next
      </button>
    </form>
  );
}
