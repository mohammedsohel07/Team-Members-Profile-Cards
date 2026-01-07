import ProfileCard from "./profilecard/profilecard";
import "./App.css";
export default function Card() {
  return (
    <>
      <h1 className="Team">MY TEAM MEMBERS</h1>
      <div className="cards">
        <ProfileCard
          name="Mohammed Sohel"
          age={21}
          role="Full stack Developer"
          photo="/myphoto.jpg"
          bio="Passionate Full Stack Developer skilled in building end-to-end web
          applications using both frontend and backend technologies."
        />
        <ProfileCard
          name="Firdose"
          role="Full Stack Developer"
          photo="https://images.meesho.com/images/products/305607255/5s7ko_512.webp?width=512"
          bio="Passionate Full Stack Developer skilled in building end-to-end web
          applications using both frontend and backend technologies."
        />
        <ProfileCard
          name="Purna"
          role="Data Science"
          photo="/image.jpg"
          bio="Aspiring Data Scientist focused on turning data into insights.
Hands-on experience with Python, SQL, and ML projects."
        />
        <ProfileCard
          name="Lalpeer"
          role="Analysist"
          photo="https://images.unsplash.com/photo-1698510047345-ff32de8a3b74?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bWVuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D"
          bio="Passionate Data Analyst skilled in analyzing and interpreting data
     to drive insights using analytical and visualization tools."
        />
        <ProfileCard
          name="Shaiksha"
          role="Java Developer"
          photo="https://images.unsplash.com/photo-1692197393247-c76e1bd8f29e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fG1lbiUyMHBvcnRyYWl0fGVufDB8fDB8fHww"
          bio="Java Developer skilled in developing backend applications
     using Java, Spring Boot, and RESTful APIs."
        />
        <ProfileCard
          name="Vineeth"
          role="Python Developer"
          photo="https://media.istockphoto.com/id/2188057171/photo/gen-z-male-wearing-t-shirt-and-looking-up-laughing-beauty-and-wellness-concept.webp?a=1&b=1&s=612x612&w=0&k=20&c=S51iW8BpRLbsMx242twG30-DqHM2eWF6ON6IWHOzeNo="
          bio="Python Developer skilled in building backend applications
     and automation solutions using Python."
        />
        <ProfileCard
          name="Faruk"
          role="QA Engineer"
          photo="https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG1lbiUyMHBvcnRyYWl0fGVufDB8fDB8fHww"
          bio="QA Engineer skilled in manual and automation testing
     to deliver reliable and high-quality software products."
        />
        <ProfileCard
          name="Arshadh"
          role="Developer"
          photo="https://images.unsplash.com/photo-1595956553066-fe24a8c33395?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWVuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D"
          bio="Software Developer skilled in designing and developing
     reliable applications using modern technologies."
        />
        <ProfileCard
          name="Nafees"
          role="Frontend Developer"
          photo="https://images.unsplash.com/photo-1624395213081-608f51284ddd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1lbiUyMHBvcnRyYWl0fGVufDB8fDB8fHww"
          bio="Frontend Developer skilled in building modern
     and interactive user interfaces."
        />
        <ProfileCard
          name="Suresh"
          role="Data Science"
          photo="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG1lbiUyMHBvcnRyYWl0fGVufDB8fDB8fHww"
          bio="Data Science enthusiast skilled in analyzing data
     and building models to support data-driven decisions."
        />
      </div>
    </>
  );
}
