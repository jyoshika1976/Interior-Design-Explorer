import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getDesignById } from "../services/api";

function DesignDetails() {

  const { id } = useParams();

  const [design, setDesign] = useState(null);

  useEffect(() => {

    getDesignById(id)
      .then((res) => {
        setDesign(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, [id]);

  if (!design) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="details">

      <img
        src={design.image}
        alt={design.name}
      />

      <h1>{design.name}</h1>

      <div className="info-box">

        <p>
          <strong>Category:</strong> {design.category}
        </p>

        <p>
          <strong>Designer:</strong> {design.designer}
        </p>

        <p>
          <strong>Price:</strong> {design.price}
        </p>

        <p>
          <strong>Area:</strong> {design.area}
        </p>

        <p>
          <strong>Style:</strong> {design.style}
        </p>

        <p>
          <strong>Rating:</strong> ⭐ {design.rating}
        </p>

        <p>
          <strong>Year Completed:</strong> {design.yearCompleted}
        </p>

        <p>
          <strong>Materials:</strong> {design.materials}
        </p>

      </div>

      <br />

      <p>{design.description}</p>

    </div>
  );
}

export default DesignDetails;