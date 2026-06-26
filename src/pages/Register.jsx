import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser, checkEmail } from "../services/api";

function Register() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    username: "",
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

      const emailExists = await checkEmail(user.email);

      if (emailExists.data.length > 0) {
        alert("Email already exists");
        return;
      }

      await registerUser(user);

      alert("Registration Successful");

      navigate("/login");

    } catch (err) {
      console.log(err);
      alert("Registration Failed");
    }

  };

  return (
    <div className="container">

      <h1>Register</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={user.username}
          onChange={handleChange}
          required
        />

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
          Register
        </button>

      </form>

    </div>
  );
}

export default Register;