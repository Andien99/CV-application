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
    education: [
      {
        university: "",
        state: "",
        degree: "",
        minor: "",
        year: "",
        month: "",
        comments: "",
        key: crypto.randomUUID(),
      },
    ],
    experience: [
      {
        company: "",
        jobTitle: "",
        startDate: "",
        endDate: "",
        location: "",
        responsibility: "",
        key: crypto.randomUUID(),
      },
    ],
    projects: [
      {
        name: "",
        src: "",
        url: "",
        description: "",
        key: crypto.randomUUID(),
      },
    ],
    techSkills: {
      languages: "",
      developerTools: "",
      libraries: "",
    },
    references: [
      {
        name: "",
        title: "",
        company: "",
        address: "",
        mobile: "",
        email: "",
        key: crypto.randomUUID(),
      },
    ],
  });

  function updateArr(label, key, newdata) {
    console.log("data:" + data + "key:" + key + "newdata:" + newdata);
    setData({
      ...data,
      [label]: data[label].map((project) =>
        project.key === key ? { ...project, ...newdata } : project,
      ),
    });
  }

  function addTemplate(section) {
    if (section == "projects")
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
    if (section == "experience")
      setData({
        ...data,
        experience: [
          ...data.experience,
          {
            company: "",
            jobTitle: "",
            startDate: "",
            endDate: "",
            location: "",
            responsibility: "",
            key: crypto.randomUUID(),
          },
        ],
      });
    if (section == "education")
      setData({
        ...data,
        education: [
          ...data.education,
          {
            university: "",
            state: "",
            degree: "",
            minor: "",
            year: "",
            month: "",
            comments: "",
            key: crypto.randomUUID(),
          },
        ],
      });
    if (section == "references")
      setData({
        ...data,
        references: [
          ...data.references,
          {
            name: "",
            title: "",
            company: "",
            address: "",
            mobile: "",
            email: "",
            key: crypto.randomUUID(),
          },
        ],
      });
  }

  function removeSection(e, key, section) {
    e.preventDefault();
    console.log(key, section);
    setData({
      ...data,
      [section]: data[section].filter((item) => item.key !== key),
    });
  }

  function updateData(label, key = null, newdata) {
    console.log(label, key, newdata);
    if (label == "projects") updateArr(label, key, newdata);
    if (label == "experience") updateArr(label, key, newdata);
    if (label == "education") updateArr(label, key, newdata);
    if (label == "techSkills") updatePreview(label, newdata);
    if (label == "references") updateArr(label, key, newdata);
  }

  function updatePreview(label, newdata) {
    console.log(newdata);
    setData({ ...data, [label]: { ...data[label], [newdata[0]]: newdata[1] } });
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
        remove={(e, key, section) => removeSection(e, key, section)}
      ></Form>
    </>
  );
}

export default App;
