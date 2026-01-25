import "./ProjectOutput.css";
export default function ProjectsOutput({ project }) {
  let thisComment;
  //IIFE that formats project.description into an array seperated by linebreaks
  (() => {
    if (project.description == undefined) return;
    if (project.description.includes("\n") == false) {
      thisComment = [project.description];
    } else {
      thisComment = project.description.split("\n");
    }
  })();

  function DesscriptionOutput() {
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
    <div className="output-project">
      <header className="label-project">{project && "Project"}</header>
      {project && <div className="divider"></div>}
      <div className="subheading-project">
        <div className="left-side">
          <h2 className="projectTitle">{project.projectTitle}</h2>
          {project.projectLink && (
            <a
              className="output website"
              href={project.projectLink}
              target="_blank"
            >
              Website
            </a>
          )}
          {project.sourceCode && (
            <a className="output src" href={project.sourceCode} target="_blank">
              Source Code
            </a>
          )}
        </div>
        <h2 className="output languages">{project.languages}</h2>
      </div>
      <div className="output description">
        <DesscriptionOutput></DesscriptionOutput>
      </div>
    </div>
  );
}
