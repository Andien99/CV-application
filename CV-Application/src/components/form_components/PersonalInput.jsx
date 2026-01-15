export default function PersonalInput() {
  return (
    <div className="input personal">
      <label htmlFor="mobile-number">Phone number:</label>
      <input
        type="tel"
        name="mobile-number"
        id="mobile-number"
        placeholder="04-XXXX-XXXX"
      />
      <label htmlFor="email">Email:</label>
      <input
        type="email"
        name="email"
        id="email"
        placeholder="johndoe@gmail.com"
      />
      <label htmlFor="linkedin">
        Linkedin (<em>If available</em>):
      </label>
      <input
        type="url"
        name="linkedin"
        id="linkedin"
        placeholder="https://www.linkedin.com/in/username"
      />
      <label htmlFor="github">Github: </label>
      <input
        type="url"
        name="github"
        id="github"
        placeholder="https://github.com/username"
      />
      <label htmlFor="portfolio">
        Portfolio Link (<em>If available</em>):
      </label>
      <input
        type="url"
        name="portfolio"
        id="portfolio"
        placeholder="https://username.github.io/exampleportfolio/"
      />
      <button type="submit" className="next btn">
        Next
      </button>
    </div>
  );
}
