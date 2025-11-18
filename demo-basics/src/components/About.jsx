import { useNavigate } from "react-router";

const About = () => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate("/");
  };

  return (
    <div>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis minima
        laborum odio consequatur, est quas fugit et assumenda dolore corrupti
        beatae veniam ipsam necessitatibus ex mollitia sapiente voluptatem eum
        earum.
      </p>

      <button onClick={handleNavigate}>return to Home</button>
    </div>
  );
};

export default About;
