
export default function Home({NavBar}) {
  return (
    <div>
      <ul style={{ listStyle: "none", display: "flex", gap: "20px" , color:"#fff"}}> 
        <li><a href="">home</a></li>
        <li><a href="about">about</a></li>
        <li><a href="projects">projects</a></li>
        <li><a href="contact">contact</a></li>
        <li><a href="skills">skills</a></li>
      </ul>
      <h1>Welcome to My Portfolio</h1>
      <p>I am a web developer specializing in Next.js.</p>
    </div>
  );
}
