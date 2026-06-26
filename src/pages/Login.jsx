import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";

function Login() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await loginUser(
        user.email.trim(),
        user.password.trim()
      );

      console.log(response.data);

      if (response.data.length === 0) {

        alert("Invalid Email or Password");
        return;

      }

      // Save logged-in user
      localStorage.setItem(
        "user",
        JSON.stringify(response.data[0])
      );

      alert(`Welcome ${response.data[0].username}`);

      // Go to Home page
      navigate("/");

      // Refresh Navbar immediately
      window.location.reload();

    } catch (err) {

      console.log(err);

      alert("Server Error");

    }

  };

  return (

    <div className="login-page">

      <div className="overlay">

        <div className="login-card">

          <h1>Interior Design Explorer</h1>

          <h2>Welcome Back</h2>

          <p>
            Login to continue.
          </p>

          <form onSubmit={handleSubmit}>

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={user.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={user.password}
              onChange={handleChange}
              required
            />

            <button type="submit">
              Login
            </button>

          </form>

          <div className="login-footer">

            <p>Don't have an account?</p>

            <Link to="/register">
              Register Here
            </Link>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Login;