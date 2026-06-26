import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditDesign() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [design, setDesign] = useState({
    name: "",
    category: "",
    designer: "",
    price: "",
    area: "",
    style: "",
    rating: "",
    yearCompleted: "",
    materials: "",
    image: "",
    description: ""
  });

  useEffect(() => {

    axios
      .get(`http://localhost:3001/designs/${id}`)
      .then((res) => {
        setDesign(res.data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, [id]);

  const handleChange = (e) => {

    setDesign({
      ...design,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.put(
        `http://localhost:3001/designs/${id}`,
        design
      );

      alert(" Design Updated Successfully");

      navigate("/designs");

    } catch (error) {

      console.log(error);
      alert(" Failed to Update Design");

    }
  };

  return (

    <div className="container">

      <h1> Edit Interior Design</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          value={design.name}
          onChange={handleChange}
          placeholder="Design Name"
          required
        />

        <input
          type="text"
          name="category"
          value={design.category}
          onChange={handleChange}
          placeholder="Category"
          required
        />

        <input
          type="text"
          name="designer"
          value={design.designer}
          onChange={handleChange}
          placeholder="Designer Name"
          required
        />

        <input
          type="text"
          name="price"
          value={design.price}
          onChange={handleChange}
          placeholder="Price"
        />

        <input
          type="text"
          name="area"
          value={design.area}
          onChange={handleChange}
          placeholder="Area (sq.ft)"
        />

        <input
          type="text"
          name="style"
          value={design.style}
          onChange={handleChange}
          placeholder="Interior Style"
        />

        <input
          type="number"
          name="rating"
          value={design.rating}
          onChange={handleChange}
          placeholder="Rating"
        />

        <input
          type="number"
          name="yearCompleted"
          value={design.yearCompleted}
          onChange={handleChange}
          placeholder="Year Completed"
        />

        <input
          type="text"
          name="materials"
          value={design.materials}
          onChange={handleChange}
          placeholder="Materials Used"
        />

        <input
          type="text"
          name="image"
          value={design.image}
          onChange={handleChange}
          placeholder="Image URL"
        />

        <textarea
          name="description"
          value={design.description}
          onChange={handleChange}
          placeholder="Design Description"
        />

        <button type="submit">
          Update Design
        </button>

      </form>

    </div>
  );
}

export default EditDesign;