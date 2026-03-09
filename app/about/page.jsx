import React from 'react'

const about = () => {
  return (
    <div>
      <ul
        style={{
          listStyle: "none",
          display: "flex",
          gap: "20px",
          color: "#fff",
        }}
      >
        <li>
          <a href="/">home</a>
        </li>
        <li>
          <a href="about">about</a>
        </li>
        <li>
          <a href="projects">projects</a>
        </li>
        <li>
          <a href="contact">contact</a>
        </li>
        <li>
          <a href="skills">skills</a>
        </li>
      </ul>
      <p>
        Hello! i'm ali, and I am a passionate web developer with a strong
        interest in building modern and responsive web applications. I enjoy
        learning new technologies and improving my programming skills through
        projects and real-world practice.
      </p>
      <p>
        I started learning web development because of my curiosity about how
        websites work. Over time, I gained experience in creating web
        applications using modern technologies and frameworks. I enjoy solving
        problems, writing clean code, and building user-friendly interfaces
      </p>
    </div>
  );
}

export default about