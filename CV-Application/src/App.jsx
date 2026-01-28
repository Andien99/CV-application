import "./assets/global.css";
import "./assets/app.css";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Preview from "./components/Preview";
import Form from "./components/Form";
import { useState } from "react";

function App() {
  const [data, setData] = useState({
    personal: "",
    education: "",
    experience: "",
    projects: [
      {
        name: "",
        src: "",
        url: "",
        description: "",
        key: crypto.randomUUID(),
      },
    ],
    techSkills: "",
    references: "",
  });

  function updateProjects(key, newdata) {
    setData({
      ...data,
      projects: data.projects.map((project) =>
        project.key === key ? { ...project, ...newdata } : project,
      ),
    });
  }

  function addTemplate(section) {
    if (section == "project")
      setData({
        ...data,
        projects: [
          ...data.projects,
          {
            name: "",
            src: "",
            url: "",
            description: "",
            key: crypto.randomUUID(),
          },
        ],
      });
  }

  function updateData(label, key = null, newdata) {
    if (label == "project") updateProjects(key, newdata);
    console.log(data);
    // let newData = { ...data[child], [topic]: value };
    // updatePreview(child, newData);
  }

  function updatePreview(child, newdata) {
    setData({ ...data, [child]: newdata });
    console.log(data);
  }

  return (
    <>
      <Header></Header>
      <Navbar></Navbar>
      <Preview data={data}></Preview>
      <Form
        updatedata={(child, topic, value) => updateData(child, topic, value)}
        userdata={data}
        add={(section) => addTemplate(section)}
      ></Form>
    </>
  );
}

export default App;
