import poster from "../images/b.jpg";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    try {
      navigate("/map");
    } catch (error) {
      console.error("Error during search:", error);
    }
  };
  return (
    <div
      className="hero min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          `url(${poster})`,
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content text-neutral-content text-center">
        <div className="max-w-lg">
          <h1 className="mb-5 text-5xl font-bold">Save Life Donate Blood</h1>
          <p className="mb-5 ">
            🩸 "A single pint can save three lives. A small act for you, a lifeline for someone else. Be a hero in someone's story—donate blood today and inspire hope. Every drop counts, every donor matters." 💉
          </p>
          <button className="btn btn-dash btn-secondary btn-wide" onClick={handleSearch}>
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
