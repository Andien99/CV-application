import "./EducationOutput.css";
export default function EducationOutput({ education }) {
  let thisComment;
  //IIFE that formats education.comments into an array seperated by linebreaks
  (() => {
    if (education.comments == undefined) return;
    if (education.comments.includes("\n") == false) {
      thisComment = [education.comments];
    } else {
      thisComment = education.comments.split("\n");
    }
  })();

  function CommentOutput() {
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
    <div className="output-education">
      <header className="label-education">{education && "Education"}</header>
      {education && <div className="divider"></div>}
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
        <CommentOutput></CommentOutput>
      </div>
    </div>
  );
}
