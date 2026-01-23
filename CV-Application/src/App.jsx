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
    projects: "",
    techSkills: "",
    references: "",
  });

  function updatePreview(name, newdata) {
    setData({ ...data, [name]: newdata });
    console.log(data);
  }

  return (
    <>
      <Header></Header>
      <Navbar></Navbar>
      <Preview data={data}></Preview>
      <Form updatedata={(name, newdata) => updatePreview(name, newdata)}></Form>
    </>
  );
}

export default App;
