import "./EducationOutput.css";
function CommentOutput(comments) {
  let commentValue = comments.comments;
  let thisComment;
  //IIFE that formats education.comments into an array seperated by linebreaks
  (() => {
    if (commentValue == undefined) return;
    if (commentValue.includes("\n") == false) {
      thisComment = [commentValue];
    } else {
      thisComment = commentValue.split("\n");
    }
  })();

  if (thisComment == undefined) return;
  console.log(thisComment);
  return (
    <>
      {thisComment.map((newline, index) => (
        <h5 key={index}>{newline}</h5>
      ))}
    </>
  );
}

function RenderEducation({ education }) {
  return (
    <>
      {education.map((education) => (
        <div className="output-education" key={education.key}>
          <div className="subheading-education">
            <h2 className="institution">{education.university}</h2>
            <h2 className="output graduation-date">
              {education.month} {education.year}
            </h2>
            <h4 className="output degree">
              {education.degree} {education.minor && "—"} {education.minor}
            </h4>
            <h4 className="output location">{education.state}</h4>
          </div>
          <div className="output comments">
            <CommentOutput comments={education.comments}></CommentOutput>
          </div>
        </div>
      ))}
    </>
  );
}

export default function EducationOutput({ education }) {
  return (
    <>
      <header className="label-education">{education && "Education"}</header>
      {education && <div className="divider"></div>}
      <RenderEducation education={education}></RenderEducation>
    </>
  );
}
