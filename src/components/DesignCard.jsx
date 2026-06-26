import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addFavorite } from "../features/favoriteSlice";
import axios from "axios";

function DesignCard({ design, onDelete }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleFavorite = () => {
    if (!user) {
      alert("Please login to add favorites.");
      navigate("/login");
      return;
    }

    dispatch(addFavorite(design));
    alert("Added to Favorites");
  };

  const handleDelete = async (id) => {
    if (!user) {
      alert("Please login first.");
      navigate("/login");
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this design?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:3001/designs/${id}`);

      alert("Design Deleted Successfully");

      if (onDelete) {
        onDelete(id);
      }
    } catch (error) {
      console.log(error);
      alert("Unable to delete design.");
    }
  };

  return (
    <div className="card">
      <img src={design.image} alt={design.name} />

      <div className="card-body">
        <h2>{design.name}</h2>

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
          <strong>Rating:</strong> ⭐ {design.rating}
        </p>

        <div className="card-buttons">
          <Link to={`/designs/${design.id}`}>
            <button className="view-btn">
              View
            </button>
          </Link>

          <button
            className="favorite-btn"
            onClick={handleFavorite}
          >
            Favorite
          </button>

          {user && (
            <>
              <Link to={`/edit/${design.id}`}>
                <button className="edit-btn">
                  Edit
                </button>
              </Link>

              <button
                className="delete-btn"
                onClick={() => handleDelete(design.id)}
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default DesignCard;