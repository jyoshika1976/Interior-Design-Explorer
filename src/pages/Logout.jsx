import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {

  const navigate = useNavigate();

  useEffect(() => {

    localStorage.removeItem("user");

    alert("Logged Out");

    navigate("/");

  }, []);

  return null;
}

export default Logout;