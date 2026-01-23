import "./EducationOutput.css";

export default function EducationOutput() {
  return (
    <div>
      <header className="label-education">Education</header>
      <div className="divider"></div>
      <div className="subheading-education">
        <h2 className="institution">University of Melbourne</h2>
        <h2 className="output graduation-date">May 2026</h2>
        <h4 className="output degree">
          Bachelor of Computer Engineering — Minor in Artificial Intelligence
        </h4>
        <h4 className="output location">Melbourne</h4>
      </div>
      <div className="output comments">
        <h5>- Check one</h5>
      </div>
    </div>
  );
}
