import { useState } from "react";

export default function PersonalInput({ recieveData }) {
  const [inputData, setInputData] = useState({
    name: "",
    mobileNumber: "",
    email: "",
    linkedin: "",
    github: "",
    portfolio: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    recieveData("personal", inputData);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputData({
      ...inputData,
      [name]: value,
    });
  };

  return (
    <form className="input personal" onSubmit={handleSubmit}>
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
