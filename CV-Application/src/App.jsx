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
    if (label == "personal") updatePreview(label, newdata);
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

  function prefillForm() {
    setData({
      personal: {
        name: "John Doe",
        mobile: "0412312312",
        email: "johndoe123@example.com",
        linkedin: "https://linkedin.com/in/johndoe123",
        github: "https://github.com/andie99",
        portfolio: "https://github.io/andie99/example_portfolio",
      },
      education: [
        {
          university: "The University of Melbourne",
          state: "VIC",
          degree: "Bachelors of Science",
          minor: "Mathematics & Statistics",
          year: "2020",
          month: "Dec",
          comments:
            "Courses: Sotware Engineering Practice, Applied Mahine Learning, Operating Systems, Computer Architecture, Model-Based Programming, Algorithms and Data Structures, Intro to Software Engineering",
          key: crypto.randomUUID(),
        },
      ],
      experience: [
        {
          company: "Tech Company",
          jobTitle: "Machine Learning Engineer Intern",
          startDate: "May 2024",
          endDate: "Sept 2024",
          location: "Melbourne",
          responsibility:
            "Developed and deployed 3 RESTful APIs using Node.js and Express, reducing data retrieval time by 40%\nCollaborated with senior developers to refactor legacy codebase, improving code maintainability and reducing technical debt by 25%\nImplemented responsive UI components using React and Tailwind CSS for the company's customer dashboard\nParticipated in daily stand-ups and sprint planning meetings following Agile methodology\nFixed 15+ bugs in the production environment and wrote comprehensive unit tests using Jest\nIntegrated third-party payment gateway (Stripe) into the e-commerce platform\nDocumented API endpoints and created user guides for internal tools",
          key: crypto.randomUUID(),
        },
        {
          company: "Tech Company",
          jobTitle: "Web Development Intern - Digital Marketing Agency",
          startDate: "May 2025",
          endDate: "Dec 2025",
          location: "Melbourne",
          responsibility:
            "Built 5 custom WordPress websites for clients in retail and healthcare industries, ensuring mobile responsiveness and SEO optimization\nImplemented Google Analytics and Tag Manager to track user behavior and conversion rates across client websites\nDesigned and coded email templates using HTML/CSS that achieved a 35% open rate improvement\nOptimized website load times by compressing images and implementing lazy loading, reducing average page load from 4s to 1.5s\nCollaborated with the design team to translate Figma mockups into pixel-perfect web pages\nMaintained client websites and resolved 20+ support tickets monthly\nConducted A/B testing on landing pages, resulting in a 22% increase in lead generation for key clients\nAssisted in migrating 3 client websites from shared hosting to AWS, improving uptime to 99.9%",
          key: crypto.randomUUID(),
        },
      ],
      projects: [
        {
          name: "Task Management App",
          src: "",
          url: "",
          description:
            "Built a full-stack task management application using React, Node.js, and MongoDB\nImplemented user authentication with JWT tokens and password hashing using bcrypt\nDesigned responsive UI with drag-and-drop functionality for organizing tasks across different categories\nIntegrated RESTful API with CRUD operations for managing tasks, projects, and user profiles\nDeployed application to Heroku with automated CI/CD pipeline using GitHub Actions\nAdded real-time notifications using Socket.io for collaborative task updates",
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
  }

  return (
    <>
      <Header></Header>
      <Navbar></Navbar>
      <Preview userdata={data}></Preview>
      <Form
        updatedata={(child, topic, value) => updateData(child, topic, value)}
        userdata={data}
        add={(section) => addTemplate(section)}
        remove={(e, key, section) => removeSection(e, key, section)}
        prefill={prefillForm}
      ></Form>
    </>
  );
}

export default App;
