import "./ProjectOutput.css";
export default function ProjectsOutput({ projects }) {
  let thisComment;
  //IIFE that formats project.description into an array seperated by linebreaks
  (() => {
    if (projects.description == undefined) return;
    if (projects.description.includes("\n") == false) {
      thisComment = [projects.description];
    } else {
      thisComment = projects.description.split("\n");
    }
  })();

  function DescriptionOutput() {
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
    <div className="output-projects">
      <header className="label-projects">{projects && "projects"}</header>
      {projects && <div className="divider"></div>}
      <div className="subheading-projects">
        <div className="left-side">
          <h2 className="projectsTitle">{projects.projectsTitle}</h2>
          {projects.projectsLink && (
            <a
              className="output website"
              href={projects.projectsLink}
              target="_blank"
            >
              Website
            </a>
          )}
          {projects.sourceCode && (
            <a
              className="output src"
              href={projects.sourceCode}
              target="_blank"
            >
              Source Code
            </a>
          )}
        </div>
        <h2 className="output languages">{projects.languages}</h2>
      </div>
      <div className="output description">
        <DescriptionOutput></DescriptionOutput>
      </div>
    </div>
  );
}
