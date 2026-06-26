import { useEffect, useState } from "react";
import { getDesigns } from "../services/api";
import DesignCard from "../components/DesignCard";

function Designs() {
  const [designs, setDesigns] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDesigns()
      .then((res) => {
        setDesigns(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // FILTER LOGIC (SEARCH)
  const filteredDesigns = designs.filter((design) =>
    design.name.toLowerCase().includes(search.toLowerCase()) ||
    design.category.toLowerCase().includes(search.toLowerCase()) ||
    design.designer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Popular Interior Designs</h1>

      {/* SEARCH BAR */}
      <input
        type="text"
        placeholder="Search designs (name, category, designer)..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "20px",
          borderRadius: "10px",
          border: "1px solid #ccc",
        }}
      />

      {loading ? (
        <h3>Loading designs...</h3>
      ) : filteredDesigns.length === 0 ? (
        <h3>No designs found</h3>
      ) : (
        <div className="grid">
          {filteredDesigns.map((design) => (
            <DesignCard key={design.id} design={design} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Designs;