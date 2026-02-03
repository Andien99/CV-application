import "./ProjectOutput.css";
function DescriptionOutput(comments) {
  let commentValue = comments.comments;
  let thisComment;
  //IIFE that formats projects.comments into an array seperated by linebreaks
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

function RenderProjects({ projects }) {
  return (
    <>
      {projects.map((projects) => (
        <div className="output-projects" key={projects.key}>
          <div className="left-side">
            <h2 className="projectsTitle">{projects.name}</h2>
            {projects.url && (
              <a className="output website" href={projects.url} target="_blank">
                Website
              </a>
            )}
            {projects.src && (
              <a className="output src" href={projects.src} target="_blank">
                Source Code
              </a>
            )}
          </div>
          <h2 className="output languages">{projects.languages}</h2>
          <div className="output description">
            <DescriptionOutput
              comments={projects.description}
            ></DescriptionOutput>
          </div>
        </div>
      ))}
    </>
  );
}

export default function ProjectsOutput({ projects }) {
  return (
    <>
      <header className="label-projects">{projects && "Projects"}</header>
      {projects && <div className="divider"></div>}
      <RenderProjects projects={projects}></RenderProjects>
    </>
  );
}
