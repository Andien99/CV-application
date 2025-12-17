import "./assets/global.css";
import "./assets/app.css";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Preview from "./components/Preview";
import Form from "./components/Form";
function App() {
  return (
    <>
      <Header></Header>
      <Navbar></Navbar>
      <Preview></Preview>
      <Form></Form>
    </>
  );
}

export default App;
