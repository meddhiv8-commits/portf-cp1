import React from 'react'

const contact = () => {
  return (
    <div>
     <ul style={{ listStyle: "none", display: "flex", gap: "20px" , color:"#fff"}}> 
        <li><a href="">home</a></li>
        <li><a href="about">about</a></li>
        <li><a href="projects">projects</a></li>
        <li><a href="contact">contact</a></li>
        <li><a href="skills">skills</a></li>
      </ul>
      <h1>Contact Me</h1>
      <p>Our Email: your@email.com</p>
      <p>Our phone: +216 --------</p>
      <p>Our place: </p>
    </div>
  );
}

export default contact