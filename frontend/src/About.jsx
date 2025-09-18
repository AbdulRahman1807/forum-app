import React from "react";
import { useNavigate } from "react-router-dom";
import "./About.css";

function About() {
  const navigate = useNavigate();

  return (
    <div className="about-page">
      <button className="close-btn" onClick={() => navigate("/home")}>✕</button>
      <h1>About FORUM</h1>
      <p>
        FORUM is a lightweight discussion platform where users can create posts,
        view posts by others, and manage their own posts. The application
        demonstrates full-stack integration with React frontend and Spring Boot
        backend, along with secure authentication.
      </p>
      <p>
        This project is designed for learning and experimentation, providing a
        smooth and interactive experience with modern web technologies.
      </p>
    </div>
  );
}

export default About;