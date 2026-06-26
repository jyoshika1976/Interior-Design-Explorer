import { useSelector, useDispatch } from "react-redux";
import { removeFavorite } from "../features/favoriteSlice";
import { Link } from "react-router-dom";

function Favorites() {

  const favorites = useSelector(
    (state) => state.favorites.items
  );

  const dispatch = useDispatch();

  return (
    <div className="container">

      <h1 className="page-title">
        My Favorite Designs
      </h1>

      {favorites.length === 0 ? (

        <div className="empty-favorites">

          

          <h2>No Favorite Designs Yet</h2>

          <p>
            Start exploring beautiful interior designs and
            save your favourite ones to access them anytime.
          </p>

          <Link to="/designs">
            <button className="explore-btn">
              Explore Designs
            </button>
          </Link>

        </div>

      ) : (

        <div className="grid">

          {favorites.map((design) => (

            <div className="card" key={design.id}>

              <img
                src={design.image}
                alt={design.name}
              />

              <div className="card-body">

                <h2>{design.name}</h2>

                <p>{design.category}</p>

                <button
                  className="remove-btn"
                  onClick={() =>
                    dispatch(removeFavorite(design.id))
                  }
                >
                  Remove from Favorites
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Favorites;