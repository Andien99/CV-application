export default function ReferencesInput() {
  return (
    <div className="references input">
      <label htmlFor="name">Name: </label>
      <input type="text" name="name" id="name" placeholder="John Doe" />
      <label htmlFor="title">Title: </label>
      <input
        type="text"
        name="title"
        id="title"
        placeholder="Head Software Enginerr"
      />
      <label htmlFor="company-name">Company Name:</label>
      <input
        type="text"
        name="company-name"
        id="company-name"
        placeholder="Amazon"
      />
      <label htmlFor="address">Address:</label>
      <input
        type="text"
        name="address"
        id="address"
        placeholder="18 Sesame Street, Diggers Rest"
      />
      <label htmlFor="contact-number">Phone Number:</label>
      <input
        type="tel"
        name="contact-number"
        id="contact-number"
        placeholder="XX-XXXX-XXXX"
      />
      <label htmlFor="email">Email:</label>
      <input
        type="email"
        name="email"
        id="email"
        placeholder="john.doe@example.com"
      />
      <button className="add btn">+</button>
      <button type="submit" className="next btn">
        Next
      </button>
    </div>
  );
}
