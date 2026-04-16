import "./ExperienceOutput.css";
function ResponsibilityOutput(responsibility) {
  let responsibilityValue = responsibility.responsibility;
  let thisResponsibility;
  //IIFE that formats experience.responsibility into an array seperated by linebreaks
  (() => {
    if (responsibilityValue == undefined) return;
    if (responsibilityValue.includes("\n") == false) {
      thisResponsibility = [responsibilityValue];
    } else {
      thisResponsibility = responsibilityValue.split("\n");
    }
  })();

  if (thisResponsibility == undefined) return;
  console.log(thisResponsibility);
  return (
    <>
      {thisResponsibility.map((newline, index) => (
        <h5 key={index}>{newline}</h5>
      ))}
    </>
  );
}

function RenderExperience({ experience }) {
  return (
    <>
      {experience.map((experience) => (
        <div className="output-experience" key={experience.key}>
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
            <ResponsibilityOutput
              responsibility={experience.responsibility}
            ></ResponsibilityOutput>
          </div>
        </div>
      ))}
    </>
  );
}

export default function ExperienceOutput({ experience }) {
  return (
    <>
      <header className="label-experience">{experience && "Experience"}</header>
      {experience && <div className="divider"></div>}
      <RenderExperience experience={experience}></RenderExperience>
    </>
  );
}
