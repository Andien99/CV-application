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
    project: "",
    techSkills: "",
    references: "",
  });

  function updateData(child, topic, value) {
    let newData = { ...data[child], [topic]: value };
    updatePreview(child, newData);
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
      ></Form>
    </>
  );
}

export default App;
