import "./ExperienceOutput.css";

export default function ExperienceOutput({ experience }) {
  let thisComment;
  //IIFE that formats experience.responsibility into an array seperated by linebreaks
  (() => {
    if (experience.responsibility == undefined) return;
    if (experience.responsibility.includes("\n") == false) {
      thisComment = [experience.responsibility];
    } else {
      thisComment = experience.responsibility.split("\n");
    }
  })();

  function ResponsibilityOutput() {
    if (thisComment == undefined) return;
    console.log(thisComment);
    return (
      <>
        {thisComment.map((newline) => (
          <h5>{newline}</h5>
        ))}
      </>
    );
  }
  return (
    <div className="output-experience">
      <header className="label-experience">{experience && "Experience"}</header>
      {experience && <div className="divider"></div>}
      <div className="subheading-experience">
        <h2 className="company">{experience.company}</h2>
        <h2 className="output duration">
          {experience.startDate}
          {experience.endDate && "—"}
          {experience.endDate}
        </h2>
        <h2 className="output jobTitle">{experience.jobTitle}</h2>
        <h2 className="output location">{experience.location}</h2>
      </div>
      <div className="output responsibilities">
        <ResponsibilityOutput></ResponsibilityOutput>
      </div>
    </div>
  );
}
