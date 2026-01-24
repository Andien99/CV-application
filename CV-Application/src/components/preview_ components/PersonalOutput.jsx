export default function PersonalOutput({ personal }) {
  return (
    <div className="output-personal">
      <header className="personal-name">{personal.name}</header>
      <div className="personal-content">
        <div className="container-mobile">
          {personal.mobileNumber !== undefined ? (
            <span className="material-symbols-outlined">phone_enabled</span>
          ) : null}
          <p className="phone-number">{personal.mobileNumber}</p>
        </div>
        <div>
          {personal.email !== undefined ? (
            <span className="material-symbols-outlined">mail</span>
          ) : null}
          <p className="email">{personal.email}</p>
        </div>
        <div>
          {personal.linkedin !== undefined ? (
            <i className="devicon-linkedin-plain"></i>
          ) : null}
          <p className="linkdin">{personal.linkedin}</p>
        </div>
        <div>
          {personal.github !== undefined ? (
            <i className="devicon-github-original"></i>
          ) : null}
          <p className="github">{personal.github}</p>
        </div>
        <div>
          {personal.portfolio !== undefined ? (
            <span className="material-symbols-outlined">work</span>
          ) : null}
          <p className="portfolio">{personal.portfolio}</p>
        </div>
      </div>
    </div>
  );
}
