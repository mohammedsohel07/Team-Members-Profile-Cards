import "./profilecard.css";
export default function ProfileCard({ name, role, photo, bio, age }) {
  return (
    <div className="container">
      <div className="card">
        <img src={photo} alt="" />
        <h2>{name}</h2>
        <h4>{age}</h4>
        <h3>{role}</h3>
        <p>{bio}</p>
        <div className="links">
          <a href="https://www.linkedin.com/in/mohammed-sohel-077s7a7/">
            Linkedin
          </a>
          <a href="https://github.com/mohammedsohel07">GitHub</a>
          <a href="https://www.instagram.com/mr_sohel_shaik_07/">Instagram</a>
        </div>
      </div>
    </div>
  );
}
