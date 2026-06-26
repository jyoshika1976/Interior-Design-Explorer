import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddDesign() {

  const navigate = useNavigate();

  const [design, setDesign] = useState({
    name:"",
    category:"",
    designer:"",
    image:"",
    description:""
  });

  const handleChange = (e) => {

    setDesign({
      ...design,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    await axios.post(
      "http://localhost:3001/designs",
      design
    );

    alert("Design Added");

    navigate("/designs");
  };

  return (

    <div className="container">

      <h1>Add Design</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Design Name"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="category"
          placeholder="Category"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="designer"
          placeholder="Designer"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          onChange={handleChange}
        />

        <br /><br />

        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Add Design
        </button>

      </form>

    </div>
  );
}

export default AddDesign;