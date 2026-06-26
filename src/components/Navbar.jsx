import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {

  const navigate = useNavigate();
  const location = useLocation();

  const [loggedUser, setLoggedUser] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    setLoggedUser(user);
  }, [location]);

  const handleLogout = () => {

    localStorage.removeItem("user");

    setLoggedUser(null);

    alert("Logged Out Successfully");

    navigate("/");

  };

  return (
    <nav className="navbar">

      <div className="logo">
        Interior Design Explorer
      </div>

      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/designs">Designs</Link>
        </li>

        <li>
          <Link to="/favorites">Favorites</Link>
        </li>

        {loggedUser && (
          <li>
            <Link to="/add-design">Add Design</Link>
          </li>
        )}

        {!loggedUser ? (
          <>
            <li>
              <Link to="/login">Login</Link>
            </li>

            <li>
              <Link to="/register">Register</Link>
            </li>
          </>
        ) : (
          <>
            <li className="username">
              Welcome, {loggedUser.username}
            </li>

            <li>
              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          </>
        )}

      </ul>

    </nav>
  );
}

export default Navbar;