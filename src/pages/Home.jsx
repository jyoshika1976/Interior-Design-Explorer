import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  const handleExplore = () => {

    const user = localStorage.getItem("user");

    if (user) {

      navigate("/designs");

    } else {

      alert("Please login to explore interior designs.");

      navigate("/login");

    }

  };

  return (

    <div className="home">

      <section className="hero">

        <h1>Transform Your Space</h1>

        <p>
          Explore beautiful interior designs for
          living rooms, bedrooms, kitchens and more.
        </p>

        <button
          className="btn"
          onClick={handleExplore}
        >
          Explore Designs
        </button>

      </section>

      <section className="features">

        <div className="feature-card">
          <h3>Modern Designs</h3>
          <p>
            Discover stylish and modern interiors.
          </p>
        </div>

        <div className="feature-card">
          <h3>Luxury Spaces</h3>
          <p>
            Premium and elegant design ideas.
          </p>
        </div>

        <div className="feature-card">
          <h3>Expert Designers</h3>
          <p>
            Designs created by professionals.
          </p>
        </div>

      </section>

    </div>

  );
}

export default Home;